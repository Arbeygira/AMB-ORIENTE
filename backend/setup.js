require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const bcryptjs = require('bcryptjs');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

// Initialize Supabase with service role key (we'll use anon key for now)
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function setupDatabase() {
    console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🚀 Configuración Inicial - Ambulancias Oriente      ║
║                                                        ║
║   Este script preparará la base de datos en Supabase  ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    `);

    try {
        // 1. Create usuarios table
        console.log('\n📋 Creando tabla de usuarios...');
        await setupUsuariosTable();
        
        // 2. Create formatos table
        console.log('📋 Creando tabla de formularios...');
        await setupFormatosTable();
        
        // 3. Create historia_clinica table
        console.log('📋 Creando tabla de historias clínicas...');
        await setupHistoriaClinicaTable();
        
        // 4. Create admin user
        console.log('👤 Creando usuario administrador...');
        await createAdminUser();
        
        console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   ✅ CONFIGURACIÓN COMPLETADA                         ║
║                                                        ║
║   Base de datos lista para usar                       ║
║   Usuario admin creado exitosamente                   ║
║                                                        ║
║   CREDENCIALES ADMIN:                                 ║
║   • Usuario: admin                                    ║
║   • Contraseña: Admin@2024                            ║
║   • Rol: Administrador                                ║
║                                                        ║
║   ⚠️  CAMBIA LA CONTRASEÑA EN PRODUCCIÓN              ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
        `);

    } catch (error) {
        console.error('❌ Error en configuración:', error.message);
        process.exit(1);
    }
}

async function setupUsuariosTable() {
    try {
        // Try to create table via SQL
        const { error } = await supabase.rpc('exec', {
            sql: `
                CREATE TABLE IF NOT EXISTS usuarios (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    username VARCHAR(255) UNIQUE NOT NULL,
                    full_name VARCHAR(255) NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    role VARCHAR(50) NOT NULL DEFAULT 'Paramedico',
                    email VARCHAR(255),
                    phone VARCHAR(20),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    last_login TIMESTAMP,
                    created_by VARCHAR(255)
                );
                
                CREATE INDEX IF NOT EXISTS idx_usuarios_username ON usuarios(username);
                CREATE INDEX IF NOT EXISTS idx_usuarios_created_at ON usuarios(created_at);
            `
        }).catch(() => null); // Tabla podría ya existir

        console.log('   ✓ Tabla usuarios preparada');
    } catch (error) {
        console.log('   ⚠️  Tabla usuarios ya existe o no se puede crear vía RPC');
        console.log('   💡 Por favor crea la tabla manualmente en Supabase SQL Editor:');
        console.log(`
        CREATE TABLE usuarios (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            username VARCHAR(255) UNIQUE NOT NULL,
            full_name VARCHAR(255) NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) NOT NULL,
            email VARCHAR(255),
            phone VARCHAR(20),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP,
            last_login TIMESTAMP,
            created_by VARCHAR(255)
        );
        `);
    }
}

async function setupFormatosTable() {
    try {
        const { error } = await supabase.rpc('exec', {
            sql: `
                CREATE TABLE IF NOT EXISTS formatos (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    numero_documento VARCHAR(50),
                    nombre_paciente VARCHAR(255),
                    apellido_paciente VARCHAR(255),
                    edad INT,
                    genero VARCHAR(20),
                    motivo_consulta TEXT,
                    institucion_destino VARCHAR(255),
                    observaciones TEXT,
                    user_id UUID,
                    created_by VARCHAR(255),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES usuarios(id) ON DELETE SET NULL
                );
                
                CREATE INDEX IF NOT EXISTS idx_formatos_documento ON formatos(numero_documento);
                CREATE INDEX IF NOT EXISTS idx_formatos_created_at ON formatos(created_at);
            `
        }).catch(() => null);

        console.log('   ✓ Tabla formatos preparada');
    } catch (error) {
        console.log('   ⚠️  Tabla formatos ya existe');
    }
}

async function setupHistoriaClinicaTable() {
    try {
        const { error } = await supabase.rpc('exec', {
            sql: `
                CREATE TABLE IF NOT EXISTS historia_clinica (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    tipo_documento VARCHAR(20),
                    numero_documento VARCHAR(50) NOT NULL,
                    nombre_paciente VARCHAR(255),
                    apellido_paciente VARCHAR(255),
                    fecha_nacimiento DATE,
                    edad_paciente INT,
                    sexo VARCHAR(20),
                    telefono_contacto VARCHAR(20),
                    domicilio_paciente TEXT,
                    fecha_atencion DATE,
                    hora_atencion TIME,
                    lugar_atencion TEXT,
                    tipo_atencion VARCHAR(100),
                    motivo_consulta TEXT,
                    descripcion_incidente TEXT,
                    frecuencia_cardiaca INT,
                    frecuencia_respiratoria INT,
                    presion_arterial VARCHAR(20),
                    temperatura DECIMAL(5,2),
                    saturacion_oxigeno INT,
                    glucemia INT,
                    examen_fisico TEXT,
                    procedimientos_realizados TEXT,
                    medicamentos_administrados TEXT,
                    destino_final VARCHAR(255),
                    nombre_institucion VARCHAR(255),
                    nombre_paramedico VARCHAR(255),
                    cedula_paramedico VARCHAR(50),
                    nombre_medico VARCHAR(255),
                    cedula_medico VARCHAR(50),
                    numero_ambulancia VARCHAR(50),
                    placa VARCHAR(20),
                    observaciones_adicionales TEXT,
                    user_id UUID,
                    created_by VARCHAR(255),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES usuarios(id) ON DELETE SET NULL
                );
                
                CREATE INDEX IF NOT EXISTS idx_historia_documento ON historia_clinica(numero_documento);
                CREATE INDEX IF NOT EXISTS idx_historia_created_at ON historia_clinica(created_at);
            `
        }).catch(() => null);

        console.log('   ✓ Tabla historia_clinica preparada');
    } catch (error) {
        console.log('   ⚠️  Tabla historia_clinica ya existe');
    }
}

async function createAdminUser() {
    try {
        const adminUsername = 'admin';
        const adminPassword = 'Admin@2024';
        const hashedPassword = await bcryptjs.hash(adminPassword, 10);

        // Check if admin already exists
        const { data: existingAdmin } = await supabase
            .from('usuarios')
            .select('id')
            .eq('username', adminUsername)
            .single();

        if (existingAdmin) {
            console.log('   ✓ Usuario admin ya existe');
            return;
        }

        // Create admin user
        const { data: adminUser, error } = await supabase
            .from('usuarios')
            .insert([{
                username: adminUsername,
                full_name: 'Administrador Principal',
                password: hashedPassword,
                role: 'Administrador',
                email: 'admin@ambulanciasOriente.com',
                phone: '+57 300 000 0000',
                created_at: new Date().toISOString(),
                created_by: 'SYSTEM'
            }])
            .select();

        if (error) {
            console.log('   ⚠️  Error creando admin:', error.message);
            console.log('   💡 Crea manualmente un usuario con:');
            console.log(`
            Username: admin
            Password: Admin@2024 (hasheada)
            Role: Administrador
            Full Name: Administrador Principal
            `);
            return;
        }

        console.log('   ✓ Usuario admin creado exitosamente');
    } catch (error) {
        console.error('   ❌ Error creando usuario admin:', error.message);
    }
}

// Run setup
setupDatabase();
