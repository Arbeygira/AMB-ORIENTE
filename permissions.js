/**
 * Sistema de Permisos y Roles
 * Define los permisos para cada rol en la aplicación
 */

const ROLES = {
    ADMIN: 'Administrador',
    MEDICO: 'Medico',
    PARAMEDICO: 'Paramedico',
    CONDUCTOR: 'Conductor'
};

const PERMISSIONS = {
    // Gestión de usuarios
    CREATE_USER: 'create_user',
    DELETE_USER: 'delete_user',
    EDIT_USER: 'edit_user',
    CHANGE_ROLE: 'change_role',
    VIEW_USERS: 'view_users',

    // Historias clínicas
    CREATE_HISTORY: 'create_history',
    VIEW_HISTORY: 'view_history',
    EDIT_HISTORY: 'edit_history',
    DELETE_HISTORY: 'delete_history',
    VIEW_ALL_HISTORY: 'view_all_history',

    // Reportes
    VIEW_REPORTS: 'view_reports',
    EXPORT_REPORTS: 'export_reports',
    VIEW_STATISTICS: 'view_statistics',

    // Dashboard
    ACCESS_DASHBOARD: 'access_dashboard',
    ACCESS_ADMIN: 'access_admin',
    ACCESS_MENU: 'access_menu',

    // Formularios
    CREATE_FORM: 'create_form',
    FILL_FORM: 'fill_form',

    // Seguridad
    BACKUP_DATA: 'backup_data',
    RESTORE_DATA: 'restore_data',
    VIEW_AUDIT: 'view_audit'
};

// Matriz de permisos por rol
const ROLE_PERMISSIONS = {
    [ROLES.ADMIN]: [
        PERMISSIONS.CREATE_USER,
        PERMISSIONS.DELETE_USER,
        PERMISSIONS.EDIT_USER,
        PERMISSIONS.CHANGE_ROLE,
        PERMISSIONS.VIEW_USERS,
        PERMISSIONS.CREATE_HISTORY,
        PERMISSIONS.VIEW_HISTORY,
        PERMISSIONS.EDIT_HISTORY,
        PERMISSIONS.DELETE_HISTORY,
        PERMISSIONS.VIEW_ALL_HISTORY,
        PERMISSIONS.VIEW_REPORTS,
        PERMISSIONS.EXPORT_REPORTS,
        PERMISSIONS.VIEW_STATISTICS,
        PERMISSIONS.ACCESS_DASHBOARD,
        PERMISSIONS.ACCESS_ADMIN,
        PERMISSIONS.ACCESS_MENU,
        PERMISSIONS.CREATE_FORM,
        PERMISSIONS.FILL_FORM,
        PERMISSIONS.BACKUP_DATA,
        PERMISSIONS.RESTORE_DATA,
        PERMISSIONS.VIEW_AUDIT
    ],
    [ROLES.MEDICO]: [
        PERMISSIONS.CREATE_HISTORY,
        PERMISSIONS.VIEW_HISTORY,
        PERMISSIONS.EDIT_HISTORY,
        PERMISSIONS.VIEW_ALL_HISTORY,
        PERMISSIONS.VIEW_REPORTS,
        PERMISSIONS.EXPORT_REPORTS,
        PERMISSIONS.VIEW_STATISTICS,
        PERMISSIONS.ACCESS_DASHBOARD,
        PERMISSIONS.ACCESS_MENU,
        PERMISSIONS.CREATE_FORM,
        PERMISSIONS.FILL_FORM,
        PERMISSIONS.VIEW_USERS  // Solo ver lista
    ],
    [ROLES.PARAMEDICO]: [
        PERMISSIONS.CREATE_HISTORY,
        PERMISSIONS.VIEW_HISTORY,
        PERMISSIONS.EDIT_HISTORY,
        PERMISSIONS.ACCESS_MENU,
        PERMISSIONS.CREATE_FORM,
        PERMISSIONS.FILL_FORM
    ],
    [ROLES.CONDUCTOR]: [
        PERMISSIONS.VIEW_HISTORY,
        PERMISSIONS.ACCESS_MENU,
        PERMISSIONS.FILL_FORM
    ]
};

// Funciones de utilidad
class PermissionManager {
    /**
     * Obtiene el usuario actual del localStorage
     */
    static getCurrentUser() {
        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) return null;
        return JSON.parse(currentUser);
    }

    /**
     * Verifica si el usuario tiene un permiso específico
     */
    static hasPermission(permission) {
        const user = this.getCurrentUser();
        if (!user || !user.role) return false;

        const rolePermissions = ROLE_PERMISSIONS[user.role] || [];
        return rolePermissions.includes(permission);
    }

    /**
     * Verifica si el usuario tiene alguno de los permisos especificados
     */
    static hasAnyPermission(permissions) {
        return permissions.some(permission => this.hasPermission(permission));
    }

    /**
     * Verifica si el usuario tiene todos los permisos especificados
     */
    static hasAllPermissions(permissions) {
        return permissions.every(permission => this.hasPermission(permission));
    }

    /**
     * Verifica si el usuario es un rol específico
     */
    static hasRole(role) {
        const user = this.getCurrentUser();
        return user && user.role === role;
    }

    /**
     * Verifica si el usuario tiene uno de varios roles
     */
    static hasAnyRole(roles) {
        const user = this.getCurrentUser();
        return user && roles.includes(user.role);
    }

    /**
     * Verifica si es administrador
     */
    static isAdmin() {
        return this.hasRole(ROLES.ADMIN);
    }

    /**
     * Verifica si puede editar un registro (propio o como admin)
     */
    static canEditHistory(historyUserId) {
        const user = this.getCurrentUser();
        if (!user) return false;
        
        // Admin puede editar todo
        if (this.isAdmin()) return true;
        
        // Médico puede editar todo
        if (this.hasRole(ROLES.MEDICO)) return true;
        
        // Paramédico solo puede editar sus propios registros
        if (this.hasRole(ROLES.PARAMEDICO)) {
            return user.id === historyUserId || user.username === historyUserId;
        }
        
        return false;
    }

    /**
     * Obtiene el nivel de acceso a historias
     * 'all' = ver todas, 'own' = solo propias, 'limited' = información básica, 'none' = sin acceso
     */
    static getHistoryAccessLevel() {
        const user = this.getCurrentUser();
        if (!user) return 'none';

        switch (user.role) {
            case ROLES.ADMIN:
            case ROLES.MEDICO:
                return 'all';
            case ROLES.PARAMEDICO:
                return 'own';
            case ROLES.CONDUCTOR:
                return 'limited';
            default:
                return 'none';
        }
    }

    /**
     * Verifica si puede acceder a una página
     */
    static canAccessPage(requiredRole) {
        if (!requiredRole) return true; // Sin restricción

        return this.hasRole(requiredRole);
    }

    /**
     * Verifica permisos y muestra alerta si no tiene acceso
     */
    static checkPermissionOrAlert(permission, message = null) {
        if (!this.hasPermission(permission)) {
            const msg = message || `No tiene permiso para realizar esta acción. Rol requerido: ${this.getRoleDisplayName(this.getCurrentUser()?.role)}`;
            alert('⛔ ' + msg);
            return false;
        }
        return true;
    }

    /**
     * Obtiene el nombre visible del rol
     */
    static getRoleDisplayName(role) {
        const names = {
            [ROLES.ADMIN]: 'Administrador',
            [ROLES.MEDICO]: 'Médico',
            [ROLES.PARAMEDICO]: 'Paramédico',
            [ROLES.CONDUCTOR]: 'Conductor'
        };
        return names[role] || role;
    }

    /**
     * Obtiene el emoji del rol
     */
    static getRoleEmoji(role) {
        const emojis = {
            [ROLES.ADMIN]: '👨‍💼',
            [ROLES.MEDICO]: '👨‍⚕️',
            [ROLES.PARAMEDICO]: '🏥',
            [ROLES.CONDUCTOR]: '🚑'
        };
        return emojis[role] || '👤';
    }

    /**
     * Verifica permisos y oculta/muestra elementos HTML
     */
    static updateUIByPermissions() {
        // Ocultar elementos que requieren permisos específicos
        document.querySelectorAll('[data-permission]').forEach(element => {
            const permission = element.getAttribute('data-permission');
            const hasAccess = this.hasPermission(permission);
            element.style.display = hasAccess ? '' : 'none';
        });

        // Ocultar elementos que requieren roles específicos
        document.querySelectorAll('[data-role-only]').forEach(element => {
            const role = element.getAttribute('data-role-only');
            const hasRole = this.hasRole(role);
            element.style.display = hasRole ? '' : 'none';
        });

        // Deshabilitar botones sin permiso
        document.querySelectorAll('[data-permission-disable]').forEach(element => {
            const permission = element.getAttribute('data-permission-disable');
            const hasAccess = this.hasPermission(permission);
            element.disabled = !hasAccess;
            element.style.opacity = hasAccess ? '1' : '0.5';
            element.title = !hasAccess ? 'Permiso denegado' : '';
        });
    }

    /**
     * Verifica permisos al cargar la página
     */
    static checkPageAccess(requiredRole) {
        const user = this.getCurrentUser();
        
        if (!user) {
            // Redirigir a login
            window.location.href = 'app.html';
            return false;
        }

        if (requiredRole && !this.hasRole(requiredRole)) {
            alert(`⛔ Acceso denegado. Esta página requiere rol de ${this.getRoleDisplayName(requiredRole)}`);
            window.location.href = 'menu.html';
            return false;
        }

        return true;
    }
}

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PermissionManager, PERMISSIONS, ROLES };
}
