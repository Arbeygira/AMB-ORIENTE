require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const bcryptjs = require('bcryptjs');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function fixAdminUser() {
    console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🔧 Reparación de Usuario Admin - Supabase           ║
║                                                        ║
║   Este script actualiza el usuario admin con la       ║
║   contraseña correctamente hasheada                   ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    `);

    try {
        const adminUsername = 'admin';
        const adminPassword = 'Admin@2024';
        
        console.log('\n📍 Paso 1: Verificando usuario actual...');
        
        const { data: existingAdmin, error: fetchError } = await supabase
            .from('usuarios')
            .select('*')
            .eq('username', adminUsername)
            .single();

        if (fetchError) {
            console.log('❌ Usuario admin no encontrado');
            console.log('\n📍 Paso 2: Creando usuario admin...');
            
            const hashedPassword = await bcryptjs.hash(adminPassword, 10);
            console.log(`   • Contraseña hasheada (bcrypt): ${hashedPassword.substring(0, 20)}...`);
            
            const { data: newAdmin, error: insertError } = await supabase
                .from('usuarios')
                .insert([{
                    username: adminUsername,
                    full_name: 'Administrador Principal',
                    password: hashedPassword,
                    role: 'Administrador',
                    email: 'admin@ambulanciasOriente.com',
                    phone: '+57 300 000 0000',
                    created_by: 'SYSTEM',
                    is_active: true
                }])
                .select();

            if (insertError) {
                console.error('❌ Error creando usuario admin:', insertError.message);
                process.exit(1);
            }

            console.log('✅ Usuario admin creado exitosamente');
            
        } else {
            console.log('✅ Usuario admin encontrado');
            console.log(`   • ID: ${existingAdmin.id}`);
            console.log(`   • Username: ${existingAdmin.username}`);
            console.log(`   • Rol: ${existingAdmin.role}`);
            console.log(`   • Email: ${existingAdmin.email}`);
            
            console.log('\n📍 Paso 2: Actualizando contraseña...');
            
            const hashedPassword = await bcryptjs.hash(adminPassword, 10);
            console.log(`   • Nueva contraseña hasheada (bcrypt): ${hashedPassword.substring(0, 20)}...`);
            
            const { data: updatedAdmin, error: updateError } = await supabase
                .from('usuarios')
                .update({
                    password: hashedPassword,
                    updated_at: new Date().toISOString()
                })
                .eq('username', adminUsername)
                .select();

            if (updateError) {
                console.error('❌ Error actualizando contraseña:', updateError.message);
                process.exit(1);
            }

            console.log('✅ Contraseña actualizada exitosamente');
        }

        console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   ✅ USUARIO ADMIN CONFIGURADO CORRECTAMENTE          ║
║                                                        ║
║   CREDENCIALES:                                       ║
║   • Usuario: admin                                    ║
║   • Contraseña: Admin@2024                            ║
║   • Rol: Administrador                                ║
║   • Email: admin@ambulanciasOriente.com               ║
║   • Teléfono: +57 300 000 0000                        ║
║                                                        ║
║   ⚠️  IMPORTANTE:                                      ║
║   • Ahora puedes iniciar sesión en la aplicación      ║
║   • Cambia la contraseña en producción                ║
║   • No compartas estas credenciales                   ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
        `);

        // Verify the user can be authenticated
        console.log('\n📍 Paso 3: Verificando que el usuario pueda autenticarse...');
        
        const { data: verifyUser } = await supabase
            .from('usuarios')
            .select('*')
            .eq('username', adminUsername)
            .single();

        if (verifyUser) {
            const passwordMatch = await bcryptjs.compare(adminPassword, verifyUser.password);
            if (passwordMatch) {
                console.log('✅ Autenticación verificada correctamente');
            } else {
                console.log('⚠️  Advertencia: La contraseña no coincide');
            }
        }

        process.exit(0);

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

fixAdminUser();
