# Backend - Ambulancias Oriente SAS

API REST con Node.js, Express y MongoDB para el sistema de atención prehospitalaria.

## 🚀 Instalación Rápida

### Paso 1: Instalar dependencias

```bash
cd backend
npm install
```

### Paso 2: Configurar variables de entorno

```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env con tus valores
# Importante: Reemplazar USERNAME, PASSWORD en MONGODB_URI
```

### Paso 3: Iniciar servidor

```bash
npm start
```

Debe ver:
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

## 🔐 Autenticación

Todos los endpoints (excepto `/api/auth/login` y `/api/health`) requieren un JWT token.

### Login

```bash
POST /api/auth/login

{
  "username": "admin",
  "password": "admin123"
}

Respuesta:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "username": "admin",
    "fullName": "Administrador",
    "role": "Administrador"
  }
}
```

### Usar token en otros endpoints

Agregue el header:
```
Authorization: Bearer <token>
```

---

## 📚 Endpoints API

### 1. Health Check (Sin autenticación)

```
GET /api/health
```

Respuesta:
```json
{
  "success": true,
  "status": "API funcionando correctamente",
  "timestamp": "2024-12-05T...",
  "version": "1.0.0"
}
```

### 2. Autenticación

#### Login
```
POST /api/auth/login

Body:
{
  "username": "admin",
  "password": "admin123"
}
```

### 3. Usuarios

#### Crear usuario (Solo admin)
```
POST /api/usuarios

Headers:
Authorization: Bearer <token>

Body:
{
  "username": "nuevo_user",
  "fullName": "Nombre Completo",
  "password": "contraseña123",
  "role": "Medico",
  "email": "correo@ejemplo.com",
  "phone": "310 354 2568"
}
```

#### Obtener todos los usuarios (Solo admin)
```
GET /api/usuarios

Headers:
Authorization: Bearer <token>
```

#### Obtener usuario actual
```
GET /api/usuarios/me

Headers:
Authorization: Bearer <token>
```

#### Actualizar usuario
```
PUT /api/usuarios/:id

Headers:
Authorization: Bearer <token>

Body:
{
  "fullName": "Nuevo nombre",
  "email": "nuevo@email.com",
  "phone": "310 354 2568"
}
```

#### Eliminar usuario (Solo admin)
```
DELETE /api/usuarios/:id

Headers:
Authorization: Bearer <token>
```

### 4. Formatos de Atención

#### Guardar formato
```
POST /api/formatos

Headers:
Authorization: Bearer <token>

Body: {
  "firstName": "Juan",
  "lastName": "Pérez",
  "idType": "CC",
  "idNumber": "12345678",
  ... (todos los campos del formulario)
}
```

#### Obtener formatos del usuario
```
GET /api/formatos

Headers:
Authorization: Bearer <token>
```

#### Obtener un formato específico
```
GET /api/formatos/:id

Headers:
Authorization: Bearer <token>
```

#### Actualizar formato
```
PUT /api/formatos/:id

Headers:
Authorization: Bearer <token>

Body: { ... datos actualizados ... }
```

#### Eliminar formato
```
DELETE /api/formatos/:id

Headers:
Authorization: Bearer <token>
```

### 5. Reportes y Estadísticas

#### Obtener reportes de formatos (Solo admin)
```
GET /api/reportes/formatos?startDate=2024-12-01&endDate=2024-12-31

Headers:
Authorization: Bearer <token>
```

#### Obtener estadísticas (Solo admin)
```
GET /api/estadisticas

Headers:
Authorization: Bearer <token>
```

---

## 🗄️ Estructura de Base de Datos

### Colección: usuarios

```json
{
  "_id": ObjectId,
  "username": "admin",
  "fullName": "Administrador",
  "password": "hashed_password",
  "role": "Administrador",
  "email": "admin@ambulancias.com",
  "phone": "310 354 2568",
  "createdAt": "2024-12-05T...",
  "lastLogin": "2024-12-05T...",
  "createdBy": "sistema"
}
```

### Colección: formatos

```json
{
  "_id": ObjectId,
  "userId": ObjectId,
  "username": "admin",
  "firstName": "Juan",
  "lastName": "Pérez",
  "idType": "CC",
  ... (todos los campos del formulario),
  "createdAt": "2024-12-05T...",
  "updatedAt": "2024-12-05T..."
}
```

---

## 🔒 Seguridad

### Implementado:
- ✅ Contraseñas hasheadas con bcrypt
- ✅ JWT para autenticación
- ✅ Control de acceso basado en roles
- ✅ CORS configurado
- ✅ Validación de entrada

### Recomendaciones para Producción:

1. **Cambiar JWT_SECRET**
   ```
   Genere una cadena segura: openssl rand -base64 32
   ```

2. **Usar HTTPS**
   ```
   Instale certificado SSL/TLS
   ```

3. **Variables de entorno**
   ```
   Nunca commit .env a Git
   Use secretos en plataforma de despliegue
   ```

4. **Rate limiting**
   ```
   npm install express-rate-limit
   ```

5. **Validación de datos**
   ```
   npm install joi
   ```

---

## 🧪 Testing con cURL

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Usar token en siguiente petición
```bash
# Guardar token de respuesta anterior
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Obtener usuarios
curl http://localhost:3000/api/usuarios \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📦 Dependencias

- **express**: Framework web
- **cors**: Permitir peticiones cross-origin
- **mongodb**: Cliente de MongoDB
- **dotenv**: Cargar variables de entorno
- **body-parser**: Parsear JSON
- **bcryptjs**: Encriptar contraseñas
- **jsonwebtoken**: Generar/verificar JWT

---

## 🚀 Desplegar a Producción

### Opción 1: Heroku

```bash
# Instalar Heroku CLI
heroku login
heroku create ambulancias-oriente-api

# Configurar variables
heroku config:set MONGODB_URI="mongodb+srv://..."
heroku config:set JWT_SECRET="tu_secreto_seguro"
heroku config:set NODE_ENV="production"

# Desplegar
git push heroku main
```

### Opción 2: Railway

1. Conectar repositorio GitHub
2. Crear proyecto
3. Configurar variables de entorno
4. Desplegar automáticamente

### Opción 3: AWS/Azure

Consulte documentación de cada plataforma.

---

## 🐛 Troubleshooting

### "Cannot find module 'express'"
```bash
npm install
```

### "MongoNetworkError"
- Verificar URI de MongoDB
- Verificar whitelist de IP en MongoDB Atlas
- Verificar credenciales

### "EADDRINUSE"
```bash
# Cambiar puerto en .env
PORT=3001
```

---

## 📞 Soporte

Para problemas, revisar:
- Logs del servidor
- Variables de entorno en .env
- Conexión a MongoDB
- Tokens JWT válidos

---

**Versión:** 1.0.0  
**Última actualización:** 2024-12-05  
**Ambulancias Oriente SAS**
