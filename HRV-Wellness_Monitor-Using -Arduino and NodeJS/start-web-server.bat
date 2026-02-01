@echo off
REM HRV Wellness Monitor - Quick Start Script for Windows
REM Automatically installs npm dependencies and starts the web server

echo.
echo ========================================
echo  HRV Wellness Monitor - Web Server
echo ========================================
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Navigate to web directory
cd /d "%~dp0web" 2>nul || (
    echo ERROR: Could not navigate to web directory
    pause
    exit /b 1
)

echo Checking npm dependencies...
if not exist "node_modules" (
    echo.
    echo Installing npm packages (this may take a minute)...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: npm install failed
        pause
        exit /b 1
    )
    echo Dependencies installed successfully!
) else (
    echo Dependencies already installed.
)

echo.
echo ========================================
echo Starting Node.js Web Server...
echo ========================================
echo.
echo The HRV dashboard will be available at:
echo   http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the server
call npm start

pause
