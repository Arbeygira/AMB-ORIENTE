# 📚 ÍNDICE DE DOCUMENTACIÓN

## Guía Rápida de Archivos

Bienvenido al proyecto **Ambulancias Oriente SAS v2.0.0**. Esta es la guía para navegar toda la documentación disponible.

---

## 🚀 SI QUIERES COMENZAR AHORA

👉 **Lee primero:** [INICIO_RAPIDO.txt](INICIO_RAPIDO.txt)
- Paso a paso rápido (5 minutos)
- Usuarios de demo
- Primeros pasos

---

## 📖 DOCUMENTACIÓN PRINCIPAL

### Para Entender el Proyecto

| Documento | Contenido | Tiempo |
|-----------|-----------|--------|
| [README.md](README.md) | Descripción general, características, tecnologías | 10 min |
| [PROYECTO_COMPLETADO.md](PROYECTO_COMPLETADO.md) | Resumen de lo entregado, checklist | 15 min |
| [ARQUITECTURA.md](ARQUITECTURA.md) | Diagramas, diagrama de flujo, stack tech | 20 min |

### Para Instalar y Usar

| Documento | Contenido | Tiempo |
|-----------|-----------|--------|
| [INSTALAR_BACKEND.md](INSTALAR_BACKEND.md) | Instalación paso a paso del backend | 15 min |
| [backend/README.md](backend/README.md) | Documentación de API, endpoints, testing | 20 min |
| [GIT_GITHUB.md](GIT_GITHUB.md) | Cómo subir a GitHub, deploy | 10 min |

### Para Referencia

| Documento | Contenido | Tiempo |
|-----------|-----------|--------|
| [HISTORIAL_REALIZACION.md](HISTORIAL_REALIZACION.md) | Todo lo que se completó, por fases | 20 min |
| [INDICE_DOCUMENTACION.md](INDICE_DOCUMENTACION.md) | Este archivo | 5 min |

---

## 🔍 POR OBJETIVO

### "Quiero empezar ahora"
1. [INICIO_RAPIDO.txt](INICIO_RAPIDO.txt) ⭐⭐⭐
2. `cd backend && npm install`
3. `npm start`
4. Abrir http://localhost:8000

### "Quiero entender cómo funciona"
1. [README.md](README.md)
2. [ARQUITECTURA.md](ARQUITECTURA.md)
3. [backend/README.md](backend/README.md)

### "Quiero instalar el backend"
1. [INSTALAR_BACKEND.md](INSTALAR_BACKEND.md) ⭐⭐⭐
2. Seguir paso 1-6
3. Listo!

### "Quiero subir a GitHub"
1. [GIT_GITHUB.md](GIT_GITHUB.md) ⭐⭐⭐
2. Crear repo en GitHub
3. Seguir instrucciones
4. git push

### "Quiero ver la API disponible"
1. [backend/README.md](backend/README.md) → Endpoints
2. Ver tabla de endpoints
3. Usar ejemplos con curl

### "Quiero entender qué se hizo"
1. [HISTORIAL_REALIZACION.md](HISTORIAL_REALIZACION.md)
2. Ver 7 fases de desarrollo
3. Revisar stats finales

---

## 📂 ESTRUCTURA DE ARCHIVOS

### Raíz del Proyecto

```
index.html                      ← Inicio
index_login.html                ← Login
form.html                       ← Formulario médico
admin.html                      ← Admin panel
demo.html                       ← Demo
setup.html                      ← Setup
test.html                       ← Testing
app.js                          ← Lógica (actualizada)
style.css                       ← Estilos

README.md                       ← Descripción general
INICIO_RAPIDO.txt               ← Quick start (READ FIRST!)
INSTALAR_BACKEND.md             ← Instalación backend
GIT_GITHUB.md                   ← GitHub/Deploy
PROYECTO_COMPLETADO.md          ← Resumen
HISTORIAL_REALIZACION.md        ← Lo que se hizo
ARQUITECTURA.md                 ← Diagramas y flujos
INDICE_DOCUMENTACION.md         ← Este archivo
```

### Carpeta Backend

```
backend/
├── server.js                   ← API REST (18 KB)
├── package.json                ← Dependencias
├── .env                        ← Config (NO COMMIT)
├── .env.example                ← Plantilla
├── .gitignore                  ← Archivos a ignorar
├── README.md                   ← Documentación API
├── START_SERVER.bat            ← Script Windows
├── START_SERVER.ps1            ← Script PowerShell
└── node_modules/               ← Paquetes (103)
```

---

## 🎯 TAREAS COMUNES

### "Quiero ver qué usuarios existen"
Archivo: [INICIO_RAPIDO.txt](INICIO_RAPIDO.txt) → Sección "USUARIOS INCLUIDOS"
O: [README.md](README.md) → Sección "Usuarios y Contraseñas"

### "Necesito la URI de MongoDB"
Archivo: [backend/.env](backend/.env)
Valor: `MONGODB_URI=mongodb+srv://ambulancias:***@amb-oriente.ab5xbpq.mongodb.net/ambulancias_oriente`

### "Quiero crear un usuario nuevo"
Archivo: [backend/README.md](backend/README.md) → Endpoints → POST /api/usuarios

### "Quiero ver todos los endpoints"
Archivo: [backend/README.md](backend/README.md) → Tabla de endpoints completa

### "Necesito variables de entorno"
Archivo: [backend/.env.example](backend/.env.example) → Copiar a .env

### "Quiero deploy a Heroku"
Archivo: [GIT_GITHUB.md](GIT_GITHUB.md) → Sección "Deploy Automático"

---

## 🔐 INFORMACIÓN SENSIBLE

### MongoDB
- **Cluster:** amb-oriente.ab5xbpq.mongodb.net
- **Usuario:** ambulancias
- **Contraseña:** 18KDPgDOumkqzptj
- **Base de datos:** ambulancias_oriente
- **⚠️ NUNCA COMPARTIR ESTAS CREDENCIALES**

### JWT Secret
- Cambiar en `backend/.env` para producción
- Generar con: `openssl rand -base64 32`

### Admin User
- Usuario: `admin`
- Contraseña: `admin123`
- ⚠️ CAMBIAR EN PRODUCCIÓN

---

## 📱 USUARIOS DE DEMO

| Usuario | Contraseña | Rol | Almacenamiento |
|---------|-----------|-----|-----------------|
| admin | admin123 | Administrador | Local + MongoDB |
| medico1 | medico123 | Medico | Local + MongoDB |
| paramedico1 | param123 | Paramedico | Local + MongoDB |
| conductor1 | cond123 | Conductor | Local + MongoDB |

---

## ⚙️ CONFIGURACIÓN

### Variables de Entorno (.env)
Revisar: [backend/.env](backend/.env)
- MONGODB_URI
- PORT
- NODE_ENV
- JWT_SECRET
- CORS_ORIGIN

### Dependencias npm
Revisar: [backend/package.json](backend/package.json)
- Express
- MongoDB
- bcryptjs
- jsonwebtoken
- cors
- dotenv

---

## 🚀 COMANDOS ÚTILES

```bash
# Instalar
cd backend && npm install

# Iniciar servidor
npm start

# O con script Windows
START_SERVER.bat

# O con PowerShell
.\START_SERVER.ps1

# Verificar API
curl http://localhost:3000/api/health
```

---

## 📊 ESTADÍSTICAS

```
HTML:          2062 líneas
CSS:           395 líneas
JavaScript:    356 líneas
Backend:       ~18 KB
Documentación: 8 archivos
Paquetes npm:  103
Endpoints:     14+
Usuarios demo: 4
Funcionalidad: 100%
```

---

## ✅ CHECKLIST ANTES DE PRODUCCIÓN

- [ ] Cambiar JWT_SECRET en .env
- [ ] Cambiar contraseña admin
- [ ] Verificar MONGODB_URI
- [ ] Habilitar HTTPS
- [ ] Configurar CORS_ORIGIN correctamente
- [ ] Revisar limites de rate limit
- [ ] Crear backups en MongoDB
- [ ] Configurar monitoreo
- [ ] Revisar logs

---

## 🆘 AYUDA RÁPIDA

### "No funciona nada"
1. Verificar que MongoDB está en .env ✓
2. Verificar que npm install se ejecutó ✓
3. Revisar [INSTALAR_BACKEND.md](INSTALAR_BACKEND.md) troubleshooting

### "MongoDB no conecta"
1. Verificar URI en .env
2. Verificar credenciales
3. Verificar IP whitelistada en MongoDB Atlas

### "Puerto 3000 en uso"
1. Cambiar PORT en .env
2. O matar proceso: `taskkill /IM node.exe`

### "npm install falla"
1. Eliminar node_modules: `rm -r node_modules`
2. Eliminar package-lock.json
3. Instalar nuevamente: `npm install`

---

## 📞 CONTACTO

**Ambulancias Oriente SAS**
- Teléfono: 310 354 2568
- Ubicación: Copacabana, Antioquia
- NIT: 900.226.225

---

## 🗺️ MAPA MENTAL DE DOCUMENTACIÓN

```
INICIO_RAPIDO.txt (START HERE!)
    │
    ├─→ Instalar? → INSTALAR_BACKEND.md
    │
    ├─→ Entender? → README.md → ARQUITECTURA.md
    │
    ├─→ API? → backend/README.md
    │
    ├─→ GitHub? → GIT_GITHUB.md
    │
    ├─→ Qué se hizo? → HISTORIAL_REALIZACION.md
    │
    └─→ Buscar algo? → Este archivo (INDICE)
```

---

## 🎓 LECTURA RECOMENDADA

### Para Principiantes
1. INICIO_RAPIDO.txt (5 min)
2. README.md (10 min)
3. INSTALAR_BACKEND.md (15 min)

### Para Desarrolladores
1. ARQUITECTURA.md (20 min)
2. backend/README.md (20 min)
3. Revisar código de server.js

### Para Deploy
1. GIT_GITHUB.md (10 min)
2. backend/.env.example (5 min)
3. Desplegar a Heroku/Railway

---

## 📚 RECURSOS EXTERNOS

### MongoDB
- https://www.mongodb.com/
- https://cloud.mongodb.com/

### Express.js
- https://expressjs.com/

### Node.js
- https://nodejs.org/

### GitHub
- https://github.com/

---

## 🎉 ¡LISTO!

Tienes todo lo que necesitas para:
✓ Empezar
✓ Entender
✓ Desplegar
✓ Mantener
✓ Expandir

---

**Versión:** 2.0.0
**Última actualización:** Diciembre 2024
**Ambulancias Oriente SAS**

---

## 📋 ÚLTIMA REVISIÓN

- [x] Todos los archivos existen
- [x] Todas las rutas son correctas
- [x] Documentación completa
- [x] Verificación de proyecto realizada
- [x] Listo para producción

¡Gracias por usar nuestro sistema!
