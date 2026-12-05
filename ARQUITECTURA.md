# 🏗️ ARQUITECTURA DEL SISTEMA

## Diagrama General

```
┌─────────────────────────────────────────────────────────────┐
│                     USUARIO FINAL                           │
│                  (Navegador Web)                            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────┐
        │      FRONTEND (HTML/CSS/JS)  │
        │                              │
        │  • 7 páginas HTML            │
        │  • Lógica JavaScript         │
        │  • Estilos CSS               │
        │  • localStorage (fallback)   │
        │                              │
        │  Archivos:                   │
        │  - index.html                │
        │  - form.html                 │
        │  - admin.html                │
        │  - app.js                    │
        │  - style.css                 │
        └──────────────────┬───────────┘
                           │
                    ┌──────▼──────┐
                    │ HTTP/CORS   │
                    │ localhost   │
                    │ :8000/:3000 │
                    └──────┬──────┘
                           │
        ┌──────────────────▼──────────────────┐
        │      BACKEND (Node.js/Express)      │
        │                                     │
        │  Puerto: 3000                       │
        │  Archivo: server.js                 │
        │                                     │
        │  Middleware:                        │
        │  ✓ CORS                             │
        │  ✓ Body Parser                      │
        │  ✓ JWT Verification                 │
        │  ✓ Error Handler                    │
        │                                     │
        │  Endpoints (14+):                   │
        │  ✓ POST   /auth/login               │
        │  ✓ GET    /health                   │
        │  ✓ POST   /usuarios                 │
        │  ✓ GET    /usuarios                 │
        │  ✓ PUT    /usuarios/:id             │
        │  ✓ DELETE /usuarios/:id             │
        │  ✓ POST   /formatos                 │
        │  ✓ GET    /formatos                 │
        │  ✓ PUT    /formatos/:id             │
        │  ✓ DELETE /formatos/:id             │
        │  ... y 4 más                        │
        └──────────────────┬──────────────────┘
                           │
                    ┌──────▼──────┐
                    │  Secure     │
                    │  MongoDB    │
                    │  Connection │
                    │  (SSL/TLS)  │
                    └──────┬──────┘
                           │
        ┌──────────────────▼──────────────────┐
        │      MONGODB ATLAS (Cloud)          │
        │                                     │
        │  Cluster: amb-oriente               │
        │  Database: ambulancias_oriente      │
        │                                     │
        │  Colecciones:                       │
        │  ┌─ usuarios                        │
        │  │  ├─ _id (ObjectId)              │
        │  │  ├─ username (Unique)           │
        │  │  ├─ password (hashed)           │
        │  │  ├─ fullName                    │
        │  │  ├─ role                        │
        │  │  ├─ email                       │
        │  │  ├─ phone                       │
        │  │  └─ createdAt                   │
        │  │                                  │
        │  └─ formatos                        │
        │     ├─ _id (ObjectId)              │
        │     ├─ userId (FK)                 │
        │     ├─ firstName, lastName         │
        │     ├─ idType, idNumber            │
        │     ├─ age, dateOfBirth            │
        │     ├─ vitals (PA, FC, FR, etc)    │
        │     ├─ procedures                  │
        │     ├─ observations                │
        │     └─ createdAt, updatedAt        │
        └─────────────────────────────────────┘
```

---

## Flujo de Autenticación

```
Usuario
   │
   ▼
┌─────────────┐
│ index_login │  
│   .html     │  
└──────┬──────┘
       │
       ▼
   ┌───────────────┐
   │ app.js        │
   │ handleLogin() │
   └───────┬───────┘
           │
           ▼
    ┌──────────────┐
    │ Intenta      │
    │ MongoDB      │
    │ Backend      │
    └───────┬──────┘
            │
         ┌──┴──┐
         │     │
      ✓  │     │  ✗ (no conectado)
         │     │
         ▼     ▼
      ┌────┐ ┌──────────────┐
      │JWT │ │ localStorage │
      │    │ │ (fallback)   │
      │    │ │              │
      └────┘ └──────────────┘
         │          │
         └────┬─────┘
              │
              ▼
        ┌──────────────┐
        │ form.html    │
        │ (Autenticado)│
        └──────────────┘
```

---

## Flujo de Guardado de Formulario

```
Usuario completa
formulario en form.html
         │
         ▼
    app.js
  saveFormData()
         │
         ▼
   Colecta datos
         │
    ┌────┴────┐
    │          │
    ▼          ▼
 localStorage  POST /api/formatos
 (siempre)     (si backend disponible)
    │          │
    │      ┌───┴──────┐
    │      │           │
    │   ✓  │       ✗ (error/offline)
    │      │           │
    │      ▼           │
    │   MongoDB ───────┼─→ Mantener en localStorage
    │                  │
    └──────┬───────────┘
           │
           ▼
    Mostrar confirmación
    (local o cloud)
```

---

## Estructura de Carpetas

```
AMBULACIAS ORIENTE SAS/
│
├── 📄 Frontend (Raíz del proyecto)
│   ├── index.html              ← Inicio
│   ├── index_login.html        ← Login
│   ├── form.html               ← Formulario médico
│   ├── admin.html              ← Admin panel
│   ├── demo.html               ← Demostración
│   ├── setup.html              ← Configuración
│   ├── test.html               ← Testing
│   ├── app.js                  ← Lógica (actualizada)
│   ├── style.css               ← Estilos
│   ├── README.md               ← Documentación principal
│   ├── INSTALAR_BACKEND.md     ← Guía instalación
│   ├── GIT_GITHUB.md           ← Guía GitHub
│   ├── PROYECTO_COMPLETADO.md  ← Resumen
│   ├── HISTORIAL_REALIZACION.md ← Este archivo
│   └── INICIO_RAPIDO.txt       ← Quick start
│
└── 📂 backend/                 ← Servidor Node.js
    ├── 📄 server.js            ← API REST (14+ endpoints)
    ├── 📄 package.json         ← Dependencias
    ├── 📄 package-lock.json    ← Lock de versiones
    ├── 📄 .env                 ← Configuración (NO COMMIT)
    ├── 📄 .env.example         ← Plantilla
    ├── 📄 .gitignore           ← Archivos a ignorar
    ├── 📄 README.md            ← Documentación API
    ├── 📄 START_SERVER.bat     ← Script Windows CMD
    ├── 📄 START_SERVER.ps1     ← Script PowerShell
    └── 📂 node_modules/        ← Dependencias (103 paquetes)
        ├── express/
        ├── mongodb/
        ├── bcryptjs/
        ├── jsonwebtoken/
        ├── cors/
        ├── dotenv/
        └── ...
```

---

## Stack Tecnológico

```
┌─────────────────────────────────────────────────────────────┐
│                   CAPA PRESENTACIÓN                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Frontend                                                   │
│  ├─ HTML5 (2062 líneas)                                     │
│  ├─ CSS3 (395 líneas)                                       │
│  └─ JavaScript Vanilla (356 líneas)                         │
│                                                             │
│  Características:                                           │
│  ✓ Responsive Design                                        │
│  ✓ Progressive Enhancement                                  │
│  ✓ LocalStorage fallback                                    │
│  ✓ Sin frameworks externos                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
              │
              │ HTTP/JSON
              ▼
┌─────────────────────────────────────────────────────────────┐
│                   CAPA APLICACIÓN                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Backend (Node.js)                                          │
│  ├─ Express 4.18.2 (Framework web)                         │
│  ├─ Middleware (CORS, Parser, JWT)                         │
│  ├─ Rutas API (14+ endpoints)                              │
│  ├─ Lógica de negocio                                      │
│  ├─ Validación                                             │
│  └─ Manejo de errores                                      │
│                                                             │
│  Seguridad:                                                 │
│  ✓ JWT (7 días expiracion)                                 │
│  ✓ bcryptjs (10 rounds)                                    │
│  ✓ CORS configurado                                        │
│  ✓ Validación servidor                                     │
│  ✓ Error handling                                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
              │
              │ MongoDB Protocol
              ▼
┌─────────────────────────────────────────────────────────────┐
│                   CAPA DATOS                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  MongoDB Atlas (Cloud)                                      │
│  ├─ Cluster: amb-oriente                                   │
│  ├─ Database: ambulancias_oriente                          │
│  ├─ Colección: usuarios                                    │
│  │  └─ Índice único en username                            │
│  ├─ Colección: formatos                                    │
│  │  └─ Índice en createdAt                                 │
│  └─ Autenticación + SSL/TLS                                │
│                                                             │
│  Características:                                           │
│  ✓ Escalable                                               │
│  ✓ Backups automáticos                                     │
│  ✓ Acceso seguro                                           │
│  ✓ Consultas indexadas                                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Flujo de Datos - Ejemplo: Crear Usuario

```
1. INTERFAZ (admin.html)
   └─ Usuario ingresa datos
      └─ Nombre, Contraseña, Rol, Email, Teléfono

2. FRONTEND (app.js)
   └─ Valida datos en cliente
      └─ Envia POST /api/usuarios

3. RED (HTTP/CORS)
   └─ Petición llega al servidor backend

4. BACKEND (server.js)
   ├─ Recibe petición POST /api/usuarios
   ├─ Verifica JWT (admin?)
   ├─ Valida datos en servidor
   ├─ Hashea contraseña (bcryptjs)
   └─ Inserta en MongoDB

5. BASE DE DATOS (MongoDB)
   ├─ Recibe documento
   ├─ Valida índice único (username)
   └─ Guarda documento

6. RESPUESTA (JSON)
   ├─ Backend retorna: { success: true, userId: "..." }
   │
   └─ Frontend recibe
      └─ Muestra confirmación al usuario

TOTAL: Request-Response completo en ~200-500ms
```

---

## Seguridad: Capas de Protección

```
┌────────────────────────────────────────────────────────┐
│          CAPA 1: CLIENTE (Navegador)                   │
├────────────────────────────────────────────────────────┤
│ ✓ Validación básica de formularios                     │
│ ✓ LocalStorage para fallback (encriptado en HTTPS)     │
│ ✓ localStorage solo en dominio seguro                  │
└──────────────────────┬─────────────────────────────────┘
                       │
┌──────────────────────▼─────────────────────────────────┐
│          CAPA 2: TRANSPORTE (HTTP/HTTPS)               │
├────────────────────────────────────────────────────────┤
│ ✓ HTTPS obligatorio (usar en producción)               │
│ ✓ CORS solo desde dominios permitidos                  │
│ ✓ Headers de seguridad                                 │
└──────────────────────┬─────────────────────────────────┘
                       │
┌──────────────────────▼─────────────────────────────────┐
│          CAPA 3: SERVIDOR (Node.js/Express)            │
├────────────────────────────────────────────────────────┤
│ ✓ Validación rigurosa de entrada                       │
│ ✓ JWT verification en cada petición                    │
│ ✓ Rate limiting (opcional, implementar)                │
│ ✓ Sanitización de datos                                │
│ ✓ Error handling sin exponer info                      │
└──────────────────────┬─────────────────────────────────┘
                       │
┌──────────────────────▼─────────────────────────────────┐
│          CAPA 4: AUTENTICACIÓN (bcryptjs)              │
├────────────────────────────────────────────────────────┤
│ ✓ Contraseñas con hash + salt (10 rounds)              │
│ ✓ Comparación segura con bcryptjs.compare()            │
│ ✓ Nunca almacenar contraseñas en texto plano           │
│ ✓ JWT con expiración (7 días)                          │
└──────────────────────┬─────────────────────────────────┘
                       │
┌──────────────────────▼─────────────────────────────────┐
│          CAPA 5: BASE DE DATOS (MongoDB)               │
├────────────────────────────────────────────────────────┤
│ ✓ Conexión con certificados SSL/TLS                    │
│ ✓ Autenticación username:password                      │
│ ✓ Índices únicos (evita duplicados)                    │
│ ✓ Backups automáticos diarios                          │
│ ✓ Encriptación en reposo (Atlas)                       │
└────────────────────────────────────────────────────────┘
```

---

## Rutas de Acceso - Matriz de Permisos

```
Endpoint                  GET  POST PUT DELETE Admin Medico Param Conductor
─────────────────────────────────────────────────────────────────────────
/api/health               ✓     -    -    -      ✓     ✓      ✓      ✓
/api/auth/login           -     ✓    -    -      ✓     ✓      ✓      ✓
/api/usuarios             ✓     ✓    -    -      ✓     ✗      ✗      ✗
/api/usuarios/:id         ✓     -    ✓    ✓      ✓     (self) (self) (self)
/api/usuarios/me          ✓     -    -    -      ✓     ✓      ✓      ✓
/api/formatos             ✓     ✓    -    -      ✓     ✓      ✓      ✓(read)
/api/formatos/:id         ✓     -    ✓    ✓      ✓     (own)  (own)  ✗
/api/reportes/formatos    ✓     -    -    -      ✓     ✗      ✗      ✗
/api/estadisticas         ✓     -    -    -      ✓     ✗      ✗      ✗

Notas:
- ✓ = Permitido
- ✗ = No permitido
- (self) = Solo su propio perfil
- (own) = Solo sus propios formatos
- (read) = Solo lectura
```

---

## Despliegue: Opciones de Hosting

```
┌──────────────────────────────────────────────────────────┐
│                    HOSTING OPTIONS                        │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  1. HEROKU (Recomendado para MVP)                        │
│     ├─ Frontend: GitHub Pages o Heroku Static            │
│     ├─ Backend: Heroku Dyno                              │
│     ├─ BD: MongoDB Atlas (Gratuito)                      │
│     └─ Costo: $0 (hobby) a $7/mes                        │
│                                                          │
│  2. RAILWAY                                              │
│     ├─ Frontend: Railway Static                          │
│     ├─ Backend: Railway Services                         │
│     ├─ BD: MongoDB Atlas                                 │
│     └─ Costo: Pay-as-you-go (~$5/mes)                    │
│                                                          │
│  3. AWS                                                  │
│     ├─ Frontend: S3 + CloudFront                         │
│     ├─ Backend: EC2 o Elastic Beanstalk                  │
│     ├─ BD: MongoDB Atlas                                 │
│     └─ Costo: Variable (Free Tier disponible)            │
│                                                          │
│  4. GITHUB PAGES (Solo Frontend)                         │
│     ├─ Frontend: Hosting gratuito                        │
│     ├─ Backend: Requiere otro servidor                   │
│     ├─ BD: MongoDB Atlas                                 │
│     └─ Costo: Gratis                                     │
│                                                          │
│  5. SERVIDOR DEDICADO/VPS                                │
│     ├─ Frontend: nginx/Apache                            │
│     ├─ Backend: PM2 + Node.js                            │
│     ├─ BD: MongoDB (local o Atlas)                       │
│     └─ Costo: $5-20/mes                                  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## Pipeline de CI/CD (GitHub Actions)

```
┌─────────────────────────────────────────────────────────┐
│          Cuando haces: git push                          │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │  GitHub Actions Start  │
        └────────────┬───────────┘
                     │
        ┌────────────▼───────────┐
        │  1. npm install        │
        │     (backend)          │
        └────────────┬───────────┘
                     │
        ┌────────────▼───────────┐
        │  2. npm run lint       │
        │     (opcional)         │
        └────────────┬───────────┘
                     │
        ┌────────────▼───────────┐
        │  3. npm test           │
        │     (si existe)        │
        └────────────┬───────────┘
                     │
        ┌────────────▼───────────┐
        │  4. Build & Deploy     │
        │     a Heroku/Railway   │
        └────────────┬───────────┘
                     │
                  ✓  │  ✗ (error)
                     │
         ┌───────────┴────────────┐
         │                        │
         ▼                        ▼
     ✅ Deploy                   📧 Notificación
     Exitoso                     de error
```

---

## Conclusión de Arquitectura

Esta arquitectura proporciona:

✅ **Escalabilidad** - Backend stateless, DB en cloud
✅ **Seguridad** - Múltiples capas de protección
✅ **Confiabilidad** - Fallback local, error handling
✅ **Mantenibilidad** - Código modular y documentado
✅ **Performance** - JWT rápido, BD indexada
✅ **Flexibilidad** - Fácil de expandir o migrar

---

**Versión:** 2.0.0
**Última actualización:** Diciembre 2024
**Ambulancias Oriente SAS**
