@echo off
setlocal
cd /d "%~dp0"
where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo Node.js nao encontrado. Instale o Node.js antes de iniciar.
    pause
    exit /b 1
)
if not exist "node_modules\vite\package.json" (
    call npm.cmd ci
    if errorlevel 1 (
        echo Falha ao instalar as dependencias.
        pause
        exit /b 1
    )
)
call npm.cmd run dev -- --open
if errorlevel 1 pause
