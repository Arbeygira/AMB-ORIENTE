// API Configuration
const API_BASE = 'http://localhost:3000/api';
const USE_MONGODB = true; // Cambiar a true para usar MongoDB backend

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('token');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (!token && (currentPage === 'form.html' || currentPage === 'admin.html')) {
        window.location.href = 'index_login.html';
    }
    
    if (token && currentPage === 'index_login.html') {
        window.location.href = 'form.html';
    }
}

// LOGIN PAGE
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    
    // Handle login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Handle medical form
    const medicalForm = document.getElementById('medicalForm');
    if (medicalForm) {
        setupFormHandlers();
    }
});

async function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    
    // Reset error message
    errorDiv.style.display = 'none';
    errorDiv.textContent = '';
    
    try {
        if (!username || !password) {
            throw new Error('Por favor ingrese usuario y contraseña');
        }
        
        // Try MongoDB backend first
        try {
            const response = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Usuario o contraseña incorrectos');
            }
            
            const result = await response.json();
            
            if (!result.success || !result.token) {
                throw new Error('Respuesta inválida del servidor');
            }
            
            // Store token and user info
            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));
            localStorage.setItem('currentUser', JSON.stringify(result.user)); // Para permissions.js
            
            console.log('✓ Login exitoso con MongoDB backend');
            
            // Redirect to menu
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 500);
            
        } catch (backendError) {
            console.warn('Backend no disponible, intentando con localStorage local', backendError);
            
            // Fallback: Use localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            if (users.length === 0) {
                throw new Error('No hay conexión con el servidor. Use admin.html para crear usuarios locales.');
            }
            
            // Find user
            const user = users.find(u => u.username === username);
            
            if (!user) {
                throw new Error('Usuario o contraseña incorrectos');
            }
            
            // Verify password
            const storedPassword = atob(user.password);
            if (storedPassword !== password) {
                throw new Error('Usuario o contraseña incorrectos');
            }
            
            // Create session
            const session = {
                id: user.id,
                username: user.username,
                fullName: user.fullName,
                role: user.role,
                timestamp: new Date().toISOString(),
                isLocal: true
            };
            
            // Store token and user info
            const token = btoa(JSON.stringify(session) + ':' + Date.now());
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(session));
            localStorage.setItem('currentUser', JSON.stringify(session)); // Para permissions.js
            
            // Update last login
            user.lastLogin = new Date().toISOString();
            users[users.findIndex(u => u.id === user.id)] = user;
            localStorage.setItem('users', JSON.stringify(users));
            
            console.log('✓ Login exitoso con localStorage local');
            
            // Redirect to menu
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 500);
        }
        
    } catch (error) {
        errorDiv.style.display = 'block';
        errorDiv.textContent = error.message;
        console.error('Login error:', error);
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
        data.userId = user.id;
        data.username = user.username;
        data.timestamp = new Date().toISOString();
        
        // Save to localStorage as backup first
        const savedForms = JSON.parse(localStorage.getItem('savedForms') || '[]');
        savedForms.push(data);
        localStorage.setItem('savedForms', JSON.stringify(savedForms));
        
        // Try to send to MongoDB backend
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE}/formatos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                const error = await response.json();
                console.warn('API error:', error);
                throw new Error(error.message || 'Error al guardar en servidor');
            }
            
            const result = await response.json();
            console.log('✓ Formato guardado en MongoDB:', result);
            
            // Show success message - with MongoDB confirmation
            successDiv.style.display = 'block';
            successDiv.textContent = `✓ Formato guardado en servidor MongoDB el ${new Date().toLocaleString('es-CO')}`;
            successDiv.className = 'success-message';
            
        } catch (apiError) {
            // Fallback: Use localStorage only
            console.warn('⚠ Backend no disponible, formato guardado localmente:', apiError.message);
            
            // Show success message - local only
            successDiv.style.display = 'block';
            successDiv.textContent = `✓ Formato guardado localmente el ${new Date().toLocaleString('es-CO')}. Total: ${savedForms.length} formato(s).`;
            successDiv.className = 'success-message-local';
        }
        
        // Scroll to success message
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Clear message after 5 seconds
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
