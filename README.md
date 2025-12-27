# 🌿 EcoMatch - AI-Powered Eco-Friendly Product Recommendation System

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-12+-blue.svg)](https://www.postgresql.org/)

An intelligent web application that helps users discover eco-friendly products tailored to their sustainability values, budget, and lifestyle preferences using AI-powered recommendation algorithms.

![EcoMatch Homepage](https://via.placeholder.com/800x400/10b981/ffffff?text=EcoMatch+Homepage)

---

## ✨ Features

### 🤖 **AI-Powered Recommendations**
- Content-based filtering algorithm
- Multi-criteria decision making (MCDM)
- Personalized match scoring (0-99%)
- Lifestyle-based adjustments

### 🛒 **E-Commerce Functionality**
- Shopping cart with database persistence
- Product detail views
- Quantity management
- Real-time cart updates

### 🔐 **User Authentication**
- Secure JWT-based authentication
- Password hashing with bcrypt
- User preferences storage
- Search history tracking

### 📊 **Smart Features**
- Budget optimization
- Sustainability priority matching
- Category filtering
- Responsive design

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ecomatch.git
   cd ecomatch
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Set up PostgreSQL database**
   ```bash
   # Create database
   createdb ecomatch_db
   
   # Run schema
   psql -U postgres -d ecomatch_db -f database/complete_schema.sql
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials and JWT secret
   ```

5. **Start the backend server**
   ```bash
   npm start
   ```

6. **Open the frontend**
   ```bash
   # In a new terminal, from project root
   python -m http.server 5500
   # Or simply open index.html in your browser
   ```

7. **Access the application**
   - Frontend: `http://localhost:5500`
   - Backend API: `http://localhost:3000`

---

## 📁 Project Structure

```
ecomatch/
├── index.html              # Main HTML file
├── index.css               # Stylesheet
├── script.js               # Main JavaScript
├── auth.js                 # Authentication client
├── cart.js                 # Shopping cart client
├── backend/
│   ├── server.js           # Express server
│   ├── package.json        # Dependencies
│   ├── .env.example        # Environment template
│   └── database/
│       ├── complete_schema.sql  # Complete database schema
│       └── cart_schema.sql      # Cart table schema
├── METHODOLOGY.md          # Technical methodology
├── AI_ML_LOGIC.md         # AI/ML explanation
├── SCREENSHOTS.md         # Screenshot documentation
└── README.md              # This file
```

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Modern styling (Flexbox, Grid, CSS Variables)
- **JavaScript (ES6+)** - Dynamic functionality
- **Fetch API** - Asynchronous data fetching

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **JWT** - Authentication
- **bcrypt** - Password hashing

---

## 🤖 AI/ML Algorithm

### Content-Based Filtering
Matches products with user preferences based on sustainability features:
- Carbon Neutral
- Recyclable Packaging
- Organic Materials
- Biodegradable
- Fair Trade
- Zero Waste

### Scoring Formula
```
Final_Score = Base_Score + (Priority_Matches × 2) + Lifestyle_Bonus
```

### Complexity
- **Time:** O(n log n)
- **Space:** O(n)

See [AI_ML_LOGIC.md](AI_ML_LOGIC.md) for detailed explanation.

---

## 📊 Database Schema

### Tables
- `users` - User accounts
- `user_preferences` - Saved preferences
- `search_history` - Search logs
- `cart_items` - Shopping cart
- `favorite_products` - User favorites

### Views
- `cart_summary` - Aggregated cart data
- `user_statistics` - User activity metrics

---

## 🔒 Security

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ SQL injection prevention (parameterized queries)
- ✅ CORS configuration
- ✅ Environment variable protection

---

## 📸 Screenshots

See [SCREENSHOTS.md](SCREENSHOTS.md) for detailed screenshots of all features.

---

## 🧪 Testing

### Manual Testing
1. Register a new account
2. Fill recommendation form
3. View product recommendations
4. Add items to cart
5. Verify cart persistence

### API Testing
```bash
# Health check
curl http://localhost:3000/api/health

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'
```

---

## 📚 Documentation

- [METHODOLOGY.md](METHODOLOGY.md) - Technical methodology and approach
- [AI_ML_LOGIC.md](AI_ML_LOGIC.md) - AI/ML algorithm explanation
- [CART_FEATURE.md](CART_FEATURE.md) - Shopping cart feature guide
- [SCREENSHOTS.md](SCREENSHOTS.md) - Application screenshots

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Eco-friendly product data curated for educational purposes
- Inspired by sustainable e-commerce platforms
- Built as a college project demonstrating full-stack development

---

## 🔮 Future Enhancements

- [ ] Collaborative filtering (learn from user behavior)
- [ ] Machine learning model training
- [ ] Real-time product discovery via APIs
- [ ] Payment gateway integration
- [ ] Order management system
- [ ] Product reviews and ratings
- [ ] Mobile app (React Native)

---

**Made with 💚 for a sustainable future**
