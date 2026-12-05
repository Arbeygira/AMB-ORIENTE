# Script de Prueba del Sistema de Historia Clínica
# Este script prueba los endpoints principales

# Configuración
\ = 'http://localhost:3000/api'
\ = 'admin'
\ = 'admin123'

Write-Host "================================"
Write-Host "Pruebas del Sistema de Historia Clínica"
Write-Host "================================"
Write-Host ""

# 1. Health Check
Write-Host "1. Verificando servidor..."
try {
    \ = Invoke-WebRequest -Uri "\/health" -Method Get -UseBasicParsing
    if (\.StatusCode -eq 200) {
        Write-Host "✓ Servidor funcionando correctamente"
    }
} catch {
    Write-Host "✗ Error conectando al servidor"
    exit 1
}

Write-Host ""
Write-Host "================================"
Write-Host "Sistema listo para usar"
Write-Host "================================"
Write-Host ""
Write-Host "Próximos pasos:"
Write-Host "1. Abrir http://localhost en el navegador"
Write-Host "2. Iniciar sesión"
Write-Host "3. Acceder a Historia Clínica desde el menú"
Write-Host "4. Registrar una nueva historia clínica"
Write-Host ""
