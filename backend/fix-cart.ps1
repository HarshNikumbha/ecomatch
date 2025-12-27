# ========================================
# CART FIX - Complete Setup Script
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "EcoMatch Cart Feature Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# PostgreSQL path
$PSQL_PATH = "C:\Program Files\PostgreSQL\18\bin\psql.exe"

Write-Host "Step 1: Adding cart table to database..." -ForegroundColor Yellow
Write-Host "You will be prompted for your PostgreSQL password" -ForegroundColor Gray
Write-Host ""

# SQL command to create cart table
$SQL = @"
CREATE TABLE IF NOT EXISTS cart_items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_name VARCHAR(255) NOT NULL,
    product_category VARCHAR(100),
    product_price DECIMAL(10, 2) NOT NULL,
    product_image TEXT,
    product_description TEXT,
    quantity INTEGER DEFAULT 1,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_name)
);

CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart_items(user_id);

CREATE OR REPLACE VIEW cart_summary AS
SELECT 
    user_id,
    COUNT(*) as total_items,
    SUM(quantity) as total_quantity,
    SUM(product_price * quantity) as total_price
FROM cart_items
GROUP BY user_id;
"@

# Execute SQL
& $PSQL_PATH -U postgres -d ecomatch_db -c $SQL

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "SUCCESS: Cart table added successfully!" -ForegroundColor Green
}
else {
    Write-Host ""
    Write-Host "ERROR: Failed to add cart table" -ForegroundColor Red
    Write-Host "Please check your PostgreSQL password and try again" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "IMPORTANT: Now restart your backend server:" -ForegroundColor Yellow
Write-Host "1. Go to the terminal where backend is running" -ForegroundColor White
Write-Host "2. Press Ctrl+C to stop it" -ForegroundColor White
Write-Host "3. Run: npm start" -ForegroundColor White
Write-Host "4. Refresh your browser (F5)" -ForegroundColor White
Write-Host ""
Write-Host "Then try adding items to cart again!" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to exit"
