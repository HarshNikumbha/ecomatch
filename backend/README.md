# 🔐 EcoMatch Backend Setup Guide

## Complete PostgreSQL & Authentication Integration

---

## 📋 Prerequisites

Before starting, make sure you have installed:

- ✅ **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- ✅ **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- ✅ **npm** (comes with Node.js)

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Install PostgreSQL

**Windows:**
1. Download PostgreSQL installer from [postgresql.org](https://www.postgresql.org/download/windows/)
2. Run the installer
3. Remember the password you set for the `postgres` user
4. Default port is `5432` (keep it)

**Mac (using Homebrew):**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Step 2: Create Database

Open PostgreSQL command line:

**Windows:**
- Open "SQL Shell (psql)" from Start Menu
- Press Enter for default values
- Enter your postgres password

**Mac/Linux:**
```bash
psql -U postgres
```

Then run:
```sql
CREATE DATABASE ecomatch_db;
\c ecomatch_db
\q
```

### Step 3: Setup Database Schema

Navigate to the backend folder and run:

```bash
cd backend
psql -U postgres -d ecomatch_db -f database/schema.sql
```

Or manually:
```bash
psql -U postgres -d ecomatch_db
```

Then copy and paste the contents of `database/schema.sql`

### Step 4: Install Dependencies

```bash
cd backend
npm install
```

This will install:
- `express` - Web framework
- `pg` - PostgreSQL client
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables

### Step 5: Configure Environment

Create `.env` file in the `backend` folder:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
PORT=3000
NODE_ENV=development

DB_USER=postgres
DB_HOST=localhost
DB_NAME=ecomatch_db
DB_PASSWORD=your_actual_password_here
DB_PORT=5432

JWT_SECRET=change-this-to-a-random-secret-key-in-production

FRONTEND_URL=http://localhost:5500
```

**Important:** Replace `your_actual_password_here` with your PostgreSQL password!

### Step 6: Start the Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

You should see:
```
🌿 EcoMatch API Server
✅ Server running on http://localhost:3000
✅ Database: ecomatch_db
✅ Database connected successfully
```

---

## 🌐 Frontend Setup

### Step 1: Update API URL (if needed)

If your backend runs on a different port, edit `auth.js`:

```javascript
const API_URL = 'http://localhost:3000/api';  // Change port if needed
```

### Step 2: Serve Frontend

You can use any of these methods:

**Option A: Live Server (VS Code Extension)**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

**Option B: Python HTTP Server**
```bash
# In the project root (not backend folder)
python -m http.server 5500
```

**Option C: Node.js http-server**
```bash
npx http-server -p 5500
```

### Step 3: Open in Browser

Navigate to: `http://localhost:5500`

---

## 🧪 Testing the Authentication

### Test Registration

1. Click "Sign In" button in navigation
2. Click "Create one" to switch to registration
3. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
4. Click "Create Account"
5. You should see a success notification
6. The "Sign In" button should change to your user menu

### Test Login

1. Refresh the page (you'll be logged out)
2. Click "Sign In"
3. Enter:
   - Email: test@example.com
   - Password: test123
4. Click "Sign In"
5. You should be logged in with your user menu visible

### Test Features

1. **Save Preferences:**
   - Fill out the recommendation form
   - Click "Find My Products"
   - Your preferences are automatically saved

2. **Load Preferences:**
   - Click your user menu (avatar/name)
   - Click "My Preferences"
   - Your saved preferences will load into the form

3. **View History:**
   - Click your user menu
   - Click "Search History"
   - See all your previous searches

4. **Sign Out:**
   - Click your user menu
   - Click "Sign Out"
   - You'll be logged out and page will refresh

---

## 📊 Database Verification

### Check if tables were created:

```bash
psql -U postgres -d ecomatch_db
```

```sql
\dt
```

You should see:
- `users`
- `user_preferences`
- `search_history`
- `favorite_products`

### View registered users:

```sql
SELECT id, email, name, created_at FROM users;
```

### View user preferences:

```sql
SELECT * FROM user_preferences;
```

### View search history:

```sql
SELECT * FROM search_history ORDER BY created_at DESC LIMIT 10;
```

---

## 🔧 Troubleshooting

### Problem: "Database connection error"

**Solution:**
1. Make sure PostgreSQL is running:
   ```bash
   # Windows
   services.msc  # Look for "postgresql" service
   
   # Mac
   brew services list
   
   # Linux
   sudo systemctl status postgresql
   ```

2. Check your `.env` file has correct credentials
3. Test connection manually:
   ```bash
   psql -U postgres -d ecomatch_db
   ```

### Problem: "Port 3000 already in use"

**Solution:**
1. Change PORT in `.env` to 3001 or another port
2. Update `API_URL` in `auth.js` to match

### Problem: "CORS error in browser console"

**Solution:**
1. Make sure backend server is running
2. Check `FRONTEND_URL` in `.env` matches your frontend URL
3. Clear browser cache and reload

### Problem: "Cannot find module 'express'"

**Solution:**
```bash
cd backend
npm install
```

### Problem: "relation 'users' does not exist"

**Solution:**
Run the schema file again:
```bash
psql -U postgres -d ecomatch_db -f database/schema.sql
```

### Problem: "Invalid token" or "Token expired"

**Solution:**
1. Sign out and sign in again
2. Clear localStorage:
   ```javascript
   // In browser console:
   localStorage.clear();
   location.reload();
   ```

---

## 🔒 Security Best Practices

### For Development:
- ✅ Use `.env` for sensitive data
- ✅ Never commit `.env` to git
- ✅ Use strong JWT secret

### For Production:
- ✅ Use environment variables (not `.env` file)
- ✅ Enable HTTPS
- ✅ Use strong, random JWT secret (32+ characters)
- ✅ Set secure password requirements
- ✅ Implement rate limiting
- ✅ Add email verification
- ✅ Use prepared statements (already done with `pg`)
- ✅ Enable CORS only for your domain

---

## 📡 API Endpoints

### Authentication

**POST** `/api/auth/register`
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**POST** `/api/auth/login`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**GET** `/api/auth/me` (Protected)
- Headers: `Authorization: Bearer <token>`

### Preferences

**POST** `/api/preferences` (Protected)
```json
{
  "category": "personal-care",
  "budget": 50,
  "priorities": ["carbon-neutral", "recyclable"],
  "lifestyle": "minimalist"
}
```

**GET** `/api/preferences` (Protected)

### History

**POST** `/api/history` (Protected)
```json
{
  "category": "personal-care",
  "budget": 50,
  "priorities": ["carbon-neutral"],
  "lifestyle": "minimalist",
  "results_count": 6
}
```

**GET** `/api/history` (Protected)

---

## 🎯 Testing with Postman/Thunder Client

### 1. Register a User

```
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "test123",
  "name": "Test User"
}
```

### 2. Login

```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "test123"
}
```

Copy the `token` from the response.

### 3. Get Profile (Protected)

```
GET http://localhost:3000/api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 📦 Project Structure

```
dark-lagoon/
├── backend/
│   ├── database/
│   │   └── schema.sql          # Database schema
│   ├── .env                    # Environment variables (create this)
│   ├── .env.example            # Environment template
│   ├── package.json            # Dependencies
│   └── server.js               # Express server
├── index.html                  # Frontend HTML
├── index.css                   # Frontend styles
├── script.js                   # Frontend logic
├── auth.js                     # Authentication client
└── README.md                   # Documentation
```

---

## 🚀 Deployment

### Backend Deployment (Heroku)

1. Create `Procfile`:
```
web: node backend/server.js
```

2. Deploy:
```bash
heroku create ecomatch-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

### Backend Deployment (Railway)

1. Connect GitHub repository
2. Add PostgreSQL plugin
3. Set environment variables
4. Deploy automatically

### Frontend Deployment

- **GitHub Pages**: Static hosting
- **Netlify**: Drag and drop
- **Vercel**: One command deployment

---

## 📝 Environment Variables Explained

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `DB_USER` | PostgreSQL username | `postgres` |
| `DB_HOST` | Database host | `localhost` |
| `DB_NAME` | Database name | `ecomatch_db` |
| `DB_PASSWORD` | Database password | `your_password` |
| `DB_PORT` | Database port | `5432` |
| `JWT_SECRET` | Secret for JWT tokens | `random-secret-key` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5500` |

---

## ✅ Verification Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `ecomatch_db` created
- [ ] Schema tables created successfully
- [ ] Backend dependencies installed (`npm install`)
- [ ] `.env` file created with correct credentials
- [ ] Backend server starts without errors
- [ ] Frontend served (Live Server/http-server)
- [ ] Can register a new user
- [ ] Can login with registered user
- [ ] User menu appears after login
- [ ] Can save and load preferences
- [ ] Can view search history
- [ ] Can sign out successfully

---

## 🎓 Next Steps

### Enhance Authentication:
- [ ] Add email verification
- [ ] Implement password reset
- [ ] Add OAuth (Google, Facebook)
- [ ] Implement 2FA

### Add Features:
- [ ] Favorite products
- [ ] Product reviews
- [ ] User profiles with avatars
- [ ] Social sharing
- [ ] Email notifications

### Improve Security:
- [ ] Rate limiting
- [ ] Input sanitization
- [ ] CSRF protection
- [ ] Session management

---

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check server logs for errors
4. Check browser console for frontend errors
5. Verify database connection

---

<div align="center">

**🎉 Authentication System Ready!**

Your EcoMatch application now has:
- ✅ User registration & login
- ✅ JWT authentication
- ✅ PostgreSQL database
- ✅ Saved preferences
- ✅ Search history
- ✅ Protected routes

**Made with 🔐 for secure, sustainable living**

</div>
