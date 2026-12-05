# 🚑 AMBULANCIAS ORIENTE SAS

Sistema de gestión de atención prehospitalaria con web login y base de datos MongoDB

---

## 📋 Descripción

Aplicación web completa para registrar y gestionar formatos de atención prehospitalaria de Ambulancias Oriente SAS.

### Características:
- ✅ **Autenticación segura** - Login sin registro público
- ✅ **Formulario médico completo** - Datos del paciente, signos vitales, procedimientos
- ✅ **Panel administrativo** - Gestión de usuarios y reportes
- ✅ **Base de datos MongoDB** - Almacenamiento en la nube
- ✅ **Interfaz responsiva** - Funciona en desktop y tablet
- ✅ **Sin dependencias externas** - Frontend en HTML/CSS/JS puro
- ✅ **Fallback local** - Funciona sin internet (almacenamiento local)
- ✅ **Backend Node.js** - API REST con Express

---

## 🗂️ Estructura del Proyecto

```
AMBULACIAS ORIENTE SAS/
│
├── 📄 index.html                 ← Página de inicio
├── 📄 index_login.html           ← Página de login
├── 📄 form.html                  ← Formulario de atención
├── 📄 admin.html                 ← Panel de administración
├── 📄 demo.html                  ← Demo con usuarios de prueba
├── 📄 setup.html                 ← Configuración inicial
├── 📄 test.html                  ← Pruebas de diagnostico
│
├── 📄 app.js                     ← Lógica de aplicación (frontend)
├── 📄 styles.css                 ← Estilos CSS
│
├── 📂 backend/                   ← Servidor Node.js
│   ├── 📄 server.js              ← API REST con Express (14 endpoints)
│   ├── 📄 package.json           ← Dependencias de npm
│   ├── 📄 .env                   ← Configuración (NO COMMIT)
│   ├── 📄 .env.example           ← Plantilla de configuración
│   ├── 📄 README.md              ← Documentación backend
│   ├── 📄 START_SERVER.bat       ← Script para iniciar (Windows)
│   ├── 📄 START_SERVER.ps1       ← Script para iniciar (PowerShell)
│   ├── 📄 .gitignore             ← Archivos a ignorar en Git
│   └── 📂 node_modules/          ← Paquetes instalados (AUTO)
│
├── 📂 docs/                      ← Documentación
│   └── (Archivos de documentación)
│
├── 📄 INSTALAR_BACKEND.md        ← Instrucciones paso a paso
└── 📄 README.md                  ← Este archivo
```

---

## 🚀 Inicio Rápido

### Opción 1: Solo Frontend (sin MongoDB)

```bash
# Abrir en navegador
# Windows: Double-click en index.html
# O abrir con un servidor web local

# Usar con Python:
python -m http.server 8000

# Luego visite: http://localhost:8000
```

Usuarios de demostración:
- Username: `admin` / Password: `admin123`
- Username: `medico1` / Password: `medico123`
- Username: `paramedico1` / Password: `param123`
- Username: `conductor1` / Password: `cond123`

### Opción 2: Con Backend y MongoDB (Recomendado)

```bash
# 1. Instalar dependencias del backend
cd backend
npm install

# 2. Configurar variables de entorno
# Copiar .env.example a .env y editar con tu URI de MongoDB
copy .env.example .env

# 3. Iniciar servidor - Opción A: Command Prompt
npm start

# O Opción B: Double-click en START_SERVER.bat
# O Opción C: PowerShell
.\START_SERVER.ps1

# 4. Abrir en navegador
# http://localhost:8000  (frontend)
# Backend corre en: http://localhost:3000
```

---

## 📊 Estructura del Formulario

El formulario de atención prehospitalaria incluye:

### 1. **Datos del Paciente**
- Nombre, apellido
- Tipo y número de documento
- Fecha de nacimiento, edad
- Teléfono, dirección

### 2. **Signos Vitales**
- Presión arterial
- Frecuencia cardíaca
- Frecuencia respiratoria
- Temperatura
- Saturación de oxígeno

### 3. **Procedimientos Realizados**
- Oxigenoterapia
- RCP
- Inmovilización
- Vendajes
- etc.

### 4. **Observaciones y Firma**
- Notas del profesional
- Firma digital

---

## 🔐 Seguridad

### Implementado:
- ✅ Contraseñas hasheadas con bcryptjs
- ✅ JWT para autenticación
- ✅ Control de acceso basado en roles
- ✅ CORS configurado
- ✅ Validación de entrada
- ✅ Token expira en 7 días

### Roles disponibles:
- **Administrador** - Acceso total, gestión de usuarios
- **Medico** - Crear y ver formatos
- **Paramedico** - Crear y ver formatos
- **Conductor** - Ver formatos (solo lectura)

---

## 📱 Usuarios y Contraseñas

### Admin (Local)
- **Usuario:** admin
- **Contraseña:** admin123
- **Rol:** Administrador

### Médico (Local)
- **Usuario:** medico1
- **Contraseña:** medico123
- **Rol:** Medico

### Paramédico (Local)
- **Usuario:** paramedico1
- **Contraseña:** param123
- **Rol:** Paramedico

### Conductor (Local)
- **Usuario:** conductor1
- **Contraseña:** cond123
- **Rol:** Conductor

> **Nota:** Estos son usuarios de demo almacenados localmente. Para MongoDB, cree usuarios en el backend.

---

## 🌐 API Backend

### Endpoints disponibles:

```
POST   /api/auth/login              - Autenticación
GET    /api/health                  - Verificar servidor
GET    /api/usuarios                - Listar usuarios (admin)
POST   /api/usuarios                - Crear usuario (admin)
GET    /api/usuarios/:id            - Obtener usuario
GET    /api/usuarios/me             - Usuario actual
PUT    /api/usuarios/:id            - Actualizar usuario
DELETE /api/usuarios/:id            - Eliminar usuario (admin)
POST   /api/formatos                - Guardar formato
GET    /api/formatos                - Listar formatos
GET    /api/formatos/:id            - Obtener formato
PUT    /api/formatos/:id            - Actualizar formato
DELETE /api/formatos/:id            - Eliminar formato
GET    /api/reportes/formatos       - Reportes (admin)
GET    /api/estadisticas            - Estadísticas (admin)
```

Vea [backend/README.md](backend/README.md) para documentación completa de API.

---

## 🛠️ Tecnologías Usadas

### Frontend
- HTML5
- CSS3
- JavaScript Vanilla (sin frameworks)

### Backend
- Node.js
- Express.js
- MongoDB
- JWT (autenticación)
- bcryptjs (encriptación)

### Sin dependencias externas en el frontend
- Totalmente customizado
- Compatible con navegadores modernos
- Responsive design

---

## 📖 Documentación Completa

Consulte los siguientes archivos para más información:

1. **[INSTALAR_BACKEND.md](INSTALAR_BACKEND.md)** - Paso a paso para instalar backend
2. **[backend/README.md](backend/README.md)** - Documentación de API
3. **[backend/.env.example](backend/.env.example)** - Configuración de entorno

---

## 🔧 Troubleshooting

### "No se puede conectar a MongoDB"
1. Verificar URI en `backend/.env`
2. Verificar credenciales de MongoDB Atlas
3. Verificar IP whitelistada en MongoDB Atlas (Networks > IP Whitelist)
4. La aplicación continúa funcionando con datos locales

### "Puerto 3000 en uso"
```bash
# Cambiar puerto en backend/.env
PORT=3001
```

### "npm command not found"
1. Instalar Node.js desde https://nodejs.org/
2. Reiniciar terminal

### "Dependencias no instaladas"
```bash
cd backend
npm install
```

---

## 🚀 Deploy a Producción

### Opción 1: Heroku (Recomendado)
```bash
heroku login
heroku create ambulancias-oriente-api
git push heroku main
```

### Opción 2: Railway
Conectar repositorio GitHub y desplegar automáticamente

### Opción 3: AWS/Azure
Consultar documentación de cada plataforma

---

## 📞 Contacto

**Ambulancias Oriente SAS**
- Teléfono: 310 354 2568
- Ubicación: Copacabana, Antioquia

---

## 📜 Licencia

Proyecto privado de Ambulancias Oriente SAS

---

## 📝 Versión

**v2.0.0** - Diciembre 2024 (Con Backend MongoDB)

---

## ✅ Estado de Implementación

- [x] Crear estructura HTML del formulario
- [x] Implementar validación del formulario
- [x] Crear sistema de login/autenticación
- [x] Crear panel administrativo
- [x] Crear backend con Node.js/Express
- [x] Conectar MongoDB
- [x] Implementar API REST (14 endpoints)
- [x] Implementar JWT
- [x] Crear documentación completa
- [x] Instalar y verificar dependencias
- [ ] Deploy a producción
- [ ] Testing en producción
- [ ] Crear backups automáticos

---

**¡Sistema listo para usar!** 🎉

Para comenzar, consulte [INSTALAR_BACKEND.md](INSTALAR_BACKEND.md)
