# Quick Start - Guía Rápida

## 🚀 Iniciar en 30 segundos

### Opción 1: Abrir directamente (Más fácil)
1. Haga **doble clic** en `index.html`
2. ¡Listo! La aplicación se abre en su navegador

### Opción 2: Con servidor local

**Windows:**
1. Abra PowerShell en esta carpeta
2. Ejecute: `python -m http.server 8000`
3. Abra navegador en: `http://localhost:8000`

**Mac/Linux:**
1. Abra terminal en esta carpeta
2. Ejecute: `python3 -m http.server 8000`
3. Abra navegador en: `http://localhost:8000`

## 🔐 Login

**Usuario de prueba:**
- Usuario: cualquier texto (mín. 3 caracteres)
- Contraseña: cualquier texto (mín. 3 caracteres)

Ejemplos:
- usuario: `medico1`, contraseña: `123`
- usuario: `juan`, contraseña: `pass`

## 📝 Completar Formato

1. Ingrese datos del paciente
2. Registre signos vitales
3. Describa procedimientos
4. Presione "Guardar Formato" (o Ctrl+S)

## 💾 Datos Guardados

Los formatos se guardan automáticamente en su navegador.

Ver formatos guardados:
1. Presione `F12` en la página del formato
2. Vaya a pestaña "Console"
3. Escriba: `JSON.parse(localStorage.getItem('savedForms'))`
4. Presione Enter

## 🖨️ Imprimir

- Presione el botón "Imprimir" en la esquina inferior
- O use Ctrl+P en el teclado

## 🌐 Desplegar a GitHub

### Paso 1: Crear repositorio
```bash
git init
git add .
git commit -m "Initial commit: Ambulancias Oriente Sistema"
```

### Paso 2: Push a GitHub
```bash
git remote add origin https://github.com/tu-usuario/ambulancias-oriente.git
git push -u origin main
```

### Paso 3: Habilitar GitHub Pages
1. Ir a Settings del repositorio
2. Ir a "Pages"
3. Seleccionar "main" branch
4. Guardar

¡Tu sitio estará en: `https://tu-usuario.github.io/ambulancias-oriente`

## 📋 Archivos incluidos

```
📦 ambulancias-oriente/
├── 📄 index.html          ← Página de login (ABRIR AQUÍ)
├── 📄 form.html           ← Formato de atención
├── 🎨 style.css           ← Estilos
├── 📜 app.js              ← Lógica JavaScript
├── 📂 iconos/
│   ├── logo.jpeg
│   └── icono.jpeg
├── 📖 README.md           ← Documentación completa
├── 📖 BACKEND_SETUP.md    ← Configurar MongoDB (opcional)
├── ⚙️ .gitignore
└── 🚀 QUICKSTART.md       ← Este archivo
```

## ⚙️ Personalización

### Cambiar logo
Reemplace `iconos/logo.jpeg` con su imagen

### Cambiar colores
Edite el archivo `style.css`:
```css
:root {
    --primary-color: #003366;      /* Azul oscuro */
    --secondary-color: #0066cc;    /* Azul claro */
}
```

## 🐛 Problemas comunes

### No se abre la página
- Intente con Firefox, Chrome o Edge
- Asegúrese que tiene JavaScript habilitado

### No guarda datos
- Limpie caché del navegador (Ctrl+Shift+Delete)
- Intente en modo incógnito
- Verifique que localStorage esté habilitado

### Problemas de impresión
- Use Ctrl+P para abrir el diálogo de impresión
- Asegúrese que los márgenes sean pequeños

## 📞 Contacto

**Ambulancias Oriente SAS**
- Teléfono: 310 354 2568
- NIT: 900.226.225

## 📚 Más información

Vea `README.md` para documentación completa y `BACKEND_SETUP.md` para configurar base de datos.

---

¡Listo para usar! 🎉
