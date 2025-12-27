# 🔧 PostgreSQL Setup Guide for Windows

## Problem: "psql is not recognized"

PostgreSQL is installed but not in your system PATH.

---

## ✅ **Quick Solutions**

### **Option 1: Use Setup Scripts (Easiest)**

I've created helper scripts for you:

#### **Using Batch File (Double-click):**
```
C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend\setup-database.bat
```

Just double-click this file and enter your PostgreSQL password when prompted.

#### **Using PowerShell:**
```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend
.\setup-database.ps1
```

---

### **Option 2: Use Full Path**

Instead of `psql`, use the full path:

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database/schema.sql
```

---

### **Option 3: Add PostgreSQL to PATH (Permanent Fix)**

#### **Method A: Using PowerShell (Recommended)**

Run PowerShell as Administrator and execute:

```powershell
# Add PostgreSQL to PATH
$env:Path += ";C:\Program Files\PostgreSQL\18\bin"

# Make it permanent
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\PostgreSQL\18\bin", [EnvironmentVariableTarget]::Machine)
```

Then restart PowerShell and `psql` will work.

#### **Method B: Using GUI**

1. Press `Win + X` → Select "System"
2. Click "Advanced system settings"
3. Click "Environment Variables"
4. Under "System variables", find "Path"
5. Click "Edit"
6. Click "New"
7. Add: `C:\Program Files\PostgreSQL\18\bin`
8. Click "OK" on all windows
9. Restart PowerShell

---

## 🚀 **Complete Setup Steps**

### **Step 1: Setup Database (Choose One)**

**Option A: Double-click the batch file**
```
setup-database.bat
```

**Option B: Run PowerShell script**
```powershell
.\setup-database.ps1
```

**Option C: Manual commands**
```powershell
# Create database
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE ecomatch_db;"

# Setup schema
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database\schema.sql
```

### **Step 2: Create .env File**

```powershell
copy .env.example .env
notepad .env
```

Edit and add your PostgreSQL password:
```env
DB_PASSWORD=your_actual_password_here
```

### **Step 3: Install Dependencies**

```powershell
npm install
```

### **Step 4: Start Server**

```powershell
npm start
```

---

## 🧪 **Verify Database Setup**

### **Check if database exists:**

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -l
```

Look for `ecomatch_db` in the list.

### **Check tables:**

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "\dt"
```

You should see:
- users
- user_preferences
- search_history
- favorite_products

### **Check if server can connect:**

After starting the server with `npm start`, you should see:
```
✅ Database connected successfully
```

---

## 🔍 **Troubleshooting**

### **Problem: "Password authentication failed"**

**Solution:** Make sure you're using the correct PostgreSQL password that you set during installation.

### **Problem: "database 'ecomatch_db' does not exist"**

**Solution:** Create it first:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE ecomatch_db;"
```

### **Problem: "relation 'users' does not exist"**

**Solution:** Run the schema file:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database\schema.sql
```

### **Problem: "Cannot find module 'pg'"**

**Solution:** Install dependencies:
```powershell
npm install
```

---

## 📝 **Quick Reference Commands**

### **All commands with full path:**

```powershell
# Create database
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE ecomatch_db;"

# Setup schema
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database\schema.sql

# List databases
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -l

# Connect to database
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db

# Check tables
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "\dt"

# View users
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "SELECT * FROM users;"
```

---

## ✅ **Recommended Approach**

**For first-time setup:**

1. **Double-click** `setup-database.bat`
2. Enter your PostgreSQL password
3. Create `.env` file and add password
4. Run `npm install`
5. Run `npm start`

**Done!** Your database is ready.

---

## 🎯 **File Locations**

```
C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend\
├── setup-database.bat       ← Double-click this
├── setup-database.ps1       ← Or run this in PowerShell
├── database\schema.sql      ← Database schema
└── .env                     ← Create this with your password
```

---

## 💡 **Pro Tip**

After adding PostgreSQL to PATH, you can use short commands:

```powershell
psql -U postgres -d ecomatch_db
```

But until then, use the full path or the helper scripts!

---

**Your PostgreSQL is installed at:**
```
C:\Program Files\PostgreSQL\18\bin\psql.exe
```

**Use the helper scripts for easy setup!** 🚀
