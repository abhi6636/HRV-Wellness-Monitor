#!/usr/bin/env pwsh
<#
  HRV Wellness Monitor - Web Server Startup Script (Windows PowerShell)
  Run with: .\start-web-server.ps1
#>

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "========================================"
Write-Host "  HRV Wellness Monitor - Web Server"
Write-Host "========================================"
Write-Host ""

# Check if npm is installed
try {
    $npmVersion = npm --version 2>$null
    Write-Host "✓ npm found: v$npmVersion"
} catch {
    Write-Host "❌ ERROR: npm is not installed or not in PATH"
    Write-Host "Please install Node.js from https://nodejs.org/"
    Read-Host "Press Enter to exit"
    exit 1
}

# Navigate to web directory
$webDir = Join-Path $PSScriptRoot "web"
if (-not (Test-Path $webDir)) {
    Write-Host "❌ ERROR: Could not find web directory at: $webDir"
    Read-Host "Press Enter to exit"
    exit 1
}

Set-Location $webDir
Write-Host "📁 Working directory: $(Get-Location)"
Write-Host ""

# Check and install dependencies
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing npm packages (this may take a minute)..."
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ ERROR: npm install failed"
        Read-Host "Press Enter to exit"
        exit 1
    }
    Write-Host "✓ Dependencies installed successfully!"
} else {
    Write-Host "✓ Dependencies already installed"
}

Write-Host ""
Write-Host "========================================"
Write-Host "Starting Node.js Web Server..."
Write-Host "========================================"
Write-Host ""
Write-Host "The HRV dashboard will be available at:"
Write-Host "  🌐 http://localhost:3000"
Write-Host ""
Write-Host "To stop the server: Press Ctrl+C"
Write-Host ""

# Start the server
npm start
