-- ============================================
-- SHOPPING CART TABLE
-- Add this to your existing database
-- ============================================

-- Cart Items Table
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

-- Create index on user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart_items(user_id);

-- View for cart summary
CREATE OR REPLACE VIEW cart_summary AS
SELECT 
    user_id,
    COUNT(*) as total_items,
    SUM(quantity) as total_quantity,
    SUM(product_price * quantity) as total_price
FROM cart_items
GROUP BY user_id;

-- Sample query to get user cart with summary
-- SELECT 
--     ci.*,
--     cs.total_items,
--     cs.total_quantity,
--     cs.total_price
-- FROM cart_items ci
-- LEFT JOIN cart_summary cs ON ci.user_id = cs.user_id
-- WHERE ci.user_id = 1
-- ORDER BY ci.added_at DESC;
