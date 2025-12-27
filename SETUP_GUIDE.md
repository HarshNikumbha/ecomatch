# 🚀 EcoMatch Complete Setup Guide - Step by Step

## Follow these steps exactly in order:

---

## ✅ **STEP 1: Setup Database**

### Option A: Using pgAdmin (Easiest - Visual Interface)

1. **Open pgAdmin** (search for it in Windows Start Menu)
2. **Connect to PostgreSQL** (enter your password)
3. **Right-click on "Databases"** → Select "Create" → "Database"
4. **Name:** `ecomatch_db`
5. **Click "Save"**

6. **Right-click on `ecomatch_db`** → Select "Query Tool"
7. **Open the schema file:**
   - Click "Open File" icon
   - Navigate to: `C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend\database\schema.sql`
   - Click "Open"
8. **Click the "Execute" button** (▶️ play icon)
9. **You should see:** "Query returned successfully"

✅ **Database setup complete!**

---

### Option B: Using Command Line (Alternative)

**Run this command and enter your password when prompted:**

```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend

# Create database
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE ecomatch_db;"

# Setup schema (enter password when asked)
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database\schema.sql
```

---

## ✅ **STEP 2: Create .env File**

```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend

# Copy the example file
copy .env.example .env

# Open in notepad
notepad .env
```

**Edit the file and change this line:**
```env
DB_PASSWORD=your_password_here
```

**Replace `your_password_here` with your actual PostgreSQL password!**

**Save and close Notepad.**

---

## ✅ **STEP 3: Install Node.js Dependencies**

```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend

npm install
```

**Wait for installation to complete.** You should see:
```
added 50 packages
```

---

## ✅ **STEP 4: Start the Backend Server**

```powershell
npm start
```

**You should see:**
```
🌿 EcoMatch API Server
✅ Server running on http://localhost:3000
✅ Database: ecomatch_db
✅ Database connected successfully at: [timestamp]
```

**✅ If you see this, your backend is working!**

**Keep this terminal window open!** The server needs to stay running.

---

## ✅ **STEP 5: Open Frontend**

**Open a NEW PowerShell window** (don't close the backend server!)

### Option A: Using Python (Recommended)

```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon

python -m http.server 5500
```

**Then open your browser to:**
```
http://localhost:5500
```

### Option B: Using VS Code Live Server

1. Open the project folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option C: Direct File (Simple but limited)

Just double-click:
```
C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\index.html
```

---

## ✅ **STEP 6: Test Authentication**

1. **Open the application** in your browser
2. **Click "Sign In"** button in the top navigation
3. **Click "Create one"** to switch to registration
4. **Fill in:**
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `test123`
5. **Click "Create Account"**

**You should see:**
- ✅ Success notification
- ✅ "Sign In" button changes to user menu with avatar
- ✅ Your name appears in the navigation

**🎉 If this works, everything is set up correctly!**

---

## 🧪 **Verify Everything Works**

### Test 1: Save Preferences
1. Fill out the recommendation form
2. Click "Find My Products"
3. ✅ Preferences are automatically saved to database

### Test 2: Load Preferences
1. Click your user menu (avatar/name)
2. Click "My Preferences"
3. ✅ Your saved preferences should load into the form

### Test 3: View History
1. Click your user menu
2. Click "Search History"
3. ✅ You should see your previous search

### Test 4: Sign Out
1. Click your user menu
2. Click "Sign Out"
3. ✅ You should be logged out

---

## 🐛 **Troubleshooting**

### Problem: "Database connection error"

**Check:**
1. Is PostgreSQL running? (Check Windows Services)
2. Is your password correct in `.env` file?
3. Does database `ecomatch_db` exist?

**Fix:**
```powershell
# Check if database exists
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -l
```

Look for `ecomatch_db` in the list.

---

### Problem: "Cannot find module 'express'"

**Fix:**
```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend
npm install
```

---

### Problem: "Port 3000 already in use"

**Fix:**
1. Close any other programs using port 3000
2. Or change the port in `.env`:
   ```env
   PORT=3001
   ```
3. And update `auth.js`:
   ```javascript
   const API_URL = 'http://localhost:3001/api';
   ```

---

### Problem: "Network error" in browser

**Check:**
1. Is backend server running? (Should show in terminal)
2. Is it running on port 3000?
3. Check browser console for errors (F12)

---

## 📋 **Quick Command Reference**

### Start Backend:
```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend
npm start
```

### Start Frontend:
```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon
python -m http.server 5500
```

### Check Database:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "\dt"
```

### View Users:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "SELECT * FROM users;"
```

---

## ✅ **Success Checklist**

- [ ] Database `ecomatch_db` created
- [ ] Schema tables created (users, user_preferences, search_history)
- [ ] `.env` file created with correct password
- [ ] Dependencies installed (`npm install`)
- [ ] Backend server starts without errors
- [ ] Frontend opens in browser
- [ ] Can register a new user
- [ ] Can login
- [ ] User menu appears
- [ ] Can save and load preferences
- [ ] Can view search history
- [ ] Can sign out

---

## 🎯 **What You Should Have Running**

**Terminal 1 (Backend):**
```
🌿 EcoMatch API Server
✅ Server running on http://localhost:3000
✅ Database connected successfully
```

**Terminal 2 (Frontend):**
```
Serving HTTP on :: port 5500 (http://[::]:5500/) ...
```

**Browser:**
```
http://localhost:5500
```

---

## 🆘 **Need Help?**

If you get stuck at any step:

1. **Check the error message** in the terminal
2. **Look at the troubleshooting section** above
3. **Make sure both backend and frontend are running**
4. **Check browser console** (F12) for frontend errors

---

## 🎉 **You're Done When:**

✅ Backend server is running
✅ Frontend is open in browser
✅ You can sign in/register
✅ User menu shows your name
✅ Preferences save and load
✅ Everything works smoothly

**Congratulations! Your full-stack EcoMatch application is ready!** 🌿🔐

---

**Current Status:**
- ✅ All files created
- ✅ Backend code ready
- ✅ Frontend code ready
- ⏳ **Next: Follow steps 1-6 above**
