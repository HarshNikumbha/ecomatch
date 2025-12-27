@echo off
echo ========================================
echo EcoMatch Database Setup
echo ========================================
echo.

REM Set PostgreSQL path
set PSQL_PATH="C:\Program Files\PostgreSQL\18\bin\psql.exe"

echo Step 1: Creating database (if not exists)...
%PSQL_PATH% -U postgres -c "CREATE DATABASE ecomatch_db;" 2>nul
if %errorlevel% equ 0 (
    echo Database created successfully!
) else (
    echo Database already exists or error occurred.
)

echo.
echo Step 2: Setting up database schema...
%PSQL_PATH% -U postgres -d ecomatch_db -f database\schema.sql

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Create .env file: copy .env.example .env
echo 2. Edit .env with your database password
echo 3. Install dependencies: npm install
echo 4. Start server: npm start
echo.
pause
