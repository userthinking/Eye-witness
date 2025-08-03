# EyeWitness - Crime Reporting Application

A full-stack web application for reporting and tracking crimes with user authentication and image upload capabilities.

## 🐛 Bugs Fixed

### Backend Issues:
1. **Missing slug field in Post model** - Added slug field with auto-generation
2. **Inconsistent field names** - Fixed user model field mapping (firstname/lastname)
3. **Missing JWT_SECRET environment variable** - Added proper JWT configuration
4. **Incorrect upload directory path** - Fixed upload middleware to use correct path
5. **Missing delete post endpoint** - Added DELETE route for posts
6. **Inconsistent API responses** - Standardized response formats

### Frontend Issues:
1. **Incorrect API calls** - Fixed to use credentials instead of Authorization headers
2. **Missing slug-based routing** - Updated all components to use slugs instead of _id
3. **Inconsistent user data handling** - Fixed user authentication flow
4. **Missing error handling** - Added proper error handling and loading states
5. **Hardcoded API URLs** - Replaced with environment variables

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. **Navigate to the API directory:**
   ```bash
   cd api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the `api` directory with:
   ```env
   MONGO_URI=mongodb://localhost:27017/eyewitness
   JWT_SECRET=your-super-secret-jwt-key-here
   PORT=8080
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to the client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the `client` directory with:
   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
EyeWitness-main/
├── api/                    # Backend server
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── middleware/    # Auth and upload middleware
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   └── server.js      # Express server
│   └── uploads/           # Image uploads directory
└── client/                # Frontend React app
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── Pages/         # Page components
    │   ├── store/         # Redux store
    │   └── main.jsx       # App entry point
    └── public/            # Static assets
```

## 🔧 Key Features

- **User Authentication**: Sign up, login, logout with JWT tokens
- **Crime Reporting**: Create, edit, delete crime reports
- **Image Upload**: Upload crime scene images
- **User Dashboard**: View all posts and user-specific posts
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Technologies Used

### Backend:
- Node.js & Express
- MongoDB & Mongoose
- JWT for authentication
- Multer for file uploads
- bcrypt for password hashing

### Frontend:
- React 18
- Redux Toolkit for state management
- React Router for navigation
- React Hook Form for form handling
- Tailwind CSS for styling
- Vite for build tooling

## 🔐 Authentication Flow

1. User signs up/logs in
2. Server creates JWT token and sets it as HTTP-only cookie
3. Client makes authenticated requests with credentials
4. Server validates token on protected routes

## 📝 API Endpoints

### Authentication:
- `POST /api/signup` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/me` - Get current user

### Posts:
- `GET /api/posts` - Get all posts (authenticated)
- `GET /api/all-posts` - Get user's posts (authenticated)
- `GET /api/post/:slug` - Get single post
- `POST /api/add-post` - Create new post (authenticated)
- `PUT /api/edit-post/:slug` - Edit post (authenticated)
- `DELETE /api/post/:slug` - Delete post (authenticated)

## 🚨 Important Notes

1. **Environment Variables**: Make sure to set up all required environment variables
2. **MongoDB**: Ensure MongoDB is running and accessible
3. **CORS**: Frontend URL is configured in backend CORS settings
4. **File Uploads**: Images are stored in the `api/uploads` directory
5. **JWT Secret**: Use a strong, unique JWT secret in production

## 🐛 Common Issues & Solutions

1. **Database Connection Failed**: Check MongoDB URI and ensure MongoDB is running
2. **CORS Errors**: Verify FRONTEND_URL in backend .env matches your frontend URL
3. **Image Upload Issues**: Ensure uploads directory exists and has write permissions
4. **Authentication Errors**: Check JWT_SECRET is set and consistent

## 📄 License

This project is for educational purposes. Please ensure compliance with local laws when using for crime reporting. 