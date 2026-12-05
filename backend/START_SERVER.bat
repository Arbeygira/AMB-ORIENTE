@echo off
REM Ambulancias Oriente - Backend Server Startup Script
REM ====================================================

cls
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║                                                        ║
echo ║   Ambulancias Oriente - Backend Server                ║
echo ║   Iniciando servidor...                               ║
echo ║                                                        ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Verificar si Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Error: Node.js no está instalado
    echo.
    echo Descargue Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Verificar si npm está instalado
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Error: npm no está disponible
    pause
    exit /b 1
)

REM Verificar si existe .env
if not exist .env (
    echo ✗ Error: Archivo .env no encontrado
    echo.
    echo Debe crear el archivo .env con:
    echo 1. Copie .env.example a .env
    echo 2. Edite .env con la URI de MongoDB
    echo.
    pause
    exit /b 1
)

REM Verificar si node_modules existe
if not exist node_modules (
    echo ⚠ Instalando dependencias...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ✗ Error al instalar dependencias
        pause
        exit /b 1
    )
)

echo ✓ Dependencias verificadas
echo.
echo Iniciando servidor en puerto 3000...
echo Presione Ctrl+C para detener
echo.

REM Iniciar el servidor
node server.js

pause
