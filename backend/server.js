require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const bodyParser = require('body-parser');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
const JWT_SECRET = process.env.JWT_SECRET;

// Initialize Supabase Client
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Middleware
const corsOptions = {
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

let supabaseConnected = false;

// Test Supabase Connection
setTimeout(() => {
    supabase.from('usuarios').select('*', { count: 'exact', head: true })
        .then(({ data, count, error }) => {
            if (error) {
                supabaseConnected = false;
                console.error('✗ Error conectando a Supabase:', error.message);
            } else {
                supabaseConnected = true;
                console.log('✓ Conectado a Supabase - ' + count + ' usuarios encontrados');
            }
        })
        .catch(err => {
            supabaseConnected = false;
            console.error('✗ Error verificando Supabase:', err.message);
        });
}, 1000);

// Middleware: Verificar JWT
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ success: false, error: 'Token no proporcionado' });
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ success: false, error: 'Token inválido' });
    }
};

// RUTAS API

// 1. Health Check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'API funcionando correctamente',
        database: supabaseConnected ? 'Supabase conectado' : 'Supabase no disponible',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// 2. Autenticación - Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        console.log('\n🔑 LOGIN ATTEMPT:', username);
        
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Usuario y contraseña son requeridos'
            });
        }
        
        // Search user in Supabase
        console.log('📍 Buscando usuario en Supabase...');
        const { data: users, error } = await supabase
            .from('usuarios')
            .select('*')
            .eq('username', username)
            .single();
        
        if (error) {
            console.error('❌ Error en query Supabase:', error.message, error.code);
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        if (!users) {
            console.log('❌ Usuario no encontrado:', username);
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        console.log('✓ Usuario encontrado:', username);
        console.log('  - ID:', users.id);
        console.log('  - Role:', users.role);
        console.log('  - Password stored:', users.password ? users.password.substring(0, 20) + '...' : 'NO');
        
        // Verify password - compare directly since password is already hashed
        console.log('🔐 Verificando contraseña...');
        const passwordValid = await bcryptjs.compare(password, users.password);
        
        console.log('  - Password válida:', passwordValid);
        
        if (!passwordValid) {
            console.log('❌ Contraseña inválida para:', username);
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        console.log('✓ Contraseña verificada correctamente');
        
        // Generate JWT
        const token = jwt.sign(
            { 
                id: users.id,
                username: users.username,
                fullName: users.full_name || users.fullName || '',
                role: users.role
            },
            JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        // Update last login
        await supabase
            .from('usuarios')
            .update({ createdAt: new Date().toISOString() })
            .eq('id', users.id)
            .catch(err => console.log('Update timestamp error (non-critical):', err.message));
        
        res.json({
            success: true,
            token: token,
            user: {
                id: users.id,
                username: users.username,
                fullName: users.fullName || users.full_name || '',
                role: users.role
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. Crear Usuario
app.post('/api/usuarios', verifyToken, async (req, res) => {
    try {
        // Only admins can create users
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden crear usuarios'
            });
        }
        
        const { username, fullName, password, role, email, phone } = req.body;
        
        // Validations
        if (!username || !fullName || !password || !role) {
            return res.status(400).json({
                success: false,
                error: 'Campos requeridos: username, fullName, password, role'
            });
        }
        
        // Check if user exists
        const { data: existingUser } = await supabase
            .from('usuarios')
            .select('id')
            .eq('username', username)
            .single();
        
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Este nombre de usuario ya existe'
            });
        }
        
        // Hash password
        const hashedPassword = await bcryptjs.hash(password, 10);
        
        // Create user
        const { data: newUser, error } = await supabase
            .from('usuarios')
            .insert([{
                username,
                full_name: fullName,
                password: hashedPassword,
                role,
                email: email || '',
                phone: phone || '',
                created_at: new Date().toISOString(),
                created_by: req.user.username
            }])
            .select();
        
        if (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
        
        res.status(201).json({
            success: true,
            message: 'Usuario creado exitosamente',
            userId: newUser[0].id
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 4. Get all users (admin only)
app.get('/api/usuarios', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden ver usuarios'
            });
        }
        
        const { data: usuarios, error } = await supabase
            .from('usuarios')
            .select('id, username, full_name, role, email, phone, created_at, last_login');
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        res.json({
            success: true,
            count: usuarios.length,
            usuarios: usuarios
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 5. Get current user
app.get('/api/usuarios/me', verifyToken, async (req, res) => {
    try {
        const { data: user, error } = await supabase
            .from('usuarios')
            .select('id, username, full_name, role, email, phone, created_at')
            .eq('id', req.user.id)
            .single();
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        res.json({
            success: true,
            user: user
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 6. Update user
app.put('/api/usuarios/:id', verifyToken, async (req, res) => {
    try {
        const userId = req.params.id;
        
        // Check permissions
        if (req.user.id !== userId && req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'No tiene permiso para actualizar este usuario'
            });
        }
        
        const { fullName, email, phone } = req.body;
        
        const updateData = { updated_at: new Date().toISOString() };
        if (fullName) updateData.full_name = fullName;
        if (email) updateData.email = email;
        if (phone) updateData.phone = phone;
        
        const { error } = await supabase
            .from('usuarios')
            .update(updateData)
            .eq('id', userId);
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        res.json({
            success: true,
            message: 'Usuario actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 7. Delete user (admin only)
app.delete('/api/usuarios/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden eliminar usuarios'
            });
        }
        
        const { error } = await supabase
            .from('usuarios')
            .delete()
            .eq('id', req.params.id);
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        res.json({
            success: true,
            message: 'Usuario eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 8. Save clinical form
app.post('/api/formatos', verifyToken, async (req, res) => {
    try {
        const formData = {
            ...req.body,
            user_id: req.user.id,
            created_by: req.user.username,
            created_at: new Date().toISOString()
        };
        
        const { data: result, error } = await supabase
            .from('formatos')
            .insert([formData])
            .select();
        
        if (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
        
        res.status(201).json({
            success: true,
            message: 'Formulario guardado correctamente',
            id: result[0].id
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 9. Get all forms
app.get('/api/formatos', verifyToken, async (req, res) => {
    try {
        const { data: formatos, error } = await supabase
            .from('formatos')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        res.json({
            success: true,
            count: formatos.length,
            formatos: formatos
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 10. Save clinical history
app.post('/api/historia-clinica', verifyToken, async (req, res) => {
    try {
        const historiaData = {
            ...req.body,
            user_id: req.user.id,
            created_by: req.user.username,
            created_at: new Date().toISOString()
        };
        
        const { data: result, error } = await supabase
            .from('historia_clinica')
            .insert([historiaData])
            .select();
        
        if (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
        
        res.status(201).json({
            success: true,
            message: 'Historia clínica guardada correctamente',
            id: result[0].id,
            numeroDocumento: result[0].numero_documento
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 11. Get clinical history by patient document
app.get('/api/historia-clinica/paciente/:documento', verifyToken, async (req, res) => {
    try {
        const { data: historias, error } = await supabase
            .from('historia_clinica')
            .select('*')
            .eq('numero_documento', req.params.documento)
            .order('created_at', { ascending: false });
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        if (historias.length === 0) {
            return res.json({
                success: false,
                error: 'No hay historias clínicas para este paciente',
                count: 0,
                historias: []
            });
        }
        
        res.json({
            success: true,
            count: historias.length,
            historias: historias
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 12. Get all clinical histories
app.get('/api/historia-clinica', verifyToken, async (req, res) => {
    try {
        const { data: historias, error } = await supabase
            .from('historia_clinica')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
        
        res.json({
            success: true,
            count: historias.length,
            historias: historias
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        success: false,
        error: 'Error interno del servidor'
    });
});

// Start server
app.listen(PORT, () => {
    const dbStatus = supabaseConnected ? '✓ Supabase conectado' : '⚠ Supabase no disponible (modo local)';
    console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🚀 Ambulancias Oriente - Backend API                ║
║   ✓ Servidor corriendo en puerto ${PORT}                 ║
║   ${dbStatus}                                   ║
║   📍 http://localhost:${PORT}                            ║
║                                                        ║
║   Base de Datos: Supabase                             ║
║   Endpoints disponibles:                              ║
║   - POST   /api/auth/login                            ║
║   - GET    /api/usuarios                              ║
║   - POST   /api/formatos                              ║
║   - GET    /api/formatos                              ║
║   - POST   /api/historia-clinica                      ║
║   - GET    /api/historia-clinica                      ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    `);
});

// Handle server shutdown
process.on('SIGINT', async () => {
    console.log('\n\n📛 Cerrando servidor...');
    process.exit(0);
});
