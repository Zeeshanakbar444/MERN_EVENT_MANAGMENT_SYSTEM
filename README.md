# Event Management System - MERN Stack

A full-featured event management web application built with MongoDB, Express.js, React, and Node.js.

## 🚀 Features

- **User Authentication**: JWT-based login/register system
- **Event Management**: Create, read, update, and delete events
- **Event Discovery**: Search and filter events by category, date, or location
- **RSVP System**: Register for events and track attendees
- **Image Upload**: Cloudinary integration for event images
- **Admin Panel**: Manage users and events
- **Responsive Design**: Modern UI with Tailwind CSS and Framer Motion animations
- **Pagination**: Efficient event listing with pagination

## 📁 Project Structure

```
.
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   └── adminController.js
│   ├── middlewares/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Event.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   └── adminRoutes.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── EventCard.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── AdminRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── EventDetails.jsx
    │   │   ├── CreateEvent.jsx
    │   │   ├── EditEvent.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Dashboard.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for image uploads)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eventmanagement
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

4. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Events
- `GET /api/events` - Get all events (with filters: search, category, location, date, page, limit)
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Protected)
- `PUT /api/events/:id` - Update event (Protected - Owner/Admin only)
- `DELETE /api/events/:id` - Delete event (Protected - Owner/Admin only)
- `POST /api/events/:id/register` - Register for event (Protected)
- `DELETE /api/events/:id/register` - Cancel registration (Protected)

### Admin
- `GET /api/admin/users` - Get all users (Admin only)
- `GET /api/admin/events` - Get all events (Admin only)
- `PUT /api/admin/users/:id` - Update user role (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)

## 🎨 Tech Stack

### Backend
- **Express.js** - Web framework
- **MongoDB + Mongoose** - Database and ODM
- **JWT** - Authentication
- **Cloudinary** - Image upload and storage
- **Multer** - File upload handling
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Toastify** - Notifications
- **date-fns** - Date formatting

## 🔐 Authentication

The app uses JWT (JSON Web Tokens) for authentication. Tokens are stored in localStorage and sent with each request via the Authorization header.

## 📸 Image Upload

Event images are uploaded to Cloudinary. Make sure to configure your Cloudinary credentials in the backend `.env` file.

## 👤 User Roles

- **User**: Can create events, register for events, edit/delete their own events
- **Admin**: Can manage all users and events, access admin dashboard

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible
3. Deploy to platforms like Heroku, Railway, or Render

### Frontend Deployment
1. Build the production bundle:
```bash
npm run build
```
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or GitHub Pages

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, email your-email@example.com or create an issue in the repository.

