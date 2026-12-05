# 📖 Guía de Inicio Rápido - Gestión de Usuarios

## 🚀 Opción 1: Usar Demo (Más fácil - Recomendado)

### Paso 1: Cargar Demo
1. Abra `demo.html` en su navegador
2. Haga clic en "✓ Iniciar Demo"
3. Se cargarán 4 usuarios de prueba automáticamente

### Usuarios de Demo
```
Admin:        usuario: admin          contraseña: admin123
Médico:       usuario: medico1        contraseña: medico123
Paramédico:   usuario: paramedico1    contraseña: paramedico123
Conductor:    usuario: conductor1     contraseña: conductor123
```

### Paso 2: Usar el Sistema
1. Ir a `index.html` (login)
2. Use cualquier usuario de arriba
3. ¡Listo! Ya tiene acceso al sistema

---

## 🛠️ Opción 2: Crear Usuarios Manuales

### Paso 1: Acceder a Administración
1. Abra `admin.html`
2. Se validará automáticamente el primer acceso
3. Puede crear el primer usuario administrador

### Paso 2: Crear Usuario Admin
1. Vaya a "➕ Crear Usuario"
2. Complete los datos:
   ```
   Nombre Usuario: admin
   Nombre Completo: Tu Nombre
   Contraseña: Segura123
   Rol: Administrador
   ```
3. Haga clic en "Crear Usuario"

### Paso 3: Crear Más Usuarios
1. Desde `admin.html` (con usuario admin)
2. Vaya a "➕ Crear Usuario"
3. Complete datos para cada usuario
4. Haga clic en "Crear Usuario"

---

## 👥 Panel de Administración

### Acceder
- Archivo: `admin.html`
- Requiere: Usuario con rol "Administrador"

### Funciones Disponibles

**Pestaña 👥 Usuarios:**
- Ver lista de usuarios registrados
- Resetear contraseña
- Eliminar usuarios
- Ver estadísticas

**Pestaña ➕ Crear Usuario:**
- Crear nuevos usuarios
- Asignar roles
- Agregar información de contacto

**Pestaña 🔒 Seguridad:**
- Exportar usuarios (JSON)
- Importar usuarios
- Realizar respaldos
- Reiniciar sistema

---

## 🔐 Funciones de Seguridad

### Resetear Contraseña
1. En Panel Admin → "👥 Usuarios"
2. Busque el usuario
3. Haga clic "🔑 Resetear"
4. Ingrese nueva contraseña

### Exportar Usuarios
1. Panel Admin → "🔒 Seguridad"
2. Haga clic "📥 Exportar Usuarios"
3. Se descargará archivo JSON

### Importar Usuarios
1. Panel Admin → "🔒 Seguridad"
2. Haga clic "📤 Importar Usuarios"
3. Seleccione archivo JSON guardado

---

## 📋 Flujo de Acceso

```
1. DEMO.HTML
   ↓
   "Iniciar Demo" → Carga 4 usuarios
   ↓
2. INDEX.HTML (Login)
   ↓
   Ingresa usuario + contraseña
   ↓
3. FORM.HTML (Formulario)
   ↓
   Completa formato de atención
   ↓
   Guarda datos
   
O si es Administrador:
   ↓
   ADMIN.HTML
   ↓
   Gestiona usuarios
```

---

## 🆘 Problemas Comunes

### No puedo crear usuarios en admin.html
**Solución:** 
- Asegúrese que está logueado como administrador
- Limpie cookies: Ctrl+Shift+Delete
- Intente en navegador incógnito

### Olvidé contraseña de admin
**Solución:**
- Limpie localStorage: Abra F12 → Console
  ```javascript
  localStorage.clear()
  ```
- Recargue página
- Acceda nuevamente a `admin.html`
- Cree nuevo administrador

### No puedo hacer login
**Solución:**
- Asegúrese que el usuario existe
- Verifique mayúsculas/minúsculas (es case-sensitive)
- Resetee contraseña desde admin
- Limpie caché (Ctrl+Shift+Delete)

---

## 📱 Acceso según Rol

| Rol | Puede hacer |
|-----|-------------|
| **Admin** | ✓ Admin.html, ✓ Crear usuarios, ✓ Form.html |
| **Médico** | ✓ Form.html |
| **Paramedico** | ✓ Form.html |
| **Conductor** | ✓ Form.html |

---

## 💡 Tips

1. **Use contraseñas fuertes:** Mínimo 6 caracteres con números
2. **Respalde regularmente:** "💾 Realizar Respaldo" en admin.html
3. **Exporte usuarios:** Guarde en lugar seguro
4. **Un admin mínimo:** Siempre tenga al menos un administrador

---

## 📞 Próximos Pasos

1. Iniciar demo o crear usuarios manuales
2. Hacer login con un usuario
3. Completar formato de atención
4. Guardar datos
5. Administrar más usuarios según sea necesario

**¿Necesita más ayuda?** Ver archivos:
- `README.md` - Documentación completa
- `USUARIOS_GUIA.md` - Guía detallada de usuarios
- `BACKEND_SETUP.md` - Configurar MongoDB backend

---

**¡Listo para comenzar!** 🚀
