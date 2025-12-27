@echo off
echo ========================================
echo COMPLETE DATABASE SETUP
echo Creating ALL tables for EcoMatch
echo ========================================
echo.
echo This will create:
echo - users table
echo - user_preferences table
echo - search_history table
echo - favorite_products table
echo - cart_items table
echo - All views and indexes
echo.
pause

set PSQL_PATH="C:\Program Files\PostgreSQL\18\bin\psql.exe"

echo.
echo Running complete database setup...
echo Please enter your PostgreSQL password when prompted
echo.

%PSQL_PATH% -U postgres -d ecomatch_db -f database\complete_schema.sql

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo SUCCESS! All tables created!
    echo ========================================
    echo.
    echo Tables created:
    echo - users
    echo - user_preferences
    echo - search_history
    echo - favorite_products
    echo - cart_items
    echo.
    echo Views created:
    echo - user_statistics
    echo - cart_summary
    echo.
    echo NOW DO THIS:
    echo 1. Restart backend: Press Ctrl+C, then run: npm start
    echo 2. Refresh browser: Press F5
    echo 3. Register a new account or login
    echo 4. Try adding items to cart!
    echo.
    echo Everything will work now!
    echo.
) else (
    echo.
    echo ERROR: Failed to create tables
    echo Please check your password and try again
    echo.
)

pause
