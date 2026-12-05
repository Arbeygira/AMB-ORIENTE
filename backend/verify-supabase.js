#!/usr/bin/env node

/*
╔════════════════════════════════════════════════════════════════════════════╗
║                                                                            ║
║   🚀 VERIFICADOR DE CONEXIÓN - AMBULANCIAS ORIENTE                       ║
║                                                                            ║
║   Este script verifica que toda la configuración de Supabase             ║
║   está correcta y funciona correctamente                                  ║
║                                                                            ║
╚════════════════════════════════════════════════════════════════════════════╝
*/

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const bcryptjs = require('bcryptjs');
const http = require('http');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

console.log(`
╔════════════════════════════════════════════════════════════════════════════╗
║                                                                            ║
║   🔍 VERIFICADOR DE CONFIGURACIÓN - SUPABASE                             ║
║   Ambulancias Oriente SAS                                                 ║
║                                                                            ║
╚════════════════════════════════════════════════════════════════════════════╝
`);

// Store results
const results = {
    checks: [],
    passed: 0,
    failed: 0
};

async function runChecks() {
    try {
        await check1_EnvironmentVariables();
        await check2_SupabaseConnection();
        await check3_Tables();
        await check4_AdminUser();
        await check5_PasswordVerification();
        
        printResults();
        
    } catch (error) {
        console.error('❌ Error fatal:', error.message);
        process.exit(1);
    }
}

async function check1_EnvironmentVariables() {
    console.log('\n1️⃣  Verificando variables de entorno...');
    
    try {
        const errors = [];
        
        if (!SUPABASE_URL) errors.push('SUPABASE_URL no definida');
        if (!SUPABASE_KEY) errors.push('SUPABASE_KEY no definida');
        if (!process.env.PORT) console.log('   ⚠️  PORT no definida, usando 3000 por defecto');
        if (!process.env.JWT_SECRET) console.log('   ⚠️  JWT_SECRET no definida, usando valor por defecto');
        
        if (errors.length > 0) {
            results.checks.push({
                number: 1,
                name: 'Variables de Entorno',
                status: 'FAIL',
                errors: errors
            });
            results.failed++;
            console.log('   ❌ FALLÓ');
            errors.forEach(e => console.log('      • ' + e));
            return;
        }
        
        console.log('   ✅ OK');
        console.log(`      • SUPABASE_URL: ${SUPABASE_URL.substring(0, 30)}...`);
        console.log(`      • SUPABASE_KEY: ${SUPABASE_KEY.substring(0, 20)}...`);
        console.log(`      • PORT: ${process.env.PORT || 3000}`);
        
        results.checks.push({
            number: 1,
            name: 'Variables de Entorno',
            status: 'PASS',
            details: {
                SUPABASE_URL,
                SUPABASE_KEY: SUPABASE_KEY.substring(0, 20) + '...'
            }
        });
        results.passed++;
        
    } catch (error) {
        results.checks.push({
            number: 1,
            name: 'Variables de Entorno',
            status: 'FAIL',
            error: error.message
        });
        results.failed++;
        console.log('   ❌ Error:', error.message);
    }
}

async function check2_SupabaseConnection() {
    console.log('\n2️⃣  Verificando conexión a Supabase...');
    
    try {
        const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
        
        const { error } = await supabase.from('usuarios').select('*', { count: 'exact', head: true });
        
        if (error) {
            results.checks.push({
                number: 2,
                name: 'Conexión Supabase',
                status: 'FAIL',
                error: error.message
            });
            results.failed++;
            console.log('   ❌ FALLÓ:', error.message);
            return;
        }
        
        console.log('   ✅ OK');
        console.log(`      • URL: ${SUPABASE_URL}`);
        console.log('      • Estado: Conectado');
        
        results.checks.push({
            number: 2,
            name: 'Conexión Supabase',
            status: 'PASS',
            details: { url: SUPABASE_URL, status: 'Conectado' }
        });
        results.passed++;
        
    } catch (error) {
        results.checks.push({
            number: 2,
            name: 'Conexión Supabase',
            status: 'FAIL',
            error: error.message
        });
        results.failed++;
        console.log('   ❌ Error:', error.message);
    }
}

async function check3_Tables() {
    console.log('\n3️⃣  Verificando tablas de base de datos...');
    
    try {
        const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
        
        const tables = ['usuarios', 'formatos', 'historia_clinica'];
        const errors = [];
        const stats = {};
        
        for (const table of tables) {
            const { data, error, count } = await supabase
                .from(table)
                .select('*', { count: 'exact', head: true });
            
            if (error) {
                errors.push(`${table}: ${error.message}`);
            } else {
                stats[table] = count || 0;
            }
        }
        
        if (errors.length > 0) {
            results.checks.push({
                number: 3,
                name: 'Tablas de Base de Datos',
                status: 'FAIL',
                errors: errors
            });
            results.failed++;
            console.log('   ❌ FALLÓ');
            errors.forEach(e => console.log('      • ' + e));
            return;
        }
        
        console.log('   ✅ OK');
        console.log(`      • usuarios: ${stats.usuarios} registros`);
        console.log(`      • formatos: ${stats.formatos} registros`);
        console.log(`      • historia_clinica: ${stats.historia_clinica} registros`);
        
        results.checks.push({
            number: 3,
            name: 'Tablas de Base de Datos',
            status: 'PASS',
            details: stats
        });
        results.passed++;
        
    } catch (error) {
        results.checks.push({
            number: 3,
            name: 'Tablas de Base de Datos',
            status: 'FAIL',
            error: error.message
        });
        results.failed++;
        console.log('   ❌ Error:', error.message);
    }
}

async function check4_AdminUser() {
    console.log('\n4️⃣  Verificando usuario administrador...');
    
    try {
        const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
        
        const { data, error } = await supabase
            .from('usuarios')
            .select('*')
            .eq('username', 'admin')
            .single();
        
        if (error || !data) {
            results.checks.push({
                number: 4,
                name: 'Usuario Administrador',
                status: 'FAIL',
                error: 'Usuario admin no encontrado'
            });
            results.failed++;
            console.log('   ❌ FALLÓ: Usuario admin no encontrado');
            return;
        }
        
        console.log('   ✅ OK');
        console.log(`      • Username: ${data.username}`);
        console.log(`      • Email: ${data.email}`);
        console.log(`      • Rol: ${data.role}`);
        console.log(`      • Estado: ${data.is_active ? 'Activo' : 'Inactivo'}`);
        
        results.checks.push({
            number: 4,
            name: 'Usuario Administrador',
            status: 'PASS',
            details: {
                username: data.username,
                email: data.email,
                role: data.role,
                active: data.is_active
            }
        });
        results.passed++;
        
    } catch (error) {
        results.checks.push({
            number: 4,
            name: 'Usuario Administrador',
            status: 'FAIL',
            error: error.message
        });
        results.failed++;
        console.log('   ❌ Error:', error.message);
    }
}

async function check5_PasswordVerification() {
    console.log('\n5️⃣  Verificando que la contraseña sea correcta...');
    
    try {
        const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
        
        const { data, error } = await supabase
            .from('usuarios')
            .select('password')
            .eq('username', 'admin')
            .single();
        
        if (error || !data) {
            results.checks.push({
                number: 5,
                name: 'Verificación de Contraseña',
                status: 'FAIL',
                error: 'No se pudo acceder a la contraseña'
            });
            results.failed++;
            console.log('   ❌ FALLÓ: No se pudo acceder a la contraseña');
            return;
        }
        
        const testPassword = 'Admin@2024';
        const passwordMatch = await bcryptjs.compare(testPassword, data.password);
        
        if (!passwordMatch) {
            results.checks.push({
                number: 5,
                name: 'Verificación de Contraseña',
                status: 'FAIL',
                error: 'La contraseña Admin@2024 no coincide'
            });
            results.failed++;
            console.log('   ❌ FALLÓ: La contraseña no coincide');
            console.log('      • Contraseña almacenada:', data.password.substring(0, 20) + '...');
            return;
        }
        
        console.log('   ✅ OK');
        console.log('      • La contraseña Admin@2024 es correcta');
        
        results.checks.push({
            number: 5,
            name: 'Verificación de Contraseña',
            status: 'PASS',
            details: { password_match: true }
        });
        results.passed++;
        
    } catch (error) {
        results.checks.push({
            number: 5,
            name: 'Verificación de Contraseña',
            status: 'FAIL',
            error: error.message
        });
        results.failed++;
        console.log('   ❌ Error:', error.message);
    }
}

function printResults() {
    console.log(`
╔════════════════════════════════════════════════════════════════════════════╗
║                                                                            ║
║                           📊 RESUMEN DE PRUEBAS                           ║
║                                                                            ║
╚════════════════════════════════════════════════════════════════════════════╝
    `);
    
    console.log(`Total: ${results.passed + results.failed} pruebas`);
    console.log(`✅ Pasadas: ${results.passed}`);
    console.log(`❌ Falló: ${results.failed}`);
    
    if (results.failed === 0) {
        console.log(`
╔════════════════════════════════════════════════════════════════════════════╗
║                                                                            ║
║   🎉 ¡CONFIGURACIÓN CORRECTA!                                            ║
║                                                                            ║
║   Todas las verificaciones pasaron correctamente.                         ║
║   Puedes iniciar la aplicación sin problemas.                            ║
║                                                                            ║
║   PRÓXIMOS PASOS:                                                         ║
║   1. Inicia el backend: npm start                                        ║
║   2. Inicia el frontend: python -m http.server 8000                      ║
║   3. Abre: http://localhost:8000/index_login.html                        ║
║   4. Ingresa: admin / Admin@2024                                         ║
║                                                                            ║
╚════════════════════════════════════════════════════════════════════════════╝
        `);
    } else {
        console.log(`
╔════════════════════════════════════════════════════════════════════════════╗
║                                                                            ║
║   ⚠️  HAY PROBLEMAS CON LA CONFIGURACIÓN                                 ║
║                                                                            ║
║   Por favor revisa los errores arriba y sigue las recomendaciones.       ║
║                                                                            ║
║   RECOMENDACIONES:                                                        ║
║   1. Verifica que el archivo backend/.env exista                         ║
║   2. Verifica que las variables SUPABASE_URL y SUPABASE_KEY sean válidas  ║
║   3. Verifica que tengas acceso a internet                               ║
║   4. Ejecuta: npm install en la carpeta backend                          ║
║   5. Revisa que las tablas estén creadas en Supabase                     ║
║                                                                            ║
╚════════════════════════════════════════════════════════════════════════════╝
        `);
    }
    
    process.exit(results.failed > 0 ? 1 : 0);
}

// Run all checks
runChecks().catch(error => {
    console.error('❌ Error fatal:', error);
    process.exit(1);
});
