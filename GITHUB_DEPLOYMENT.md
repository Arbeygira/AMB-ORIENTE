# GitHub Deployment Configuration

Este archivo contiene instrucciones detalladas para desplegar la aplicación en GitHub.

## ✅ Preparación (Haga esto una sola vez)

### 1. Instalar Git

**Windows:**
- Descargar desde: https://git-scm.com/download/win
- Ejecutar instalador con opciones por defecto

**Mac:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt install git
```

### 2. Configurar Git (Inicial)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"
```

## 🚀 Desplegar a GitHub

### Opción A: Crear nuevo repositorio en GitHub (Recomendado)

#### Paso 1: Crear repositorio
1. Ir a https://github.com/new
2. Nombre del repositorio: `ambulancias-oriente` (o tu preferencia)
3. Descripción: "Sistema de gestión de formatos de atención prehospitalaria"
4. Seleccionar "Public" (opcional, según necesidad)
5. No seleccionar "Add .gitignore" (ya lo tenemos)
6. Crear repositorio

#### Paso 2: Inicializar repositorio local

Abra PowerShell/Terminal en la carpeta del proyecto:

```bash
cd "C:\Users\arbey\Desktop\AMBULACIAS ORIENTE SAS"
git init
git add .
git commit -m "Initial commit: Ambulancias Oriente SAS - Sistema de Atención Prehospitalaria"
```

#### Paso 3: Conectar con GitHub

```bash
git remote add origin https://github.com/tu-usuario/ambulancias-oriente.git
git branch -M main
git push -u origin main
```

### Opción B: Desde GitHub Desktop (Interface Gráfica)

1. Descargar GitHub Desktop: https://desktop.github.com/
2. Instalar y abrir
3. File → Clone repository
4. URL: `https://github.com/tu-usuario/ambulancias-oriente.git`
5. Seleccionar carpeta local
6. Publish repository

## 📋 Habilitar GitHub Pages

Para que la aplicación esté disponible en web:

1. Ir a tu repositorio: https://github.com/tu-usuario/ambulancias-oriente
2. Click en "Settings" (⚙️)
3. En el menú izquierdo, ir a "Pages"
4. En "Branch", seleccionar "main"
5. Click en "Save"
6. Esperar 1-2 minutos

**Tu sitio estará disponible en:**
```
https://tu-usuario.github.io/ambulancias-oriente
```

## 🔄 Actualizar código después de cambios

Cuando hagas modificaciones en los archivos:

```bash
# 1. Ver cambios
git status

# 2. Agregar cambios
git add .

# 3. Crear commit
git commit -m "Descripción de los cambios"

# 4. Subir a GitHub
git push
```

## 📝 Cambios futuros recomendados

Después de desplegar, considera:

1. **Crear archivo `CHANGELOG.md`**:
   ```
   # Changelog
   
   ## [1.0.0] - 2024-01-XX
   - Initial release
   - Login system
   - Medical form
   - Local storage
   ```

2. **Crear archivo `CONTRIBUTING.md`**:
   - Instrucciones para contribuidores

3. **Crear carpeta `.github/workflows/`**:
   - CI/CD automático

## 🔐 Proteger el repositorio

### Agregar .env.example (SIN credenciales reales)

Cree `env.example` (sin credenciales):

```
MONGODB_URI=mongodb+srv://your_username:your_password@amb-oriente.ab5xbpq.mongodb.net/ambulancias_oriente
API_BASE=http://localhost:3000
PORT=3000
```

## 🚨 Seguridad: NO incluir credenciales

**NUNCA** incluya en GitHub:
- ❌ Contraseñas
- ❌ Claves API
- ❌ Tokens
- ❌ Información sensible

**Verificar antes de hacer push:**
```bash
# Buscar credenciales
grep -r "password" .
grep -r "mongodb+srv" .
grep -r "api_key" .
```

## 💡 Consejos

1. **Escriba mensajes de commit claros**:
   - Malo: "cambios"
   - Bueno: "Add oxygen saturation field to vital signs"

2. **Haga commits frecuentes**:
   - Cada feature o bugfix = un commit

3. **Revise cambios antes de hacer push**:
   ```bash
   git diff
   ```

4. **Sincronice regularmente**:
   ```bash
   git pull
   ```

## 🐛 Problemas comunes

### "fatal: not a git repository"
```bash
git init
```

### "authentication failed"
- Verificar que URL es correcta
- En Windows, puede necesitar generar token: https://github.com/settings/tokens

### "rejected: main -> main (fetch first)"
```bash
git pull origin main
git push origin main
```

### Ver historial de commits
```bash
git log --oneline
```

### Deshacer último commit (SIN subir)
```bash
git reset HEAD~1
```

## 📚 Recursos útiles

- [GitHub Getting Started](https://docs.github.com/en/get-started)
- [Git Cheat Sheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

## ✅ Checklist previo a publicar

- [ ] Verificar que `index.html` abre correctamente
- [ ] Revisar que todos los archivos están incluidos
- [ ] Verificar que NO hay credenciales reales en el código
- [ ] Comprobar `.gitignore` está bien configurado
- [ ] Revisar que links en README son correctos
- [ ] Probar formulario en navegador
- [ ] Verificar que estilos CSS cargan correctamente
- [ ] Confirmar que logos/iconos se muestran

## 🎉 ¡Listo!

Una vez publicado en GitHub Pages:

1. Tu aplicación está en web y accesible desde cualquier lugar
2. Otros usuarios pueden clonar y usar el código
3. Puedes seguir haciendo cambios y actualizando

```bash
# Descargar última versión
git pull
```

---

**Notas:**
- GitHub Pages es GRATIS
- Cambios se publican automáticamente en 1-2 minutos
- El sitio es público (a menos que uses GitHub Pro con repositorio privado)
- Para análisis y estadísticas, usa: https://github.com/tu-usuario/ambulancias-oriente/graphs/traffic
