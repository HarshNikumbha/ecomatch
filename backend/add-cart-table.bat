@echo off
echo ========================================
echo Adding Shopping Cart to Database
echo ========================================
echo.

REM Set PostgreSQL path
set PSQL_PATH="C:\Program Files\PostgreSQL\18\bin\psql.exe"

echo Adding cart_items table...
%PSQL_PATH% -U postgres -d ecomatch_db -f database\cart_schema.sql

echo.
echo ========================================
echo Cart table added successfully!
echo ========================================
echo.
echo Next step: Restart your backend server
echo Press Ctrl+C in the backend terminal, then run: npm start
echo.
pause
