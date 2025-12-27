# EcoMatch Database Setup Script for PowerShell

Write-Host "========================================" -ForegroundColor Green
Write-Host "EcoMatch Database Setup" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Set PostgreSQL path
$PSQL_PATH = "C:\Program Files\PostgreSQL\18\bin\psql.exe"

# Check if psql exists
if (-not (Test-Path $PSQL_PATH)) {
    Write-Host "ERROR: PostgreSQL not found at $PSQL_PATH" -ForegroundColor Red
    Write-Host "Please install PostgreSQL or update the path in this script." -ForegroundColor Yellow
    exit 1
}

Write-Host "Step 1: Creating database (if not exists)..." -ForegroundColor Cyan
& $PSQL_PATH -U postgres -c "CREATE DATABASE ecomatch_db;" 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Database created successfully!" -ForegroundColor Green
} else {
    Write-Host "! Database already exists or error occurred." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Step 2: Setting up database schema..." -ForegroundColor Cyan
& $PSQL_PATH -U postgres -d ecomatch_db -f database\schema.sql

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "✓ Setup Complete!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Create .env file: copy .env.example .env"
    Write-Host "2. Edit .env with your database password"
    Write-Host "3. Install dependencies: npm install"
    Write-Host "4. Start server: npm start"
} else {
    Write-Host ""
    Write-Host "ERROR: Schema setup failed!" -ForegroundColor Red
    Write-Host "Please check your PostgreSQL password and try again." -ForegroundColor Yellow
}

Write-Host ""
Read-Host "Press Enter to exit"
