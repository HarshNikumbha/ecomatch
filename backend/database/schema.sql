-- ============================================
-- EcoMatch Database Schema
-- PostgreSQL Database Setup
-- ============================================

-- Create database (run this separately as postgres user)
-- CREATE DATABASE ecomatch_db;

-- Connect to the database
-- \c ecomatch_db;

-- ============================================
-- USERS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ============================================
-- USER PREFERENCES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS user_preferences (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(100),
    budget INTEGER,
    priorities JSONB,
    lifestyle VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on user_id
CREATE INDEX IF NOT EXISTS idx_preferences_user_id ON user_preferences(user_id);

-- ============================================
-- SEARCH HISTORY TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS search_history (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(100),
    budget INTEGER,
    priorities JSONB,
    lifestyle VARCHAR(50),
    results_count INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for search history
CREATE INDEX IF NOT EXISTS idx_history_user_id ON search_history(user_id);
CREATE INDEX IF NOT EXISTS idx_history_created_at ON search_history(created_at DESC);

-- ============================================
-- FAVORITE PRODUCTS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS favorite_products (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_name VARCHAR(255) NOT NULL,
    product_category VARCHAR(100),
    product_price DECIMAL(10, 2),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_name)
);

-- Create index on user_id
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorite_products(user_id);

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Insert a test user (password: 'test123')
-- Password hash for 'test123' using bcrypt
INSERT INTO users (email, password, name, created_at) 
VALUES (
    'test@ecomatch.com',
    '$2a$10$YourHashedPasswordHere',
    'Test User',
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at in user_preferences
CREATE TRIGGER update_user_preferences_updated_at 
    BEFORE UPDATE ON user_preferences
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- VIEWS
-- ============================================

-- View for user statistics
CREATE OR REPLACE VIEW user_statistics AS
SELECT 
    u.id,
    u.email,
    u.name,
    u.created_at,
    u.last_login,
    COUNT(DISTINCT sh.id) as total_searches,
    COUNT(DISTINCT fp.id) as total_favorites,
    CASE WHEN up.id IS NOT NULL THEN true ELSE false END as has_preferences
FROM users u
LEFT JOIN search_history sh ON u.id = sh.user_id
LEFT JOIN favorite_products fp ON u.id = fp.user_id
LEFT JOIN user_preferences up ON u.id = up.user_id
GROUP BY u.id, u.email, u.name, u.created_at, u.last_login, up.id;

-- ============================================
-- GRANT PERMISSIONS (adjust as needed)
-- ============================================

-- Grant permissions to your application user
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_app_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_app_user;

-- ============================================
-- CLEANUP QUERIES (for development)
-- ============================================

-- Drop all tables (USE WITH CAUTION!)
-- DROP TABLE IF EXISTS favorite_products CASCADE;
-- DROP TABLE IF EXISTS search_history CASCADE;
-- DROP TABLE IF EXISTS user_preferences CASCADE;
-- DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- USEFUL QUERIES
-- ============================================

-- Count total users
-- SELECT COUNT(*) FROM users;

-- Get recent registrations
-- SELECT email, name, created_at FROM users ORDER BY created_at DESC LIMIT 10;

-- Get user search history
-- SELECT u.email, sh.category, sh.budget, sh.created_at 
-- FROM search_history sh
-- JOIN users u ON sh.user_id = u.id
-- ORDER BY sh.created_at DESC
-- LIMIT 20;

-- Get user statistics
-- SELECT * FROM user_statistics;
