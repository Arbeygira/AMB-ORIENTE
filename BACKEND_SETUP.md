# Backend Setup Guide - Ambulancias Oriente SAS

Este archivo proporciona instrucciones para configurar un backend opcional con Node.js y Express para funcionalidad completa con MongoDB.

## Requisitos

- Node.js v14 o superior
- npm (incluido con Node.js)
- Acceso a MongoDB Atlas

## Instalación del Backend

### 1. Crear carpeta de backend

```bash
mkdir backend
cd backend
npm init -y
```

### 2. Instalar dependencias

```bash
npm install express cors mongodb dotenv body-parser
```

### 3. Crear archivo `.env`

```
MONGODB_URI=mongodb+srv://db_username:18KDPgDOumkqzptj@amb-oriente.ab5xbpq.mongodb.net/ambulancias_oriente
PORT=3000
NODE_ENV=development
```

⚠️ **IMPORTANTE**: Nunca commit el archivo `.env` a GitHub. Agregue a `.gitignore`.

### 4. Crear archivo `server.js`

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Verificar conexión a MongoDB
let db;
let client;

MongoClient.connect(MONGODB_URI, { useUnifiedTopology: true })
    .then(conn => {
        client = conn;
        db = client.db('ambulancias_oriente');
        console.log('✓ Conectado a MongoDB');
    })
    .catch(err => {
        console.error('✗ Error conectando a MongoDB:', err);
        process.exit(1);
    });

// Rutas API

// 1. Crear nuevo formato
app.post('/api/forms', async (req, res) => {
    try {
        const form = {
            ...req.body,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        const result = await db.collection('formatos').insertOne(form);
        
        res.status(201).json({
            success: true,
            message: 'Formato guardado correctamente',
            id: result.insertedId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 2. Obtener todos los formatos
app.get('/api/forms', async (req, res) => {
    try {
        const forms = await db.collection('formatos')
            .find({})
            .sort({ createdAt: -1 })
            .toArray();
        
        res.json({
            success: true,
            count: forms.length,
            forms: forms
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 3. Obtener formato por ID
app.get('/api/forms/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const form = await db.collection('formatos')
            .findOne({ id: id });
        
        if (!form) {
            return res.status(404).json({
                success: false,
                error: 'Formato no encontrado'
            });
        }
        
        res.json({
            success: true,
            form: form
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 4. Actualizar formato
app.put('/api/forms/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = {
            ...req.body,
            updatedAt: new Date()
        };
        
        const result = await db.collection('formatos')
            .updateOne({ id: id }, { $set: updateData });
        
        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                error: 'Formato no encontrado'
            });
        }
        
        res.json({
            success: true,
            message: 'Formato actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 5. Eliminar formato
app.delete('/api/forms/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db.collection('formatos')
            .deleteOne({ id: id });
        
        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                error: 'Formato no encontrado'
            });
        }
        
        res.json({
            success: true,
            message: 'Formato eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 6. Autenticación (login)
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                error: 'Usuario y contraseña son requeridos'
            });
        }
        
        // Buscar usuario en base de datos
        const user = await db.collection('usuarios')
            .findOne({ username: username });
        
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        // Validar contraseña (en producción, usar bcrypt)
        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                error: 'Usuario o contraseña incorrectos'
            });
        }
        
        // Generar token (en producción, usar JWT)
        const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');
        
        res.json({
            success: true,
            token: token,
            user: {
                id: user._id,
                username: user.username,
                name: user.name
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 7. Reporte de formatos por rango de fechas
app.get('/api/reports/forms', async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        
        const query = {};
        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate);
            if (endDate) query.createdAt.$lte = new Date(endDate);
        }
        
        const forms = await db.collection('formatos')
            .find(query)
            .toArray();
        
        res.json({
            success: true,
            count: forms.length,
            forms: forms
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Ruta no encontrada'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  Ambulancias Oriente - Backend API    ║
║  Servidor ejecutándose en puerto ${PORT}    ║
╚════════════════════════════════════════╝
    `);
});

// Manejar cierre de la conexión
process.on('SIGINT', async () => {
    console.log('\nCerrando conexión...');
    if (client) {
        await client.close();
        console.log('✓ Conexión a MongoDB cerrada');
    }
    process.exit(0);
});
```

### 5. Crear script en `package.json`

Reemplace la sección "scripts":

```json
"scripts": {
    "start": "node server.js",
    "dev": "node server.js"
}
```

### 6. Ejecutar servidor

```bash
npm start
```

Debe ver:
```
╔════════════════════════════════════════╗
║  Ambulancias Oriente - Backend API    ║
║  Servidor ejecutándose en puerto 3000  ║
╚════════════════════════════════════════╝
```

## Configurar Frontend para usar Backend

Edite `app.js` y cambie:

```javascript
const API_BASE = 'http://localhost:3000/api'; // Para desarrollo local
// o
const API_BASE = 'https://tu-backend.com/api'; // Para producción
```

## Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/login` | Autenticar usuario |
| POST | `/api/forms` | Crear nuevo formato |
| GET | `/api/forms` | Obtener todos los formatos |
| GET | `/api/forms/:id` | Obtener formato específico |
| PUT | `/api/forms/:id` | Actualizar formato |
| DELETE | `/api/forms/:id` | Eliminar formato |
| GET | `/api/reports/forms` | Reporte de formatos |
| GET | `/api/health` | Verificar estado del servidor |

## Desplegar a Producción

### Opción 1: Heroku

```bash
heroku login
heroku create ambulancias-oriente-api
git push heroku main
heroku config:set MONGODB_URI=mongodb+srv://...
```

### Opción 2: Railway

1. Conectar repositorio GitHub
2. Configurar variable de entorno `MONGODB_URI`
3. Desplegar automáticamente

### Opción 3: Azure / AWS

Consulte documentación específica de cada plataforma.

## Seguridad Importante

⚠️ **Para producción**:

1. **Instale bcrypt para contraseñas**:
   ```bash
   npm install bcrypt
   ```

2. **Use JWT para tokens**:
   ```bash
   npm install jsonwebtoken
   ```

3. **Agregue validación de entrada**:
   ```bash
   npm install joi
   ```

4. **Proteja con variables de entorno**
5. **Use HTTPS obligatorio**
6. **Implemente rate limiting**
7. **Agregue logging seguro**

## Testing con cURL

```bash
# Health check
curl http://localhost:3000/api/health

# Crear formato
curl -X POST http://localhost:3000/api/forms \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Juan","lastName":"Pérez"}'

# Obtener todos los formatos
curl http://localhost:3000/api/forms

# Obtener formato específico
curl http://localhost:3000/api/forms/123

# Actualizar formato
curl -X PUT http://localhost:3000/api/forms/123 \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Juan Carlos"}'

# Eliminar formato
curl -X DELETE http://localhost:3000/api/forms/123
```

## Troubleshooting

### "Cannot find module 'express'"
```bash
npm install
```

### "MongoNetworkError"
- Verificar URI de MongoDB
- Verificar whitelist de IP en MongoDB Atlas
- Verificar credenciales

### "EADDRINUSE: address already in use :::3000"
```bash
# Cambiar puerto en .env o matar proceso
# Linux/Mac
lsof -ti:3000 | xargs kill -9
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Recursos Adicionales

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

**Notas**: Este backend es una propuesta básica. Para producción, se recomienda agregar autenticación más robusta, validación de datos, logging, y seguridad adicional.
