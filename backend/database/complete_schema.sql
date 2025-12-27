-- ============================================
-- COMPLETE DATABASE SETUP - ALL TABLES
-- Run this FIRST before cart schema
-- ============================================

-- Drop existing tables if any (in correct order due to foreign keys)
DROP VIEW IF EXISTS cart_summary CASCADE;
DROP VIEW IF EXISTS user_statistics CASCADE;
DROP TABLE IF EXISTS cart_items CASCADE;
DROP TABLE IF EXISTS favorite_products CASCADE;
DROP TABLE IF EXISTS search_history CASCADE;
DROP TABLE IF EXISTS user_preferences CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

-- Index for faster email lookups
CREATE INDEX idx_users_email ON users(email);

-- ============================================
-- USER PREFERENCES TABLE
-- ============================================
CREATE TABLE user_preferences (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(100),
    budget INTEGER,
    priorities JSONB,
    lifestyle VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster user lookups
CREATE INDEX idx_preferences_user_id ON user_preferences(user_id);

-- ============================================
-- SEARCH HISTORY TABLE
-- ============================================
CREATE TABLE search_history (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(100),
    budget INTEGER,
    priorities JSONB,
    lifestyle VARCHAR(50),
    results_count INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster user and date lookups
CREATE INDEX idx_history_user_id ON search_history(user_id);
CREATE INDEX idx_history_created_at ON search_history(created_at DESC);

-- ============================================
-- FAVORITE PRODUCTS TABLE
-- ============================================
CREATE TABLE favorite_products (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_name VARCHAR(255) NOT NULL,
    product_category VARCHAR(100),
    product_price DECIMAL(10, 2),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_name)
);

-- Index for faster user lookups
CREATE INDEX idx_favorites_user_id ON favorite_products(user_id);

-- ============================================
-- SHOPPING CART TABLE
-- ============================================
CREATE TABLE cart_items (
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

-- Index for faster cart lookups
CREATE INDEX idx_cart_user_id ON cart_items(user_id);

-- ============================================
-- VIEWS
-- ============================================

-- User statistics view
CREATE OR REPLACE VIEW user_statistics AS
SELECT 
    u.id,
    u.email,
    u.name,
    u.created_at,
    COUNT(DISTINCT sh.id) as total_searches,
    COUNT(DISTINCT fp.id) as total_favorites,
    COUNT(DISTINCT ci.id) as cart_items_count
FROM users u
LEFT JOIN search_history sh ON u.id = sh.user_id
LEFT JOIN favorite_products fp ON u.id = fp.user_id
LEFT JOIN cart_items ci ON u.id = ci.user_id
GROUP BY u.id, u.email, u.name, u.created_at;

-- Cart summary view
CREATE OR REPLACE VIEW cart_summary AS
SELECT 
    user_id,
    COUNT(*)::INTEGER as total_items,
    SUM(quantity)::INTEGER as total_quantity,
    SUM(product_price * quantity)::DECIMAL(10,2) as total_price
FROM cart_items
GROUP BY user_id;

-- ============================================
-- TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for user_preferences
CREATE TRIGGER update_user_preferences_updated_at 
    BEFORE UPDATE ON user_preferences
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Insert a test user (password is 'test123')
-- INSERT INTO users (email, password, name) 
-- VALUES ('test@example.com', '$2a$10$YourHashedPasswordHere', 'Test User');

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Check all tables
-- \dt

-- Check all views
-- \dv

-- Verify users table
-- SELECT * FROM users;

-- Verify cart table
-- SELECT * FROM cart_items;

-- Check cart summary
-- SELECT * FROM cart_summary;
