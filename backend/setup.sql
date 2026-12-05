-- ============================================================================
-- AMBULANCIAS ORIENTE SAS - CONFIGURACIÓN INICIAL DE BASE DE DATOS
-- Base de Datos: Supabase PostgreSQL
-- ============================================================================

-- ============================================================================
-- 1. TABLA DE USUARIOS (Autenticación y Control de Acceso)
-- ============================================================================

CREATE TABLE IF NOT EXISTS usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'Paramedico',
    email VARCHAR(255),
    phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE,
    last_login TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE
);

-- Crear índices para optimizar búsquedas
CREATE INDEX IF NOT EXISTS idx_usuarios_username ON usuarios(username);
CREATE INDEX IF NOT EXISTS idx_usuarios_created_at ON usuarios(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_usuarios_role ON usuarios(role);

-- Comentarios
COMMENT ON TABLE usuarios IS 'Tabla de usuarios del sistema';
COMMENT ON COLUMN usuarios.username IS 'Nombre de usuario único';
COMMENT ON COLUMN usuarios.password IS 'Contraseña hasheada con bcryptjs';
COMMENT ON COLUMN usuarios.role IS 'Rol: Administrador, Medico, Paramedico, Conductor';

-- ============================================================================
-- 2. TABLA DE FORMULARIOS (Registros Generales)
-- ============================================================================

CREATE TABLE IF NOT EXISTS formatos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero_documento VARCHAR(50) NOT NULL,
    nombre_paciente VARCHAR(255) NOT NULL,
    apellido_paciente VARCHAR(255),
    edad INT,
    genero VARCHAR(20),
    telefono_paciente VARCHAR(20),
    domicilio_paciente TEXT,
    motivo_consulta TEXT NOT NULL,
    hallazgos_clinico TEXT,
    institucion_destino VARCHAR(255),
    observaciones TEXT,
    usuario VARCHAR(255),
    user_id UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    created_by VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices
CREATE INDEX IF NOT EXISTS idx_formatos_documento ON formatos(numero_documento);
CREATE INDEX IF NOT EXISTS idx_formatos_created_at ON formatos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_formatos_user_id ON formatos(user_id);

COMMENT ON TABLE formatos IS 'Formularios de atención prehospitalaria';
COMMENT ON COLUMN formatos.numero_documento IS 'Número de documento del paciente';

-- ============================================================================
-- 3. TABLA DE HISTORIAS CLÍNICAS (Formato Completo de Atención)
-- ============================================================================

CREATE TABLE IF NOT EXISTS historia_clinica (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- DATOS DEL PACIENTE
    tipo_documento VARCHAR(20),
    numero_documento VARCHAR(50) NOT NULL,
    nombre_paciente VARCHAR(255) NOT NULL,
    apellido_paciente VARCHAR(255),
    fecha_nacimiento DATE,
    edad_paciente INT,
    sexo VARCHAR(20),
    generoPaciente VARCHAR(20),
    telefono_contacto VARCHAR(20),
    domicilio_paciente TEXT,
    
    -- INFORMACIÓN DE LA ATENCIÓN
    fecha_atencion DATE,
    hora_atencion TIME,
    lugar_atencion TEXT,
    tipo_atencion VARCHAR(100),
    motivo_consulta TEXT,
    descripcion_incidente TEXT,
    
    -- SIGNOS VITALES
    frecuencia_cardiaca INT,
    frecuencia_respiratoria INT,
    presion_arterial VARCHAR(20),
    temperatura DECIMAL(5,2),
    saturacion_oxigeno INT,
    glucemia INT,
    
    -- EXAMEN Y PROCEDIMIENTOS
    examen_fisico TEXT,
    procedimientos_realizados TEXT,
    medicamentos_administrados TEXT,
    
    -- DESTINO
    destino_final VARCHAR(255),
    nombre_institucion VARCHAR(255),
    
    -- PERSONAL RESPONSABLE
    nombre_paramedico VARCHAR(255),
    cedula_paramedico VARCHAR(50),
    nombre_medico VARCHAR(255),
    cedula_medico VARCHAR(50),
    
    -- INFORMACIÓN DE AMBULANCIA
    numero_ambulancia VARCHAR(50),
    placa VARCHAR(20),
    
    -- OBSERVACIONES Y METADATA
    observaciones_adicionales TEXT,
    hallazgosClinico TEXT,
    institucionDestino VARCHAR(255),
    
    -- REGISTRO
    user_id UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    created_by VARCHAR(255),
    usuario VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices
CREATE INDEX IF NOT EXISTS idx_historia_documento ON historia_clinica(numero_documento);
CREATE INDEX IF NOT EXISTS idx_historia_created_at ON historia_clinica(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_historia_user_id ON historia_clinica(user_id);
CREATE INDEX IF NOT EXISTS idx_historia_fecha ON historia_clinica(fecha_atencion);

COMMENT ON TABLE historia_clinica IS 'Historias clínicas - Formato de Atención Prehospitalaria';
COMMENT ON COLUMN historia_clinica.numero_documento IS 'Número de documento del paciente (clave de búsqueda)';
COMMENT ON COLUMN historia_clinica.motivo_consulta IS 'Razón principal de la consulta';
COMMENT ON COLUMN historia_clinica.destino_final IS 'Institución de referencia';

-- ============================================================================
-- 4. USUARIO ADMINISTRADOR PRINCIPAL
-- ============================================================================

-- Insertar usuario admin (contraseña: Admin@2024 hasheada)
INSERT INTO usuarios (
    username, 
    full_name, 
    password, 
    role, 
    email, 
    phone, 
    created_by,
    is_active
) VALUES (
    'admin',
    'Administrador Principal',
    '$2a$10$ZIEomTI2KvP2h6RsgKgXN.KnKXWPtOqd7ylPpFSKT4D.hR1TMyGPW',  -- Admin@2024
    'Administrador',
    'admin@ambulanciasOriente.com',
    '+57 300 000 0000',
    'SYSTEM',
    TRUE
) ON CONFLICT (username) DO NOTHING;

-- ============================================================================
-- 5. VERIFICACIÓN Y CONFIRMACIÓN
-- ============================================================================

-- Ver tablas creadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('usuarios', 'formatos', 'historia_clinica');

-- Ver usuario admin creado
SELECT username, full_name, role, created_at FROM usuarios WHERE username = 'admin';
