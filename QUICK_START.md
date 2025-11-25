# Quick Setup Guide - FSP Backend

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
# Copy example to .env
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# For local development:
MONGODB_URI=mongodb://localhost:27017/fsp-backend
JWT_SECRET=dev-secret-key-change-in-production
```

### 3. Ensure MongoDB is Running
```bash
# On Windows with MongoDB installed
mongod

# Or using MongoDB Atlas (update MONGODB_URI in .env)
```

### 4. Start Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

### 5. Test API
```bash
# Check if server is running
curl http://localhost:5000/api/health

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "full_name": "Test User",
    "role": "Learner"
  }'
```

---

## 📁 Project Structure

```
server/
├── models/              # Modular schema definitions
├── routes/              # API endpoints
├── middleware/          # Auth and other middleware
├── config/              # Database configuration
├── server.js            # Main server file
├── package.json         # Dependencies
└── .env                 # Environment variables (create from .env.example)
```

---

## 👥 Supported User Roles

1. **Learner** - Students/trainees
2. **Trainer** - Instructors
3. **TeachingAssistant** - TA support
4. **Manager** - Batch/program managers
5. **Admin** - System administrators

---

## 🔐 Authentication

All protected routes require JWT token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📚 Key API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get token
- `GET /api/auth/verify` - Verify current token
- `POST /api/auth/change-password` - Change password

### Other Routes (To be implemented)
- `/api/users` - User management
- `/api/batches` - Batch operations
- `/api/attendance` - Attendance tracking
- `/api/timetable` - Schedule management
- `/api/scores` - Performance tracking

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running
```bash
# On Windows
mongod

# On Mac
brew services start mongodb-community
```

### "Cannot find module" Error
```bash
# Reinstall dependencies
npm install
```

### JWT Token Expired
- Use `/api/auth/refresh-token` endpoint to get a new token
- Or re-login with credentials

---

## 📖 Full Documentation

See `REFACTORING_DOCS.md` for comprehensive documentation including:
- Detailed schema structures
- Authorization examples
- Database indexes
- Testing guide
- Best practices

---

## 💡 Next Steps

1. Update route handlers to use new User schema
2. Implement data validation
3. Add comprehensive error handling
4. Setup API documentation (Swagger)
5. Add unit and integration tests
6. Deploy to production environment

---

