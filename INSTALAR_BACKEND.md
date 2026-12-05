# 🚀 Instalación del Backend - Ambulancias Oriente SAS

## Pasos para instalar y ejecutar el servidor

### 1️⃣ Verificar que Node.js está instalado

Abra PowerShell o Command Prompt y ejecute:

```bash
node --version
npm --version
```

Si no tiene Node.js instalado, descárguelo desde: https://nodejs.org/

### 2️⃣ Ir a la carpeta del backend

```bash
cd backend
```

### 3️⃣ Instalar las dependencias

```bash
npm install
```

Este comando instalará:
- express (servidor web)
- mongodb (cliente de base de datos)
- cors (permitir peticiones desde el navegador)
- dotenv (cargar variables de entorno)
- bcryptjs (encriptar contraseñas)
- jsonwebtoken (autenticación)

### 4️⃣ Configurar las variables de entorno

Dentro de la carpeta `backend`, copie el archivo `.env.example` a `.env`:

**En Windows (PowerShell):**
```bash
Copy-Item .env.example .env
```

**O en Command Prompt:**
```bash
copy .env.example .env
```

**O manualmente:**
1. Copie el contenido de `.env.example`
2. Cree un nuevo archivo llamado `.env` en la carpeta backend
3. Pegue el contenido

### 5️⃣ Editar el archivo .env

Abra el archivo `.env` en un editor de texto (Notepad, VSCode, etc.) y verifique:

```
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/ambulancias_oriente
PORT=3000
NODE_ENV=development
JWT_SECRET=cambiar_esto_por_una_cadena_muy_segura
CORS_ORIGIN=http://localhost:8000,http://localhost:3000
```

**Lo más importante:** Verificar que la URI de MongoDB sea correcta.

### 6️⃣ Iniciar el servidor

```bash
npm start
```

Debe ver algo como esto:

```
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🚀 Ambulancias Oriente - Backend API                ║
║   ✓ Servidor corriendo en puerto 3000                 ║
║   ✓ MongoDB conectado                                 ║
║   📍 http://localhost:3000                            ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

---

## ✅ Verificar que el servidor funciona

Abra otra ventana de PowerShell o navegador y pruebe:

### Opción 1: Con PowerShell

```bash
Invoke-WebRequest http://localhost:3000/api/health
```

Debe ver:
```
StatusCode        : 200
StatusDescription : OK
Content           : {"success":true,"status":"API funcionando correctamente"...}
```

### Opción 2: Con el navegador

Visite: `http://localhost:3000/api/health`

Debe ver un JSON indicando que el servidor está funcionando.

---

## 🔐 Crear el primer usuario administrador

Una vez que el servidor está corriendo, abra PowerShell y ejecute:

```bash
$body = @{
    username = "admin"
    password = "admin123"
    fullName = "Administrador"
    role = "Administrador"
    email = "admin@ambulancias.com"
    phone = "310 354 2568"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/usuarios" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

O use este script más simple en Command Prompt:

```bash
curl -X POST http://localhost:3000/api/usuarios ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"password\":\"admin123\",\"fullName\":\"Administrador\",\"role\":\"Administrador\",\"email\":\"admin@ambulancias.com\",\"phone\":\"310 354 2568\"}"
```

---

## 🌐 Acceder desde la aplicación web

1. Abra el archivo `index_login.html` en el navegador (o `http://localhost:8000` si está sirviendo con Python/Live Server)
2. Inicie sesión con:
   - **Usuario:** admin
   - **Contraseña:** admin123

La aplicación se conectará automáticamente al backend en `http://localhost:3000/api`

---

## 🔧 Troubleshooting

### ❌ Error: "npm: command not found"

**Solución:** Node.js no está instalado. Descárguelo desde https://nodejs.org/

### ❌ Error: "EADDRINUSE: address already in use :::3000"

**Solución 1:** Cambiar el puerto en `.env`:
```
PORT=3001
```

**Solución 2:** Matar el proceso que usa el puerto 3000:
```bash
# PowerShell
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# Command Prompt
taskkill /IM node.exe /F
```

### ❌ Error: "MongoNetworkError"

**Verificar:**
1. URI de MongoDB en `.env` es correcta
2. Credenciales de MongoDB son válidas
3. IP está whitelistada en MongoDB Atlas (Networks > IP Whitelist)
4. Conexión a internet está disponible

### ❌ Error: "Cannot find module 'express'"

**Solución:**
```bash
npm install
```

---

## 📚 Siguiente: Crear más usuarios

Desde admin.html:
1. Inicie sesión con el usuario administrador
2. Vaya a admin.html
3. Cree nuevos usuarios desde el panel

O desde la línea de comandos usando curl (como se mostró arriba).

---

## 🎯 Resumen

```
1. npm install          ← Instalar paquetes
2. Configurar .env      ← URI de MongoDB
3. npm start            ← Iniciar servidor
4. Crear usuario admin  ← Usar curl o PowerShell
5. Acceder desde web    ← http://localhost:8000
```

**¡El sistema está listo!**
