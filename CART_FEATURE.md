# 🛒 Shopping Cart Feature - Setup & Usage Guide

## What's Been Added

A complete shopping cart system with database persistence!

---

## 🚀 Quick Setup

### Step 1: Add Cart Table to Database

Run this command in PowerShell:

```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database/cart_schema.sql
```

**Or manually in pgAdmin:**
1. Open pgAdmin
2. Connect to `ecomatch_db`
3. Open Query Tool
4. Open file: `backend/database/cart_schema.sql`
5. Execute (F5)

### Step 2: Restart Backend Server

```powershell
# Stop current server (Ctrl+C in the terminal where it's running)
# Then restart:
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend
npm start
```

### Step 3: Refresh Frontend

Just refresh your browser page (F5)

---

## ✨ Features

### 🛒 **Shopping Cart**
- ✅ **Floating Cart Button** - Always visible in bottom-right corner
- ✅ **Cart Badge** - Shows number of items in cart
- ✅ **Add to Cart** - From product detail modal
- ✅ **View Cart** - Click floating button
- ✅ **Update Quantity** - Increase/decrease with +/- buttons
- ✅ **Remove Items** - Delete individual items
- ✅ **Clear Cart** - Remove all items at once
- ✅ **Cart Summary** - Shows subtotal, shipping, and total
- ✅ **Database Sync** - Cart persists across sessions

### 💾 **Database Integration**
- Cart items saved to PostgreSQL
- Automatic quantity updates
- Persistent across login sessions
- User-specific carts

---

## 🎯 How to Use

### For Users:

1. **Sign In** (required for cart)
2. **Browse Products** - Fill out recommendation form
3. **Click "View Details"** on any product
4. **Click "Add to Cart"** button
5. **View Cart** - Click floating cart button (bottom-right)
6. **Manage Cart:**
   - Change quantity with +/- buttons
   - Remove items with X button
   - Clear entire cart
   - Proceed to checkout

### Cart Persists:
- ✅ Across page refreshes
- ✅ After signing out and back in
- ✅ On different devices (same account)

---

## 📊 Database Schema

### Cart Items Table:
```sql
cart_items
├── id (SERIAL PRIMARY KEY)
├── user_id (INTEGER, FK to users)
├── product_name (VARCHAR)
├── product_category (VARCHAR)
├── product_price (DECIMAL)
├── product_image (TEXT)
├── product_description (TEXT)
├── quantity (INTEGER)
└── added_at (TIMESTAMP)
```

### Cart Summary View:
```sql
cart_summary
├── user_id
├── total_items (count of unique products)
├── total_quantity (sum of all quantities)
└── total_price (total cost)
```

---

## 🔌 API Endpoints

### Get Cart:
```
GET /api/cart
Authorization: Bearer {token}
```

### Add to Cart:
```
POST /api/cart
Authorization: Bearer {token}
Body: {
  product_name, product_category, product_price,
  product_image, product_description, quantity
}
```

### Update Quantity:
```
PUT /api/cart/:id
Authorization: Bearer {token}
Body: { quantity }
```

### Remove Item:
```
DELETE /api/cart/:id
Authorization: Bearer {token}
```

### Clear Cart:
```
DELETE /api/cart
Authorization: Bearer {token}
```

---

## 🎨 UI Components

### Floating Cart Button:
- Fixed position (bottom-right)
- Green gradient background
- Cart icon with badge
- Hover animation (scale up)
- Badge shows item count

### Cart Modal:
- Large modal overlay
- Cart items list with images
- Quantity controls (+/-)
- Remove buttons
- Cart summary box
- Action buttons (Clear/Checkout)

### Cart Item Card:
- Product image (80x80px)
- Product name and category
- Unit price
- Quantity controls
- Total price
- Remove button

---

## 🧪 Testing

### Test Flow:

1. **Sign In:**
   - Email: test@example.com
   - Password: test123

2. **Add Products:**
   - Go to Dashboard
   - Fill form and click "Find My Products"
   - Click "View Details" on a product
   - Click "Add to Cart"
   - ✅ Success notification appears
   - ✅ Cart badge updates

3. **View Cart:**
   - Click floating cart button
   - ✅ See product in cart
   - ✅ See correct price and quantity

4. **Update Quantity:**
   - Click + button
   - ✅ Quantity increases
   - ✅ Total price updates

5. **Remove Item:**
   - Click X button
   - ✅ Item removed
   - ✅ Cart updates

6. **Test Persistence:**
   - Add items to cart
   - Sign out
   - Sign in again
   - Click cart button
   - ✅ Items still there!

---

## 📁 New Files Created

1. **`backend/database/cart_schema.sql`** - Cart database schema
2. **`cart.js`** - Frontend cart client and UI
3. **Updated `backend/server.js`** - Added cart API endpoints
4. **Updated `index.html`** - Added floating cart button
5. **Updated `index.css`** - Added cart styles

---

## 🔧 Troubleshooting

### Cart button not showing:
- Make sure `cart.js` is loaded
- Check browser console for errors
- Refresh the page

### Can't add to cart:
- Make sure you're signed in
- Check backend server is running
- Check browser console for errors

### Cart items not persisting:
- Make sure cart table exists in database
- Check database connection
- Verify user is authenticated

### "Sign In Required" message:
- This is normal if not logged in
- Cart requires authentication
- Sign in to use cart features

---

## 💡 Future Enhancements

### Easy Additions:
- [ ] Save for later feature
- [ ] Product favorites/wishlist
- [ ] Cart item notes
- [ ] Quantity limits
- [ ] Stock availability

### Advanced Features:
- [ ] Checkout process
- [ ] Payment integration (Stripe/PayPal)
- [ ] Order history
- [ ] Email notifications
- [ ] Discount codes/coupons
- [ ] Guest checkout
- [ ] Multiple shipping addresses

---

## 🎯 Key Features Summary

✅ **Floating cart button** with badge
✅ **Add to cart** from product details
✅ **View cart modal** with all items
✅ **Update quantities** with +/- buttons
✅ **Remove items** individually
✅ **Clear entire cart** option
✅ **Cart summary** with totals
✅ **Database persistence** for logged-in users
✅ **Responsive design** for mobile
✅ **Smooth animations** throughout
✅ **Real-time updates** after every action

---

## 📞 Quick Commands

### Add cart table:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -f database/cart_schema.sql
```

### Check cart table:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "\d cart_items"
```

### View cart data:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d ecomatch_db -c "SELECT * FROM cart_items;"
```

### Restart backend:
```powershell
cd C:\Users\ADMIN\.gemini\antigravity\playground\dark-lagoon\backend
npm start
```

---

## ✅ Setup Checklist

- [ ] Run `cart_schema.sql` to create cart table
- [ ] Restart backend server
- [ ] Refresh frontend in browser
- [ ] Sign in to test account
- [ ] Add product to cart
- [ ] View cart modal
- [ ] Test quantity update
- [ ] Test item removal
- [ ] Test cart persistence (sign out/in)

---

**Your shopping cart is ready to use!** 🛒✨

The cart syncs with your user account and persists across sessions!
