# Gestión de Usuarios - Ambulancias Oriente SAS

Guía completa para registrar y administrar usuarios en el sistema.

## 🚀 Inicialización Rápida

### Paso 1: Acceder a Administración

1. Abra `setup.html` en su navegador
   - O vaya directamente a `admin.html`
2. Se le pedirá crear el primer administrador

### Paso 2: Crear Administrador Principal

1. En `admin.html`, vaya a la pestaña "➕ Crear Usuario"
2. Complete los campos:
   - **Nombre de Usuario:** `admin` (o su preferencia)
   - **Nombre Completo:** `Administrador Sistema`
   - **Contraseña:** Ingrese una contraseña segura (mínimo 6 caracteres)
   - **Confirmar Contraseña:** Repita la contraseña
   - **Rol:** Seleccione "Administrador"
   - **Email:** (opcional)
   - **Teléfono:** (opcional)

3. Haga clic en "Crear Usuario"

## 📋 Tipos de Usuarios y Roles

| Rol | Descripción | Acceso |
|-----|-------------|--------|
| **Administrador** | Gestiona usuarios y sistema | Panel Admin |
| **Médico** | Realiza atenciones médicas | Formato de Atención |
| **Paramedico** | Asistencia médica de emergencia | Formato de Atención |
| **Conductor** | Conducción de ambulancia | Formato de Atención |

## 👥 Crear Nuevos Usuarios

### Desde Panel de Administración

1. Acceda a `admin.html` con usuario administrador
2. Vaya a pestaña "➕ Crear Usuario"
3. Complete los datos:
   ```
   Nombre de Usuario: juan.perez
   Nombre Completo: Juan Pérez García
   Contraseña: Segura123
   Confirmar: Segura123
   Rol: Paramedico
   Email: juan@ambulancias.com
   Teléfono: 310 354 2568
   ```
4. Haga clic en "Crear Usuario"

### Validaciones

✓ Nombre de usuario debe ser único
✓ Contraseña mínimo 6 caracteres
✓ Las contraseñas deben coincidir
✓ Rol es obligatorio

## 🔑 Gestionar Contraseñas

### Resetear Contraseña de Usuario

1. En la pestaña "👥 Usuarios", locate el usuario
2. Haga clic en "🔑 Resetear"
3. Ingrese nueva contraseña (mínimo 6 caracteres)
4. Se mostrará la nueva contraseña

### Cambiar Contraseña Personal

(Funcionalidad a agregar en futuro)

Actualmente, solo el administrador puede resetear contraseñas.

## 🗑️ Eliminar Usuarios

1. En la pestaña "👥 Usuarios"
2. Haga clic en "🗑️ Eliminar" del usuario
3. Confirme la eliminación

⚠️ Esta acción es irreversible.

## 📊 Panel de Estadísticas

La pestaña "👥 Usuarios" muestra:

- **Total de Usuarios:** Cantidad total registrada
- **Administradores:** Número de usuarios con rol Admin
- **Personal Médico:** Número de Médicos en el sistema

## 💾 Respaldos y Exportación

### Exportar Usuarios

1. Vaya a "🔒 Seguridad"
2. Haga clic en "📥 Exportar Usuarios (JSON)"
3. Se descargará archivo `usuarios_ambulancias_FECHA.json`

Este archivo contiene:
- Todos los usuarios registrados
- Contraseñas (codificadas en Base64)
- Información de creación y último acceso

### Importar Usuarios

1. Vaya a "🔒 Seguridad"
2. Haga clic en "📤 Importar Usuarios"
3. Seleccione archivo JSON previamente exportado
4. Se importarán todos los usuarios

### Crear Respaldo Completo

1. Vaya a "🔒 Seguridad"
2. Haga clic en "💾 Realizar Respaldo"
3. Se descargará archivo con timestamp
4. Incluye información del sistema

## 🔐 Seguridad Importante

### ⚠️ Notas de Seguridad

1. **LocalStorage NO es seguro para datos sensibles**
   - Solo use para desarrollo/demostración
   - En producción: implementar servidor seguro

2. **Contraseñas están en Base64 (NO cifradas)**
   - Base64 es solo codificación, no encriptación
   - Para producción: usar bcrypt o similares

3. **NUNCA** compartir:
   - Archivo de usuarios exportado
   - Contraseñas de administrador
   - Archivo de respaldo

4. **Cambiar credenciales regularmente**
   - Resetear contraseñas cada 90 días
   - Usar contraseñas complejas

### Recomendaciones de Contraseña

```
✓ Buena:   Amb0r1ente2024#
✓ Buena:   SistemaMedico.123
✗ Mala:    123456
✗ Mala:    admin
✗ Mala:    password
```

## 🆘 Troubleshooting

### "Acceso denegado" en admin.html

**Problema:** No puede acceder al panel de administración

**Soluciones:**
1. Verifique estar logueado como administrador
2. Limpie cookies y caché (Ctrl+Shift+Delete)
3. Intente en navegador diferente

### Usuario no puede hacer login

**Problema:** Credenciales correctas pero no entra

**Soluciones:**
1. Resetee la contraseña desde admin
2. Verifique que el usuario esté activo
3. Limpie caché del navegador

### No puede crear usuario duplicado

**Problema:** Mensaje "Este nombre de usuario ya existe"

**Soluciones:**
1. Use nombre de usuario diferente
2. O elimine usuario anterior
3. Nombre de usuario es case-sensitive: `juan` ≠ `Juan`

### Perdió acceso de administrador

**Problema:** No tiene usuario admin

**Soluciones:**
1. Limpie localStorage: `localStorage.clear()`
2. Recargue página
3. Acceda a `setup.html`
4. Cree nuevo administrador

## 📱 Acceso a Funciones

### Acceso según Rol

**Administrador:**
- ✓ Acceder a `admin.html`
- ✓ Crear/eliminar usuarios
- ✓ Resetear contraseñas
- ✓ Ver estadísticas
- ✓ Exportar/importar
- ✓ Acceder a formato de atención

**Médico/Paramedico/Conductor:**
- ✓ Acceder a formato de atención
- ✓ Guardar formatos
- ✗ No pueden acceder a admin.html

## 🔄 Flujo de Acceso

```
1. Usuario accede a index.html
                    ↓
2. Ingresa credenciales (usuario + contraseña)
                    ↓
3. Sistema valida contra lista de usuarios
                    ↓
4. Si es correcto → accede a form.html
5. Si es admin → puede acceder a admin.html
6. Si es error → muestra mensaje de error
```

## 📊 Ver Información de Usuarios

### En Consola del Navegador (F12)

```javascript
// Ver todos los usuarios
JSON.parse(localStorage.getItem('users'))

// Ver usuario actual logueado
JSON.parse(localStorage.getItem('user'))

// Ver cantidad de usuarios
JSON.parse(localStorage.getItem('users')).length

// Buscar usuario específico
JSON.parse(localStorage.getItem('users')).filter(u => u.username === 'admin')
```

## 🌐 Desplegar a Producción

### Antes de publicar:

1. ✓ Cambiar contraseña de admin por defecto
2. ✓ Eliminar usuarios de prueba
3. ✓ Crear respaldo de usuarios
4. ✓ Verificar que solo admin tenga acceso
5. ✓ Revisar seguridad (usar HTTPS)
6. ✓ Configurar backend MongoDB (opcional)

### Pasos de despliegue:

1. Crear respaldo: "💾 Realizar Respaldo"
2. Exportar usuarios: "📥 Exportar Usuarios"
3. Push a GitHub
4. Habilitar GitHub Pages
5. Acceder a: `https://tu-usuario.github.io/ambulancias-oriente`

## 🚀 Backend Recomendado

Para mayor seguridad, configure backend con:

```bash
npm install express cors mongodb bcrypt dotenv
```

Ver: `BACKEND_SETUP.md`

Ventajas:
- Encriptación real de contraseñas (bcrypt)
- Almacenamiento en MongoDB
- Autenticación con JWT
- Control de acceso más seguro

## 📞 Soporte

Para problemas:
1. Consulte esta guía
2. Revise consola del navegador (F12)
3. Limpie caché y cookies
4. Contacte a: 310 354 2568

## ✅ Checklist de Configuración Inicial

- [ ] Crear usuario administrador
- [ ] Crear usuarios para médicos
- [ ] Crear usuarios para paramedicos
- [ ] Crear usuarios para conductores
- [ ] Realizar respaldo de usuarios
- [ ] Probar login con cada usuario
- [ ] Verificar acceso a panel de admin
- [ ] Verificar acceso a formulario

---

**Versión:** 1.0.0  
**Última actualización:** 2024
**Ambulancias Oriente SAS**
