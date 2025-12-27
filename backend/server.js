const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL Connection Pool
const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'ecomatch_db',
    password: process.env.DB_PASSWORD || 'your_password',
    port: process.env.DB_PORT || 5432,
});

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('❌ Database connection error:', err);
    } else {
        console.log('✅ Database connected successfully at:', res.rows[0].now);
    }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Register new user
app.post('/api/auth/register', async (req, res) => {
    const { email, password, name } = req.body;

    try {
        // Validation
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        // Password validation (min 6 characters)
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters long'
            });
        }

        // Check if user already exists
        const userExists = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email.toLowerCase()]
        );

        if (userExists.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert user into database
        const result = await pool.query(
            `INSERT INTO users (email, password, name, created_at) 
             VALUES ($1, $2, $3, NOW()) 
             RETURNING id, email, name, created_at`,
            [email.toLowerCase(), hashedPassword, name]
        );

        const user = result.rows[0];

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.created_at
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            });
        }

        // Check if user exists
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email.toLowerCase()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const user = result.rows[0];

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Update last login
        await pool.query(
            'UPDATE users SET last_login = NOW() WHERE id = $1',
            [user.id]
        );

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.created_at,
                lastLogin: new Date()
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
});

// ============================================
// MIDDLEWARE: Verify JWT Token
// ============================================

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access token required'
        });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
        req.user = user;
        next();
    });
};

// ============================================
// PROTECTED ROUTES
// ============================================

// Get current user profile
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, email, name, created_at, last_login FROM users WHERE id = $1',
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Update user profile
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
    const { name } = req.body;

    try {
        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Name is required'
            });
        }

        const result = await pool.query(
            'UPDATE users SET name = $1 WHERE id = $2 RETURNING id, email, name, created_at',
            [name, req.user.id]
        );

        res.json({
            success: true,
            message: 'Profile updated successfully',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// ============================================
// USER PREFERENCES ROUTES
// ============================================

// Save user preferences
app.post('/api/preferences', authenticateToken, async (req, res) => {
    const { category, budget, priorities, lifestyle } = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO user_preferences (user_id, category, budget, priorities, lifestyle, created_at)
             VALUES ($1, $2, $3, $4, $5, NOW())
             ON CONFLICT (user_id) 
             DO UPDATE SET 
                category = $2,
                budget = $3,
                priorities = $4,
                lifestyle = $5,
                updated_at = NOW()
             RETURNING *`,
            [req.user.id, category, budget, JSON.stringify(priorities), lifestyle]
        );

        res.json({
            success: true,
            message: 'Preferences saved successfully',
            preferences: result.rows[0]
        });

    } catch (error) {
        console.error('Save preferences error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get user preferences
app.get('/api/preferences', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM user_preferences WHERE user_id = $1',
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.json({
                success: true,
                preferences: null
            });
        }

        const prefs = result.rows[0];

        // Safely parse priorities - handle both JSON and string formats
        try {
            if (typeof prefs.priorities === 'string') {
                prefs.priorities = JSON.parse(prefs.priorities);
            }
        } catch (parseError) {
            console.error('Priority parse error:', parseError);
            prefs.priorities = []; // Default to empty array if parse fails
        }

        res.json({
            success: true,
            preferences: prefs
        });

    } catch (error) {
        console.error('Get preferences error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// ============================================
// SEARCH HISTORY ROUTES
// ============================================

// Save search history
app.post('/api/history', authenticateToken, async (req, res) => {
    const { category, budget, priorities, lifestyle, results_count } = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO search_history (user_id, category, budget, priorities, lifestyle, results_count, created_at)
             VALUES ($1, $2, $3, $4, $5, $6, NOW())
             RETURNING *`,
            [req.user.id, category, budget, JSON.stringify(priorities), lifestyle, results_count]
        );

        res.json({
            success: true,
            message: 'Search saved to history',
            history: result.rows[0]
        });

    } catch (error) {
        console.error('Save history error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get search history
app.get('/api/history', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM search_history WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10',
            [req.user.id]
        );

        const history = result.rows.map(item => {
            // Safely parse priorities
            try {
                if (typeof item.priorities === 'string') {
                    item.priorities = JSON.parse(item.priorities);
                }
            } catch (parseError) {
                console.error('History priority parse error:', parseError);
                item.priorities = []; // Default to empty array
            }
            return item;
        });

        res.json({
            success: true,
            history
        });

    } catch (error) {
        console.error('Get history error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// ============================================
// SHOPPING CART ROUTES
// ============================================

// Get user's cart
app.get('/api/cart', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT ci.*, cs.total_items, cs.total_quantity, cs.total_price
             FROM cart_items ci
             LEFT JOIN cart_summary cs ON ci.user_id = cs.user_id
             WHERE ci.user_id = $1
             ORDER BY ci.added_at DESC`,
            [req.user.id]
        );

        const summary = result.rows.length > 0 ? {
            total_items: parseInt(result.rows[0].total_items) || 0,
            total_quantity: parseInt(result.rows[0].total_quantity) || 0,
            total_price: parseFloat(result.rows[0].total_price) || 0
        } : {
            total_items: 0,
            total_quantity: 0,
            total_price: 0
        };

        res.json({
            success: true,
            cart: result.rows,
            summary
        });

    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Add item to cart
app.post('/api/cart', authenticateToken, async (req, res) => {
    const { product_name, product_category, product_price, product_image, product_description, quantity } = req.body;

    try {
        // Check if item already exists in cart
        const existing = await pool.query(
            'SELECT * FROM cart_items WHERE user_id = $1 AND product_name = $2',
            [req.user.id, product_name]
        );

        let result;
        if (existing.rows.length > 0) {
            // Update quantity if item exists
            result = await pool.query(
                `UPDATE cart_items 
                 SET quantity = quantity + $1
                 WHERE user_id = $2 AND product_name = $3
                 RETURNING *`,
                [quantity || 1, req.user.id, product_name]
            );
        } else {
            // Insert new item
            result = await pool.query(
                `INSERT INTO cart_items (user_id, product_name, product_category, product_price, product_image, product_description, quantity)
                 VALUES ($1, $2, $3, $4, $5, $6, $7)
                 RETURNING *`,
                [req.user.id, product_name, product_category, product_price, product_image, product_description, quantity || 1]
            );
        }

        // Get updated cart summary
        const summaryResult = await pool.query(
            'SELECT * FROM cart_summary WHERE user_id = $1',
            [req.user.id]
        );

        res.json({
            success: true,
            message: 'Item added to cart',
            item: result.rows[0],
            summary: summaryResult.rows[0] || { total_items: 0, total_quantity: 0, total_price: 0 }
        });

    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Update cart item quantity
app.put('/api/cart/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body;

    try {
        if (quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'Quantity must be at least 1'
            });
        }

        const result = await pool.query(
            `UPDATE cart_items 
             SET quantity = $1
             WHERE id = $2 AND user_id = $3
             RETURNING *`,
            [quantity, id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        // Get updated cart summary
        const summaryResult = await pool.query(
            'SELECT * FROM cart_summary WHERE user_id = $1',
            [req.user.id]
        );

        res.json({
            success: true,
            message: 'Cart updated',
            item: result.rows[0],
            summary: summaryResult.rows[0] || { total_items: 0, total_quantity: 0, total_price: 0 }
        });

    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Remove item from cart
app.delete('/api/cart/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            'DELETE FROM cart_items WHERE id = $1 AND user_id = $2 RETURNING *',
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        // Get updated cart summary
        const summaryResult = await pool.query(
            'SELECT * FROM cart_summary WHERE user_id = $1',
            [req.user.id]
        );

        res.json({
            success: true,
            message: 'Item removed from cart',
            summary: summaryResult.rows[0] || { total_items: 0, total_quantity: 0, total_price: 0 }
        });

    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Clear entire cart
app.delete('/api/cart', authenticateToken, async (req, res) => {
    try {
        await pool.query(
            'DELETE FROM cart_items WHERE user_id = $1',
            [req.user.id]
        );

        res.json({
            success: true,
            message: 'Cart cleared',
            summary: { total_items: 0, total_quantity: 0, total_price: 0 }
        });

    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'EcoMatch API is running',
        timestamp: new Date()
    });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`\n🌿 EcoMatch API Server`);
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`✅ Database: ${process.env.DB_NAME || 'ecomatch_db'}`);
    console.log(`\nAvailable endpoints:`);
    console.log(`  POST   /api/auth/register`);
    console.log(`  POST   /api/auth/login`);
    console.log(`  GET    /api/auth/me`);
    console.log(`  PUT    /api/auth/profile`);
    console.log(`  POST   /api/preferences`);
    console.log(`  GET    /api/preferences`);
    console.log(`  POST   /api/history`);
    console.log(`  GET    /api/history`);
    console.log(`  GET    /api/health\n`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    pool.end(() => {
        console.log('Database pool closed');
    });
});
