// ========== CONFIGURACIÓN SUPABASE ==========
const SUPABASE_URL = 'https://jkkapsbuxxabqphptsce.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impra2Fwc2J1eHhhYnFwaHB0c2NlIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTQ3NzM2NjksImV4cCI6MjAwNzM3MzY2OX0.4A8VHd-QRvDvNQSGLhXS9MKJo_QO-wWWnLXeNlqvRR0';

// Cliente Supabase
class SupabaseClient {
    constructor(url, anonKey) {
        this.url = url;
        this.anonKey = anonKey;
        this.headers = {
            'Content-Type': 'application/json',
            'apikey': anonKey,
            'Authorization': `Bearer ${anonKey}`
        };
    }

    async query(table, method = 'GET', body = null, filters = {}) {
        let url = `${this.url}/rest/v1/${table}`;
        
        // Add filters
        const filterKeys = Object.keys(filters);
        if (filterKeys.length > 0 && method === 'GET') {
            const params = filterKeys.map(key => {
                const value = filters[key];
                return `${key}=eq.${encodeURIComponent(value)}`;
            }).join('&');
            url += '?' + params;
        }

        const options = {
            method,
            headers: this.headers
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `Error: ${response.status}`);
        }

        return data;
    }

    async select(table, filters = {}) {
        return this.query(table, 'GET', null, filters);
    }

    async insert(table, body) {
        return this.query(table, 'POST', body);
    }

    async update(table, body, filters = {}) {
        let url = `${this.url}/rest/v1/${table}`;
        
        const filterKeys = Object.keys(filters);
        if (filterKeys.length > 0) {
            const params = filterKeys.map(key => `${key}=eq.${encodeURIComponent(filters[key])}`).join('&');
            url += '?' + params;
        }

        const response = await fetch(url, {
            method: 'PATCH',
            headers: this.headers,
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || `Error: ${response.status}`);
        }

        return await response.json();
    }
}

const supabase = new SupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('token');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (!token && (currentPage === 'form.html' || currentPage === 'admin.html' || currentPage === 'dashboard.html' || currentPage === 'reporte.html')) {
        window.location.href = 'index_login.html';
    }
    
    if (token && currentPage === 'index_login.html') {
        window.location.href = 'menu.html';
    }
}

// LOGIN PAGE
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    const medicalForm = document.getElementById('medicalForm');
    if (medicalForm) {
        setupFormHandlers();
    }
});

async function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    
    errorDiv.style.display = 'none';
    errorDiv.textContent = '';
    
    try {
        if (!username || !password) {
            throw new Error('Por favor ingrese usuario y contraseña');
        }

        console.log('🔍 Buscando usuario:', username);
        
        // Query Supabase directly
        const users = await supabase.select('usuarios', { username });
        
        if (!users || users.length === 0) {
            console.log('❌ Usuario no encontrado');
            throw new Error('Usuario o contraseña incorrectos');
        }
        
        const user = users[0];
        console.log('✓ Usuario encontrado');
        
        // Verificar contraseña (simple comparison - en producción usar bcrypt)
        if (user.password !== password) {
            console.log('❌ Contraseña incorrecta');
            throw new Error('Usuario o contraseña incorrectos');
        }
        
        console.log('✓ Contraseña válida');
        
        // Create session
        const session = {
            id: user.id,
            username: user.username,
            fullName: user.full_name || user.fullName || username,
            role: user.role || 'Usuario',
            timestamp: new Date().toISOString(),
            email: user.email || ''
        };
        
        // Store token
        const token = btoa(JSON.stringify(session) + ':' + Date.now());
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(session));
        localStorage.setItem('currentUser', JSON.stringify(session));
        
        console.log('✓ Login exitoso - Rol:', session.role);
        
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 500);
        
    } catch (error) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = error.message;
        console.error('❌ Login error:', error);
    }
}

function logout() {
    if (confirm('¿Está seguro de que desea cerrar sesión?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    }
}

function setupFormHandlers() {
    const medicalForm = document.getElementById('medicalForm');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    // Set medical professional name from logged-in user
    const medicalProfessionalName = document.getElementById('medicalProfessionalName');
    if (medicalProfessionalName && user.username) {
        medicalProfessionalName.textContent = `Nombre: ${user.username}`;
    }
    
    // Auto-fill current date and time
    const dateOfService = document.getElementById('dateOfService');
    const timeOfService = document.getElementById('timeOfService');
    if (dateOfService) {
        dateOfService.valueAsDate = new Date();
    }
    if (timeOfService) {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        timeOfService.value = `${hours}:${minutes}`;
    }
    
    // Handle form submission
    medicalForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        await saveFormData();
    });
    
    // Calculate age from date of birth
    document.getElementById('dateOfBirth').addEventListener('change', function() {
        calculateAge(this.value);
    });
    
    // Load saved form data if exists
    loadFormData();
}

function calculateAge(birthDate) {
    if (!birthDate) return;
    
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    document.getElementById('age').value = age;
}

async function saveFormData() {
    const successDiv = document.getElementById('successMessage');
    const errorDiv = document.getElementById('errorMessage');
    const medicalForm = document.getElementById('medicalForm');
    
    successDiv.style.display = 'none';
    errorDiv.style.display = 'none';
    
    try {
        // Collect form data
        const formData = new FormData(medicalForm);
        const data = Object.fromEntries(formData);
        
        // Add metadata
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        data.user_id = user.id;
        data.username = user.username;
        data.created_at = new Date().toISOString();
        
        // Save to Supabase
        try {
            console.log('💾 Guardando en Supabase...');
            const result = await supabase.insert('atenciones', data);
            
            console.log('✓ Guardado en Supabase:', result);
            
            // Show success message
            successDiv.style.display = 'block';
            successDiv.textContent = `✓ Formato guardado correctamente el ${new Date().toLocaleString('es-CO')}`;
            successDiv.className = 'success-message';
            
            // Clear form
            setTimeout(() => {
                medicalForm.reset();
                setupFormHandlers();
                successDiv.style.display = 'none';
            }, 2000);
            
        } catch (supabaseError) {
            console.error('❌ Error Supabase:', supabaseError);
            
            // Fallback: Save locally
            const savedForms = JSON.parse(localStorage.getItem('savedForms') || '[]');
            savedForms.push(data);
            localStorage.setItem('savedForms', JSON.stringify(savedForms));
            
            successDiv.style.display = 'block';
            successDiv.textContent = `⚠ Formato guardado localmente. ${savedForms.length} pendiente(s) de sincronizar.`;
            successDiv.className = 'success-message-local';
        }
        
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 5000);
        
    } catch (error) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = `Error: ${error.message}`;
        errorDiv.className = 'error-message';
        console.error('Save error:', error);
    }
}

function loadFormData() {
    // Try to load last saved form data
    const savedForms = JSON.parse(localStorage.getItem('savedForms') || '[]');
    
    if (savedForms.length > 0) {
        const lastForm = savedForms[savedForms.length - 1];
        const medicalForm = document.getElementById('medicalForm');
        
        Object.keys(lastForm).forEach(key => {
            const field = medicalForm.elements[key];
            if (field) {
                field.value = lastForm[key];
            }
        });
    }
}

// Export form data as JSON
function exportFormData() {
    const savedForms = JSON.parse(localStorage.getItem('savedForms') || '[]');
    
    if (savedForms.length === 0) {
        alert('No hay formatos guardados para exportar');
        return;
    }
    
    const dataStr = JSON.stringify(savedForms, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `formatos_atencion_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

// Clear all saved forms
function clearAllData() {
    if (confirm('¿Está seguro de que desea eliminar todos los formatos guardados?')) {
        localStorage.removeItem('savedForms');
        alert('Todos los formatos han sido eliminados');
    }
}

// Get form statistics
function getFormStats() {
    const savedForms = JSON.parse(localStorage.getItem('savedForms') || '[]');
    return {
        total: savedForms.length,
        lastSaved: savedForms.length > 0 ? savedForms[savedForms.length - 1].timestamp : null
    };
}

// Keyboard shortcut: Ctrl+S to save
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const medicalForm = document.getElementById('medicalForm');
        if (medicalForm) {
            medicalForm.dispatchEvent(new Event('submit'));
        }
    }
});

// Warn user before leaving if form has unsaved changes
window.addEventListener('beforeunload', function(e) {
    const medicalForm = document.getElementById('medicalForm');
    if (medicalForm) {
        const hasChanges = Array.from(medicalForm.elements).some(el => {
            if (el.type === 'checkbox' || el.type === 'radio') {
                return el.checked !== el.defaultChecked;
            }
            return el.value !== el.defaultValue;
        });
        
        if (hasChanges) {
            e.preventDefault();
            e.returnValue = 'Tiene cambios sin guardar. ¿Desea salir?';
        }
    }
});

// Initialize on page load
window.addEventListener('load', function() {
    checkAuth();
    
    // Add version info
    console.log('Ambulancias Oriente SAS - Sistema de Atención Prehospitalaria');
    console.log('Versión 1.0.0');
    console.log('Conectado a MongoDB:', DB_URI.replace(/:.*@/, ':***@'));
});
