require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const bodyParser = require('body-parser');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;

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

// MongoDB Connection
let db;
let client;
let mongoConnected = false;

MongoClient.connect(MONGODB_URI, { useUnifiedTopology: true })
    .then(conn => {
        client = conn;
        db = client.db('ambulancias_oriente');
        mongoConnected = true;
        console.log('✓ Conectado a MongoDB');
        
        // Create indexes
        db.collection('usuarios').createIndex({ username: 1 }, { unique: true });
        db.collection('formatos').createIndex({ createdAt: -1 });
        db.collection('historia_clinica').createIndex({ numeroDocumento: 1 });
        db.collection('historia_clinica').createIndex({ createdAt: -1 });
    })
    .catch(err => {
        mongoConnected = false;
        console.error('✗ Error conectando a MongoDB:', err.message);
        console.error('URI:', MONGODB_URI.substring(0, 50) + '...');
        console.warn('⚠ Continuando sin MongoDB - algunos endpoints no funcionarán');
    });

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
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// 2. Autenticación - Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Usuario y contraseña son requeridos'
            });
        }
        
        const user = await db.collection('usuarios').findOne({ username });
        
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        // Verificar contraseña
        const passwordValid = await bcryptjs.compare(password, user.password);
        
        if (!passwordValid) {
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        // Generar JWT
        const token = jwt.sign(
            { 
                id: user._id.toString(),
                username: user.username,
                fullName: user.fullName,
                role: user.role
            },
            JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        // Actualizar último acceso
        await db.collection('usuarios').updateOne(
            { _id: user._id },
            { $set: { lastLogin: new Date().toISOString() } }
        );
        
        res.json({
            success: true,
            token: token,
            user: {
                id: user._id.toString(),
                username: user.username,
                fullName: user.fullName,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. Crear Usuario
app.post('/api/usuarios', verifyToken, async (req, res) => {
    try {
        // Solo administradores pueden crear usuarios
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden crear usuarios'
            });
        }
        
        const { username, fullName, password, role, email, phone } = req.body;
        
        // Validaciones
        if (!username || !fullName || !password || !role) {
            return res.status(400).json({
                success: false,
                error: 'Campos requeridos: username, fullName, password, role'
            });
        }
        
        // Verificar si usuario ya existe
        const existingUser = await db.collection('usuarios').findOne({ username });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Este nombre de usuario ya existe'
            });
        }
        
        // Encriptar contraseña
        const hashedPassword = await bcryptjs.hash(password, 10);
        
        // Crear usuario
        const newUser = {
            username,
            fullName,
            password: hashedPassword,
            role,
            email: email || '',
            phone: phone || '',
            createdAt: new Date().toISOString(),
            lastLogin: null,
            createdBy: req.user.username
        };
        
        const result = await db.collection('usuarios').insertOne(newUser);
        
        res.status(201).json({
            success: true,
            message: 'Usuario creado exitosamente',
            userId: result.insertedId.toString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 4. Obtener todos los usuarios (solo admin)
app.get('/api/usuarios', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden ver usuarios'
            });
        }
        
        const usuarios = await db.collection('usuarios')
            .find({}, { projection: { password: 0 } })
            .toArray();
        
        res.json({
            success: true,
            count: usuarios.length,
            usuarios: usuarios
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 5. Obtener usuario actual
app.get('/api/usuarios/me', verifyToken, async (req, res) => {
    try {
        const user = await db.collection('usuarios')
            .findOne(
                { _id: new ObjectId(req.user.id) },
                { projection: { password: 0 } }
            );
        
        res.json({
            success: true,
            user: user
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 6. Actualizar usuario (solo admin o el mismo usuario)
app.put('/api/usuarios/:id', verifyToken, async (req, res) => {
    try {
        const userId = req.params.id;
        
        // Verificar permisos
        if (req.user.id !== userId && req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'No tiene permiso para actualizar este usuario'
            });
        }
        
        const { fullName, email, phone } = req.body;
        
        const updateData = {};
        if (fullName) updateData.fullName = fullName;
        if (email) updateData.email = email;
        if (phone) updateData.phone = phone;
        updateData.updatedAt = new Date().toISOString();
        
        const result = await db.collection('usuarios').updateOne(
            { _id: new ObjectId(userId) },
            { $set: updateData }
        );
        
        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                error: 'Usuario no encontrado'
            });
        }
        
        res.json({
            success: true,
            message: 'Usuario actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 7. Eliminar usuario (solo admin)
app.delete('/api/usuarios/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden eliminar usuarios'
            });
        }
        
        const result = await db.collection('usuarios').deleteOne(
            { _id: new ObjectId(req.params.id) }
        );
        
        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                error: 'Usuario no encontrado'
            });
        }
        
        res.json({
            success: true,
            message: 'Usuario eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 8. Guardar formato de atención
app.post('/api/formatos', verifyToken, async (req, res) => {
    try {
        const formatoData = {
            ...req.body,
            userId: new ObjectId(req.user.id),
            username: req.user.username,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        const result = await db.collection('formatos').insertOne(formatoData);
        
        res.status(201).json({
            success: true,
            message: 'Formato guardado correctamente',
            formatoId: result.insertedId.toString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 9. Obtener formatos del usuario
app.get('/api/formatos', verifyToken, async (req, res) => {
    try {
        const formatos = await db.collection('formatos')
            .find({ userId: new ObjectId(req.user.id) })
            .sort({ createdAt: -1 })
            .toArray();
        
        res.json({
            success: true,
            count: formatos.length,
            formatos: formatos
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 10. Obtener un formato específico
app.get('/api/formatos/:id', verifyToken, async (req, res) => {
    try {
        const formato = await db.collection('formatos')
            .findOne({ _id: new ObjectId(req.params.id) });
        
        if (!formato) {
            return res.status(404).json({
                success: false,
                error: 'Formato no encontrado'
            });
        }
        
        // Verificar que el usuario sea el propietario o admin
        if (formato.userId.toString() !== req.user.id && req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'No tiene permiso para ver este formato'
            });
        }
        
        res.json({
            success: true,
            formato: formato
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 11. Actualizar formato
app.put('/api/formatos/:id', verifyToken, async (req, res) => {
    try {
        const formato = await db.collection('formatos')
            .findOne({ _id: new ObjectId(req.params.id) });
        
        if (!formato) {
            return res.status(404).json({
                success: false,
                error: 'Formato no encontrado'
            });
        }
        
        // Verificar permisos
        if (formato.userId.toString() !== req.user.id && req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'No tiene permiso para actualizar este formato'
            });
        }
        
        const updateData = {
            ...req.body,
            updatedAt: new Date().toISOString()
        };
        
        await db.collection('formatos').updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updateData }
        );
        
        res.json({
            success: true,
            message: 'Formato actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 12. Eliminar formato
app.delete('/api/formatos/:id', verifyToken, async (req, res) => {
    try {
        const formato = await db.collection('formatos')
            .findOne({ _id: new ObjectId(req.params.id) });
        
        if (!formato) {
            return res.status(404).json({
                success: false,
                error: 'Formato no encontrado'
            });
        }
        
        // Verificar permisos
        if (formato.userId.toString() !== req.user.id && req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'No tiene permiso para eliminar este formato'
            });
        }
        
        await db.collection('formatos').deleteOne(
            { _id: new ObjectId(req.params.id) }
        );
        
        res.json({
            success: true,
            message: 'Formato eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 13. Reporte de formatos (admin)
app.get('/api/reportes/formatos', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden ver reportes'
            });
        }
        
        const { startDate, endDate } = req.query;
        
        const query = {};
        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate).toISOString();
            if (endDate) query.createdAt.$lte = new Date(endDate).toISOString();
        }
        
        const formatos = await db.collection('formatos')
            .find(query)
            .sort({ createdAt: -1 })
            .toArray();
        
        res.json({
            success: true,
            count: formatos.length,
            formatos: formatos
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 14. Estadísticas (admin)
app.get('/api/estadisticas', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden ver estadísticas'
            });
        }
        
        const totalUsuarios = await db.collection('usuarios').countDocuments();
        const totalFormatos = await db.collection('formatos').countDocuments();
        const adminCount = await db.collection('usuarios').countDocuments({ role: 'Administrador' });
        const medicoCount = await db.collection('usuarios').countDocuments({ role: 'Medico' });
        
        res.json({
            success: true,
            estadisticas: {
                totalUsuarios,
                totalFormatos,
                adminCount,
                medicoCount,
                timestamp: new Date().toISOString()
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ============================================================================
// ENDPOINTS PARA HISTORIA CLÍNICA
// ============================================================================

// 15. Guardar historia clínica (Formato de Atención Prehospitalaria)
app.post('/api/historia-clinica', verifyToken, async (req, res) => {
    try {
        const historiaData = {
            // Información del Paciente
            numeroDocumento: req.body.numeroDocumento || '',
            tipoDocumento: req.body.tipoDocumento || '',
            nombrePaciente: req.body.nombrePaciente || '',
            apellidoPaciente: req.body.apellidoPaciente || '',
            fechaNacimiento: req.body.fechaNacimiento || '',
            edadPaciente: req.body.edadPaciente || '',
            sexo: req.body.sexo || '',
            telefonoContacto: req.body.telefonoContacto || '',
            domicilioPaciente: req.body.domicilioPaciente || '',
            
            // Información de la Atención
            fechaAtencion: req.body.fechaAtencion || new Date().toISOString(),
            horaAtencion: req.body.horaAtencion || '',
            lugarAtencion: req.body.lugarAtencion || '',
            tipoAtencion: req.body.tipoAtencion || '',
            
            // Motivo de Consulta
            motivoConsulta: req.body.motivoConsulta || '',
            descripcionIncidente: req.body.descripcionIncidente || '',
            
            // Signos Vitales
            signosVitales: {
                frecuenciaCardiaca: req.body.signosVitales?.frecuenciaCardiaca || '',
                frecuenciaRespiratoria: req.body.signosVitales?.frecuenciaRespiratoria || '',
                presionArterial: req.body.signosVitales?.presionArterial || '',
                temperatura: req.body.signosVitales?.temperatura || '',
                saturacionOxigeno: req.body.signosVitales?.saturacionOxigeno || '',
                glucemia: req.body.signosVitales?.glucemia || ''
            },
            
            // Examen Físico
            examenFisico: req.body.examenFisico || '',
            
            // Procedimientos Realizados
            procedimientosRealizados: req.body.procedimientosRealizados || [],
            
            // Medicamentos Administrados
            medicamentosAdministrados: req.body.medicamentosAdministrados || [],
            
            // Destino Final
            destinoFinal: req.body.destinoFinal || '',
            nombreInstitución: req.body.nombreInstitución || '',
            
            // Información del Personal
            nombreParamedico: req.body.nombreParamedico || '',
            cedulaParamedico: req.body.cedulaParamedico || '',
            nombreMedico: req.body.nombreMedico || '',
            cedulaMedico: req.body.cedulaMedico || '',
            
            // Información de Ambulancia
            numeroAmbulancia: req.body.numeroAmbulancia || '',
            placa: req.body.placa || '',
            
            // Observaciones
            observacionesAdicionales: req.body.observacionesAdicionales || '',
            
            // Metadatos
            userId: new ObjectId(req.user.id),
            username: req.user.username,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Validar que al menos el número de documento esté presente
        if (!historiaData.numeroDocumento) {
            return res.status(400).json({
                success: false,
                error: 'El número de documento del paciente es requerido'
            });
        }
        
        const result = await db.collection('historia_clinica').insertOne(historiaData);
        
        res.status(201).json({
            success: true,
            message: 'Historia clínica guardada correctamente',
            historiaId: result.insertedId.toString(),
            numeroDocumento: historiaData.numeroDocumento
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 16. Obtener historia clínica por ID
app.get('/api/historia-clinica/:id', verifyToken, async (req, res) => {
    try {
        const historia = await db.collection('historia_clinica')
            .findOne({ _id: new ObjectId(req.params.id) });
        
        if (!historia) {
            return res.status(404).json({
                success: false,
                error: 'Historia clínica no encontrada'
            });
        }
        
        res.json({
            success: true,
            historia: historia
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 17. Buscar historia clínica por número de documento del paciente
app.get('/api/historia-clinica/paciente/:numeroDocumento', verifyToken, async (req, res) => {
    try {
        const numeroDocumento = req.params.numeroDocumento;
        
        if (!numeroDocumento) {
            return res.status(400).json({
                success: false,
                error: 'El número de documento es requerido'
            });
        }
        
        const historias = await db.collection('historia_clinica')
            .find({ numeroDocumento: numeroDocumento })
            .sort({ fechaAtencion: -1 })
            .toArray();
        
        if (historias.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'No se encontraron historias clínicas para este paciente'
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

// 18. Obtener todas las historias clínicas del usuario (médico/paramédico)
app.get('/api/historia-clinica', verifyToken, async (req, res) => {
    try {
        const historias = await db.collection('historia_clinica')
            .find({ userId: new ObjectId(req.user.id) })
            .sort({ createdAt: -1 })
            .toArray();
        
        res.json({
            success: true,
            count: historias.length,
            historias: historias
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 19. Actualizar historia clínica
app.put('/api/historia-clinica/:id', verifyToken, async (req, res) => {
    try {
        const historia = await db.collection('historia_clinica')
            .findOne({ _id: new ObjectId(req.params.id) });
        
        if (!historia) {
            return res.status(404).json({
                success: false,
                error: 'Historia clínica no encontrada'
            });
        }
        
        const updateData = {
            ...req.body,
            updatedAt: new Date().toISOString()
        };
        
        await db.collection('historia_clinica').updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updateData }
        );
        
        res.json({
            success: true,
            message: 'Historia clínica actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 20. Eliminar historia clínica (solo admin)
app.delete('/api/historia-clinica/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden eliminar historias clínicas'
            });
        }
        
        const result = await db.collection('historia_clinica').deleteOne(
            { _id: new ObjectId(req.params.id) }
        );
        
        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                error: 'Historia clínica no encontrada'
            });
        }
        
        res.json({
            success: true,
            message: 'Historia clínica eliminada correctamente'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 21. Reporte de historias clínicas (admin)
app.get('/api/reportes/historia-clinica', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'Administrador') {
            return res.status(403).json({
                success: false,
                error: 'Solo administradores pueden ver reportes'
            });
        }
        
        const { startDate, endDate, numeroDocumento } = req.query;
        
        const query = {};
        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate).toISOString();
            if (endDate) query.createdAt.$lte = new Date(endDate).toISOString();
        }
        if (numeroDocumento) {
            query.numeroDocumento = numeroDocumento;
        }
        
        const historias = await db.collection('historia_clinica')
            .find(query)
            .sort({ createdAt: -1 })
            .toArray();
        
        res.json({
            success: true,
            count: historias.length,
            historias: historias
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Ruta no encontrada',
        path: req.path
    });
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        success: false,
        error: 'Error interno del servidor'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    const mongoStatus = mongoConnected ? '✓ MongoDB conectado' : '⚠ MongoDB no disponible (modo local)';
    console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🚀 Ambulancias Oriente - Backend API                ║
║   ✓ Servidor corriendo en puerto ${PORT}                 ║
║   ${mongoStatus}                                   ║
║   📍 http://localhost:${PORT}                            ║
║                                                        ║
║   Endpoints disponibles:                              ║
║   - POST   /api/auth/login                            ║
║   - GET    /api/usuarios                              ║
║   - POST   /api/formatos                              ║
║   - GET    /api/formatos                              ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    `);
});

// Manejar cierre de la conexión
process.on('SIGINT', async () => {
    console.log('\n\n📛 Cerrando servidor...');
    if (client) {
        await client.close();
        console.log('✓ Conexión a MongoDB cerrada');
    }
    process.exit(0);
});
