# Sistema de Roles y Permisos - Ambulancias Oriente

## 📋 Descripción General

El sistema implementa **RBAC (Role-Based Access Control)** para controlar el acceso de usuarios a diferentes funcionalidades basado en su rol asignado.

## 👥 Roles del Sistema

### 1. 👨‍💼 **Administrador**
- **Acceso**: Completo a todas las funcionalidades
- **Funciones principales**:
  - Crear, editar y eliminar usuarios
  - Cambiar roles de usuarios
  - Ver todas las historias clínicas
  - Generar reportes avanzados
  - Respaldar y restaurar datos
  - Ver registros de auditoría completa
  - Acceso a panel de administración

### 2. 👨‍⚕️ **Médico**
- **Acceso**: Historias clínicas y reportes médicos
- **Funciones principales**:
  - Ver todas las historias clínicas
  - Crear nuevas historias clínicas
  - Editar historias clínicas
  - Generar reportes médicos
  - Buscar pacientes
  - Acceso a dashboard

### 3. 🏥 **Paramédico**
- **Acceso**: Crear y registrar formularios
- **Funciones principales**:
  - Crear nuevas historias clínicas
  - Ver sus propias historias clínicas
  - Registrar atenciones prehospitalarias
  - Buscar información de pacientes
  - Llenar formularios de atención

### 4. 🚑 **Conductor**
- **Acceso**: Limitado a información de pacientes
- **Funciones principales**:
  - Ver información básica de pacientes
  - Registrar salidas y destinos
  - Ver información de contacto
  - Acceso limitado al menú principal

## 🔐 Matriz de Permisos

| Funcionalidad | Admin | Médico | Paramédico | Conductor |
|---|---|---|---|---|
| Crear Usuarios | ✅ | ❌ | ❌ | ❌ |
| Eliminar Usuarios | ✅ | ❌ | ❌ | ❌ |
| Cambiar Roles | ✅ | ❌ | ❌ | ❌ |
| Crear Historias | ✅ | ✅ | ✅ | ❌ |
| Ver Todas las Historias | ✅ | ✅ | ❌ | ❌ |
| Ver Propias Historias | ✅ | ✅ | ✅ | ✅ |
| Editar Historias | ✅ | ✅ | Propias | ❌ |
| Eliminar Historias | ✅ | ❌ | ❌ | ❌ |
| Ver Reportes | ✅ | ✅ | ❌ | ❌ |
| Respaldar Datos | ✅ | ❌ | ❌ | ❌ |
| Ver Auditoría | ✅ | ❌ | ❌ | ❌ |

## 📁 Archivos Principales

### `permissions.js`
Archivo de utilidades que contiene:
- Definición de roles y permisos
- Clase `PermissionManager` para validar permisos
- Funciones para verificar acceso a funcionalidades
- Métodos para actualizar la UI según permisos

```javascript
// Ejemplos de uso:

// Verificar si tiene un permiso
PermissionManager.hasPermission(PERMISSIONS.CREATE_USER)

// Verificar si tiene un rol
PermissionManager.hasRole(ROLES.ADMIN)

// Verificar acceso a página
PermissionManager.checkPageAccess(ROLES.ADMIN)

// Obtener nivel de acceso a historias
PermissionManager.getHistoryAccessLevel()

// Actualizar UI según permisos
PermissionManager.updateUIByPermissions()
```

### `admin.html`
Panel de administración con:
- Pestaña "🔐 Roles y Permisos" con matriz de permisos
- Funciones mejoradas para crear, eliminar y cambiar roles
- Validación de permisos en cada acción
- Registro de auditoría de cambios

### `menu.html`
Menú principal mejorado con:
- Validación de permisos antes de acceder
- Ocultamiento de opciones según rol
- Integración con `permissions.js`

## 🛠️ Implementación

### En HTML
```html
<!-- Elemento visible solo para usuarios con permiso específico -->
<button data-permission="create_user">Crear Usuario</button>

<!-- Elemento visible solo para un rol específico -->
<div data-role-only="Administrador">
  Panel Admin
</div>

<!-- Botón deshabilitado si no tiene permiso -->
<button data-permission-disable="delete_user">Eliminar</button>
```

### En JavaScript
```javascript
// Validar permiso antes de acción
if (!PermissionManager.hasPermission(PERMISSIONS.DELETE_USER)) {
    alert('No tiene permiso');
    return;
}

// Verificar acceso a página
if (!PermissionManager.checkPageAccess(ROLES.ADMIN)) {
    return; // Redirige automáticamente
}

// Validar si es admin
if (PermissionManager.isAdmin()) {
    // Hacer algo solo para admins
}

// Obtener rol actual
const role = PermissionManager.getCurrentUser().role;
```

## 📊 Auditoría

Todas las acciones críticas se registran en `auditLog`:
- Creación de usuarios
- Cambios de rol
- Eliminación de usuarios
- Cambios de contraseña

```javascript
// Acceder al registro de auditoría
const auditLog = JSON.parse(localStorage.getItem('auditLog') || '[]');
auditLog.forEach(log => {
    console.log(log.action, log.timestamp, log.admin);
});
```

## 🔒 Seguridad

### Implementado:
1. ✅ Validación de permisos en cliente (UI)
2. ✅ Verificación de roles en funciones críticas
3. ✅ Registro de auditoría de cambios
4. ✅ Control de acceso basado en roles (RBAC)
5. ✅ Restricción de acceso a páginas según rol

### Recomendaciones para Producción:
1. 🔴 **Implementar validación en servidor** (backend)
2. 🔴 **Usar tokens JWT** con expiración
3. 🔴 **Encriptar contraseñas** con bcrypt (no base64)
4. 🔴 **HTTPS obligatorio** para todas las conexiones
5. 🔴 **Implementar rate limiting** para login
6. 🔴 **Logs de auditoría** en base de datos segura
7. 🔴 **2FA (Two-Factor Authentication)**

## 🚀 Próximos Pasos

- [ ] Implementar validación de permisos en backend/API
- [ ] Crear página de auditoría completa
- [ ] Agregar historial de cambios de roles
- [ ] Implementar autenticación con JWT
- [ ] Agregar 2FA (Autenticación de Dos Factores)
- [ ] Crear reportes de acceso y actividades

## 📝 Notas de Desarrollo

- El archivo `permissions.js` debe incluirse en todas las páginas
- Los permisos se verifican en el navegador (usar servidor para producción)
- El `currentUser` debe guardarse en localStorage al hacer login
- Todos los permisos están centralizados en `ROLE_PERMISSIONS`

