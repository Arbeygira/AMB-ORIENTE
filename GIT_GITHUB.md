# 📤 Instrucciones para Subir a GitHub

## 1️⃣ Crear Repositorio en GitHub

1. Ir a https://github.com/new
2. Nombre del repositorio: `ambulancias-oriente-sas`
3. Descripción: "Sistema de atención prehospitalaria con login y MongoDB"
4. Seleccionar "Public" (para que sea accesible)
5. Click en "Create repository"

---

## 2️⃣ Inicializar Git Localmente

Abra PowerShell o Command Prompt en la carpeta del proyecto:

```bash
cd "C:\Users\arbey\Desktop\AMBULACIAS ORIENTE SAS"
```

Inicializar repositorio:

```bash
git init
```

Agregar todos los archivos:

```bash
git add .
```

Crear primer commit:

```bash
git commit -m "Initial commit: Ambulancias Oriente SAS v2.0.0 - Frontend + Backend + MongoDB"
```

---

## 3️⃣ Conectar con GitHub

Reemplazar `tu-usuario` con tu usuario de GitHub:

```bash
git remote add origin https://github.com/tu-usuario/ambulancias-oriente-sas.git
```

Cambiar rama a `main`:

```bash
git branch -M main
```

Subir a GitHub:

```bash
git push -u origin main
```

---

## 4️⃣ Archivo .gitignore

Ya existe en `backend/.gitignore`, pero asegúrese que incluya:

```
backend/node_modules/
backend/.env
backend/npm-debug.log
.DS_Store
Thumbs.db
```

> **IMPORTANTE:** `.env` NO debe subirse a GitHub por seguridad

---

## 5️⃣ Crear Archivo .env.production

Para cuando desplegue en servidor, cree un archivo de ejemplo:

```bash
# backend/.env.production
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/ambulancias_oriente
PORT=3000
NODE_ENV=production
JWT_SECRET=cambiar_por_secreto_muy_seguro_en_produccion
CORS_ORIGIN=https://mi-dominio.com
```

**NUNCA commit .env.production**

---

## 🔄 Flujo de Trabajo con Git

### Hacer cambios:

```bash
# Editar archivos...

# Ver cambios
git status

# Agregar archivos modificados
git add .

# O agregar archivos específicos
git add app.js

# Commit con mensaje descriptivo
git commit -m "Actualizar validación de formulario"

# Subir a GitHub
git push
```

### Crear rama para nuevas características:

```bash
# Crear rama
git checkout -b feature/nueva-caracteristica

# Hacer cambios...

# Commit
git commit -m "Agregar nueva característica"

# Subir rama
git push -u origin feature/nueva-caracteristica

# En GitHub: Crear Pull Request
```

---

## 🔐 Proteger Credenciales

### En GitHub:

1. **Settings** → **Secrets and variables** → **Actions**
2. Crear secreto `MONGODB_URI` con tu URI de MongoDB
3. Usarlo en scripts de CI/CD

### Archivo .env local:

```bash
# NUNCA commit a GitHub
backend/.env
backend/.env.local
backend/.env.*.local
```

---

## 📝 Commits Significativos

Ejemplos de buenos commits:

```
✓ Inicial commit: Ambulancias Oriente v2.0.0
✓ Agregar formulario de atención prehospitalaria
✓ Implementar API REST con 14 endpoints
✓ Conectar MongoDB
✓ Agregar panel administrativo
✓ Implementar autenticación JWT
✓ Corregir validación de formulario
```

Evitar:

```
✗ fixes
✗ actualizar
✗ cambios
✗ bug fix
```

---

## 🚀 Deploy Automático con GitHub

### Opción 1: Heroku (Recomendado)

1. Instalar Heroku CLI desde https://devcenter.heroku.com/articles/heroku-cli
2. En el proyecto:

```bash
heroku login
heroku create ambulancias-oriente-api
heroku config:set MONGODB_URI="mongodb+srv://ambulancias:password@..."
heroku config:set JWT_SECRET="tu-secreto-muy-seguro"
git push heroku main
```

### Opción 2: Railway

1. Ir a https://railway.app
2. Conectar GitHub
3. Seleccionar repositorio
4. Crear proyecto
5. Configurar variables de entorno
6. Desplegar automáticamente

### Opción 3: GitHub Pages (Solo Frontend)

Para desplegar solo el frontend:

```bash
# En Settings del repositorio
# GitHub Pages → Branch: main → Folder: / (root)
```

Acceso: `https://tu-usuario.github.io/ambulancias-oriente-sas/`

---

## 📋 Checklist Pre-Push

Antes de hacer `git push`:

```bash
# ✓ Verificar que no hay .env
git status | grep ".env"

# ✓ Verificar que no hay node_modules
git status | grep "node_modules"

# ✓ Verificar archivos modificados
git status

# ✓ Revisar cambios
git diff

# ✓ Crear commit
git add .
git commit -m "Descripción clara"

# ✓ Hacer push
git push
```

---

## 🔧 Comandos Útiles

```bash
# Ver historial de commits
git log

# Ver commits de archivo específico
git log -- app.js

# Ver diferencias entre commits
git diff HEAD~1 HEAD

# Deshacer último commit (no publicado)
git reset --soft HEAD~1

# Ver rama actual
git branch

# Cambiar de rama
git checkout nombre-rama

# Eliminar rama local
git branch -d nombre-rama

# Eliminar rama remota
git push origin --delete nombre-rama
```

---

## 🤝 Colaboración

### Si trabajas con otros:

```bash
# Descargar últimos cambios del servidor
git pull

# Ver cambios de otros
git log --oneline

# Si hay conflictos, resolver manualmente
git diff

# Después de resolver conflictos
git add .
git commit -m "Resolver conflictos merge"
git push
```

---

## 📊 GitHub Community

Agregar a tu repositorio para mejor visibilidad:

### Archivo: `.github/CONTRIBUTING.md`

```markdown
# Contribuyendo

1. Fork el proyecto
2. Crear rama (`git checkout -b feature/feature`)
3. Commit cambios (`git commit -am 'Agregar feature'`)
4. Push a la rama (`git push origin feature/feature`)
5. Abrir Pull Request
```

### Archivo: `LICENSE`

Agregar licencia MIT (compatible con proyectos privados):

```
MIT License

Copyright (c) 2024 Ambulancias Oriente SAS

Prohibido use comercial sin permiso explícito.
```

---

## ✅ Después de Hacer Push

1. Verificar en GitHub que los archivos están ahí
2. Ver README en la página principal
3. Verificar que `.env` NO está incluido
4. Verificar que `node_modules` NO está incluido

---

## 🔐 Cambiar Credenciales Comprometidas

Si accidentalmente subes credenciales:

```bash
# 1. Crear archivo .env.backup (guardar)
cp backend/.env backend/.env.backup

# 2. Cambiar credenciales en MongoDB Atlas

# 3. Actualizar .env con nuevas credenciales

# 4. Forzar quitar archivo del historio de Git
git rm --cached backend/.env
git commit -m "Remove .env from repository"
git push

# 5. Generar nuevo JWT_SECRET
# En PowerShell:
# [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).Guid))
```

---

## 📞 Soporte

Para problemas con Git:

```bash
# Ver configuración actual
git config --list

# Configurar usuario global
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"

# Reiniciar Git
git reset --hard HEAD
```

---

## 🎉 ¡Listo!

Tu proyecto está en GitHub y listo para:
- ✅ Compartir con el equipo
- ✅ Deploy automático
- ✅ Control de versiones
- ✅ Colaboración

---

**Versión:** 1.0
**Última actualización:** Diciembre 2024
