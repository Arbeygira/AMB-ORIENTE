# 📋 Sistema de Historia Clínica - Ambulancias Oriente SAS

## Descripción
Este módulo implementa un sistema completo de registro y consulta de historias clínicas basado en el formato de atención prehospitalaria de Ambulancias Oriente SAS. El sistema permite guardar, buscar y consultar historias clínicas de pacientes por número de documento.

## Características Principales

### 1. Formulario de Historia Clínica Completo
El formulario captura toda la información requerida según el formato oficial:

- **Información del Paciente**: Tipo y número de documento, nombre, apellido, fecha de nacimiento, edad, sexo, teléfono y domicilio
- **Información de la Atención**: Fecha, hora, lugar, tipo de atención y motivo de consulta
- **Descripción del Incidente**: Narrativa detallada de lo ocurrido
- **Signos Vitales**: Frecuencia cardíaca, respiratoria, presión arterial, temperatura, saturación de oxígeno y glucemia
- **Examen Físico**: Hallazgos del examen físico
- **Procedimientos Realizados**: Descripción de intervenciones
- **Medicamentos Administrados**: Nombre, dosis y vía de administración
- **Destino Final**: Ubicación a donde se traslada al paciente
- **Personal que Atiende**: Datos del paramédico y médico
- **Información de Ambulancia**: Número y placa del vehículo
- **Observaciones Adicionales**: Notas importantes

### 2. Búsqueda por Número de Documento
Sistema rápido de búsqueda que permite localizar todas las historias clínicas de un paciente ingresando su número de documento (cédula).

### 3. Menú Principal Personalizado
Página de inicio después del login que proporciona acceso a:
- Formulario de Atención
- Historia Clínica
- Panel Administrativo (solo para administradores)

## Archivos Creados/Modificados

### Nuevos Archivos
- **historia_clinica.html**: Interfaz principal para crear y buscar historias clínicas
- **menu.html**: Página de menú principal con navegación

### Archivos Modificados
- **backend/server.js**: Agregados 6 nuevos endpoints API
- **app.js**: Actualizada redirección post-login

## Endpoints API

### Historia Clínica
Todos los endpoints requieren autenticación (token JWT)

#### 1. Crear Nueva Historia Clínica
\\\
POST /api/historia-clinica
Content-Type: application/json
Authorization: Bearer {token}

{
  "numeroDocumento": "1234567890",
  "tipoDocumento": "CC",
  "nombrePaciente": "Juan",
  "apellidoPaciente": "Pérez",
  "fechaNacimiento": "1990-01-15",
  "edadPaciente": "34",
  "sexo": "M",
  "telefonoContacto": "3103542568",
  "domicilioPaciente": "Calle 10 #20-30",
  "fechaAtencion": "2026-12-05",
  "horaAtencion": "14:30",
  "lugarAtencion": "Oriente Antioqueño",
  "tipoAtencion": "Urgencia",
  "motivoConsulta": "Trauma",
  "descripcionIncidente": "Accidente de tránsito...",
  "signosVitales": {
    "frecuenciaCardiaca": "80",
    "frecuenciaRespiratoria": "20",
    "presionArterial": "120/80",
    "temperatura": "37.5",
    "saturacionOxigeno": "98",
    "glucemia": "100"
  },
  "examenFisico": "Sin alteraciones significativas",
  "procedimientosRealizados": "Vendaje, inmovilización",
  "medicamentosAdministrados": "Morphina 5mg IV",
  "destinoFinal": "Hospital",
  "nombreInstitución": "Hospital General",
  "nombreParamedico": "Carlos López",
  "cedulaParamedico": "1098765432",
  "nombreMedico": "Dr. Pedro García",
  "cedulaMedico": "1087654321",
  "numeroAmbulancia": "AMB-001",
  "placa": "ABC-123",
  "observacionesAdicionales": "Notas importantes..."
}

Respuesta Exitosa (201):
{
  "success": true,
  "message": "Historia clínica guardada correctamente",
  "historiaId": "507f1f77bcf86cd799439011",
  "numeroDocumento": "1234567890"
}
\\\

#### 2. Obtener Historia Clínica por ID
\\\
GET /api/historia-clinica/:id
Authorization: Bearer {token}

Respuesta Exitosa (200):
{
  "success": true,
  "historia": { ... }
}
\\\

#### 3. Buscar Historia Clínica por Número de Documento
\\\
GET /api/historia-clinica/paciente/:numeroDocumento
Authorization: Bearer {token}

Respuesta Exitosa (200):
{
  "success": true,
  "count": 2,
  "historias": [ ... ]
}

Respuesta No Encontrada (404):
{
  "success": false,
  "error": "No se encontraron historias clínicas para este paciente"
}
\\\

#### 4. Obtener Historias del Usuario Actual
\\\
GET /api/historia-clinica
Authorization: Bearer {token}

Respuesta Exitosa (200):
{
  "success": true,
  "count": 5,
  "historias": [ ... ]
}
\\\

#### 5. Actualizar Historia Clínica
\\\
PUT /api/historia-clinica/:id
Content-Type: application/json
Authorization: Bearer {token}

Respuesta Exitosa (200):
{
  "success": true,
  "message": "Historia clínica actualizada correctamente"
}
\\\

#### 6. Eliminar Historia Clínica (Solo Admin)
\\\
DELETE /api/historia-clinica/:id
Authorization: Bearer {token}

Respuesta Exitosa (200):
{
  "success": true,
  "message": "Historia clínica eliminada correctamente"
}
\\\

#### 7. Reporte de Historias Clínicas (Solo Admin)
\\\
GET /api/reportes/historia-clinica?startDate=2026-01-01&endDate=2026-12-31&numeroDocumento=1234567890
Authorization: Bearer {token}

Respuesta Exitosa (200):
{
  "success": true,
  "count": 3,
  "historias": [ ... ]
}
\\\

## Cómo Usar

### 1. Iniciar el Sistema
\\\ash
cd backend
npm start
\\\

### 2. Acceder a la Aplicación
- Abrir en navegador: http://localhost:3000 (o donde esté alojada)
- Iniciar sesión con credenciales de usuario

### 3. Crear Nueva Historia Clínica
1. Después del login, se abrirá el menú principal
2. Hacer clic en "Historia Clínica"
3. Seleccionar tab "Nueva Historia"
4. Completar el formulario con toda la información del paciente
5. Hacer clic en "Guardar Historia Clínica"

### 4. Consultar Historias Clínicas
1. En la página de Historia Clínica, ir a tab "Buscar por Documento"
2. Ingresar el número de documento del paciente
3. Hacer clic en "Buscar"
4. Ver todas las historias clínicas del paciente ordenadas por fecha (más recientes primero)
5. Hacer clic en "Ver Detalles" para ver información completa

## Integración con MongoDB

El sistema está configurado para usar MongoDB con Atlas. Para activar MongoDB:

1. Asegurarse que la URI de MongoDB esté configurada en .env:
   \\\
   MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/ambulancias_oriente
   \\\

2. Los índices se crean automáticamente al conectar:
   - Índice en \
umeroDocumento\ para búsquedas rápidas
   - Índice en \createdAt\ para ordenamiento

## Seguridad y Control de Acceso

- **Autenticación**: Todo acceso requiere JWT válido
- **Autorización**: 
  - Usuarios regulares: pueden crear y ver sus propias historias
  - Administradores: pueden eliminar historias y ver reportes
- **Validación**: El número de documento es requerido obligatoriamente

## Notas Importantes

- Las historias clínicas se guardan tal como están completadas en el formulario
- Se registra automáticamente: usuario que creó, fecha y hora de creación/actualización
- Las búsquedas por documento de paciente son case-sensitive
- El sistema mantiene un historial completo sin eliminar datos automáticamente
- Para administradores: usar reportes para análisis de datos

---
Última actualización: 2026-12-05
Versión: 1.0.0
