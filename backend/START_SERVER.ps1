# Ambulancias Oriente - Backend Server Startup Script
# ====================================================

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                        ║" -ForegroundColor Cyan
Write-Host "║   Ambulancias Oriente - Backend Server                ║" -ForegroundColor Cyan
Write-Host "║   Iniciando servidor...                               ║" -ForegroundColor Cyan
Write-Host "║                                                        ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Verificar si Node.js está instalado
$nodeCheck = $null
try {
    $nodeCheck = node --version
    Write-Host "✓ Node.js instalado: $nodeCheck" -ForegroundColor Green
} catch {
    Write-Host "✗ Error: Node.js no está instalado" -ForegroundColor Red
    Write-Host "Descargue desde: https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Presione Enter para salir"
    exit 1
}

# Verificar si npm está instalado
$npmCheck = $null
try {
    $npmCheck = npm --version
    Write-Host "✓ npm instalado: $npmCheck" -ForegroundColor Green
} catch {
    Write-Host "✗ Error: npm no está disponible" -ForegroundColor Red
    Read-Host "Presione Enter para salir"
    exit 1
}

# Verificar si existe .env
if (-not (Test-Path ".env")) {
    Write-Host "✗ Error: Archivo .env no encontrado" -ForegroundColor Red
    Write-Host ""
    Write-Host "Debe crear el archivo .env:" -ForegroundColor Yellow
    Write-Host "1. Copie .env.example a .env" -ForegroundColor Yellow
    Write-Host "2. Edite .env con la URI de MongoDB" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Presione Enter para salir"
    exit 1
}

# Verificar si node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "⚠ Instalando dependencias..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "✗ Error al instalar dependencias" -ForegroundColor Red
        Read-Host "Presione Enter para salir"
        exit 1
    }
}

Write-Host "✓ Dependencias verificadas" -ForegroundColor Green
Write-Host ""
Write-Host "Iniciando servidor en puerto 3000..." -ForegroundColor Cyan
Write-Host "Presione Ctrl+C para detener" -ForegroundColor Yellow
Write-Host ""

# Iniciar el servidor
node server.js
