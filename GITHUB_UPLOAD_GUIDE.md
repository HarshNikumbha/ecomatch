# 🚀 GitHub Upload Guide - Step by Step

## ✅ You've Downloaded Git - Now Follow These Steps:

### **Step 1: Restart PowerShell**
After installing Git, you **MUST** restart PowerShell for it to recognize the `git` command.

1. Close all PowerShell windows
2. Open a **NEW** PowerShell window
3. Navigate to your project:
   ```powershell
   cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon
   ```

---

### **Step 2: Verify Git is Installed**
```powershell
git --version
```
You should see something like: `git version 2.43.0.windows.1`

If you still get "git is not recognized":
- Make sure you installed Git from: https://git-scm.com/download/win
- During installation, make sure "Git from the command line and also from 3rd-party software" was selected
- Restart your computer if needed

---

### **Step 3: Initialize Git Repository**
```powershell
git init
```
Expected output: `Initialized empty Git repository in ...`

---

### **Step 4: Configure Git (First Time Only)**
```powershell
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

---

### **Step 5: Add All Files**
```powershell
git add .
```
This stages all files for commit (except those in .gitignore)

---

### **Step 6: Create Initial Commit**
```powershell
git commit -m "Initial commit: EcoMatch - AI-Powered Eco-Friendly Product Recommendation System"
```

---

### **Step 7: Create GitHub Repository**

1. **Go to GitHub:** https://github.com/new
2. **Fill in details:**
   - Repository name: `ecomatch` (or any name you prefer)
   - Description: `AI-Powered Eco-Friendly Product Recommendation System`
   - Choose: **Public** (recommended for portfolio) or **Private**
   - **DO NOT** check "Initialize with README" (we already have one)
3. **Click "Create repository"**
4. **Copy the repository URL** shown on the next page
   - It will look like: `https://github.com/YOUR_USERNAME/ecomatch.git`

---

### **Step 8: Connect to GitHub**
Replace `YOUR_USERNAME` with your actual GitHub username:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/ecomatch.git
```

---

### **Step 9: Rename Branch to Main**
```powershell
git branch -M main
```

---

### **Step 10: Push to GitHub**
```powershell
git push -u origin main
```

You'll be prompted for your GitHub credentials:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your password)
  - Create token at: https://github.com/settings/tokens
  - Select scopes: `repo` (full control of private repositories)

---

### **Step 11: Verify Upload**

1. Go to your GitHub repository URL
2. You should see all your files!
3. Check that README.md displays correctly

---

## 🎯 **Quick Commands Summary**

After restarting PowerShell:

```powershell
# Navigate to project
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon

# Initialize git
git init

# Configure (first time only)
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add files
git add .

# Commit
git commit -m "Initial commit: EcoMatch - AI-Powered Eco-Friendly Product Recommendation System"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ecomatch.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## ✅ **What's Protected (Won't Upload)**

Thanks to `.gitignore`, these won't be uploaded:
- ❌ `backend/.env` (your database password and JWT secret)
- ❌ `backend/node_modules/` (dependencies - too large)
- ❌ `*.log` files
- ❌ System files (.DS_Store, Thumbs.db)

---

## 📝 **What WILL Upload**

✅ All your code files (.html, .css, .js)
✅ Backend server code
✅ Database schemas (.sql files)
✅ Documentation (.md files)
✅ `.env.example` (template without secrets)
✅ package.json (dependency list)

---

## 🆘 **Troubleshooting**

### **"git is not recognized"**
- Restart PowerShell
- Restart your computer
- Reinstall Git: https://git-scm.com/download/win

### **"Permission denied (publickey)"**
- Use HTTPS URL (not SSH)
- Use Personal Access Token instead of password

### **"Failed to push"**
- Make sure you created the GitHub repository first
- Check the remote URL: `git remote -v`
- Try: `git push -u origin main --force` (only if it's a new repo)

---

## 🎉 **After Upload**

Your project will be live at:
```
https://github.com/YOUR_USERNAME/ecomatch
```

You can share this link:
- ✅ On your resume
- ✅ In your portfolio
- ✅ With potential employers
- ✅ With your professors

---

**Ready? Restart PowerShell and run the commands!** 🚀
