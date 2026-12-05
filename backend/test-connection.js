const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

console.log('SUPABASE_URL:', process.env.SUPABASE_URL);
console.log('SUPABASE_KEY:', process.env.SUPABASE_KEY ? process.env.SUPABASE_KEY.substring(0, 20) + '...' : 'NO DEFINIDO');

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

console.log('\n🔍 Probando conexión a Supabase...\n');

// Test 1: Verificar tabla usuarios
supabase
    .from('usuarios')
    .select('*', { count: 'exact', head: true })
    .then(({ data, count, error }) => {
        if (error) {
            console.error('❌ Error verificando tabla usuarios:', error.message);
        } else {
            console.log('✅ Tabla usuarios existe y tiene ' + count + ' registros');
        }
    });

// Test 2: Verificar tabla historia_clinica
setTimeout(() => {
    supabase
        .from('historia_clinica')
        .select('*', { count: 'exact', head: true })
        .then(({ data, count, error }) => {
            if (error) {
                console.error('❌ Error verificando tabla historia_clinica:', error.message);
            } else {
                console.log('✅ Tabla historia_clinica existe y tiene ' + count + ' registros');
            }
        });
}, 1000);

// Test 3: Buscar usuario admin
setTimeout(() => {
    supabase
        .from('usuarios')
        .select('*')
        .eq('username', 'admin')
        .single()
        .then(({ data, error }) => {
            if (error) {
                console.error('❌ Error buscando usuario admin:', error.message);
            } else {
                console.log('✅ Usuario admin encontrado:', {
                    id: data.id,
                    username: data.username,
                    fullName: data.fullName,
                    role: data.role,
                    password: data.password ? data.password.substring(0, 20) + '...' : 'NO DEFINIDA'
                });
            }
        });
}, 2000);
