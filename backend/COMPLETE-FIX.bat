@echo off
echo ========================================
echo COMPLETE CART FIX
echo ========================================
echo.
echo This will:
echo 1. Create cart table in database
echo 2. Show you how to restart backend
echo.
pause

REM PostgreSQL path
set PSQL_PATH="C:\Program Files\PostgreSQL\18\bin\psql.exe"

echo.
echo Creating cart table...
echo Please enter your PostgreSQL password when prompted
echo.

%PSQL_PATH% -U postgres -d ecomatch_db -c "DROP VIEW IF EXISTS cart_summary CASCADE; DROP TABLE IF EXISTS cart_items CASCADE; CREATE TABLE cart_items (id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, product_name VARCHAR(255) NOT NULL, product_category VARCHAR(100), product_price DECIMAL(10, 2) NOT NULL, product_image TEXT, product_description TEXT, quantity INTEGER DEFAULT 1, added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id, product_name)); CREATE INDEX idx_cart_user_id ON cart_items(user_id); CREATE VIEW cart_summary AS SELECT user_id, COUNT(*)::INTEGER as total_items, SUM(quantity)::INTEGER as total_quantity, SUM(product_price * quantity)::DECIMAL(10,2) as total_price FROM cart_items GROUP BY user_id;"

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo SUCCESS! Cart table created!
    echo ========================================
    echo.
    echo NOW DO THIS:
    echo.
    echo 1. Go to the terminal where backend is running
    echo 2. Press Ctrl+C to stop it
    echo 3. Run: npm start
    echo 4. Wait for "Database connected successfully"
    echo 5. Refresh your browser (F5)
    echo 6. Try adding to cart again!
    echo.
    echo The cart badge will update immediately!
    echo.
) else (
    echo.
    echo ERROR: Failed to create cart table
    echo Please check your password and try again
    echo.
)

pause
