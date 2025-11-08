# Quick Setup Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (optional, for image uploads)

## Step-by-Step Setup

### 1. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/eventmanagement
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

   **Note:** If you don't have Cloudinary, you can leave those fields empty. The app will still work but image uploads won't function.

4. **Start MongoDB:**
   - If using local MongoDB: Make sure MongoDB is running
   - If using MongoDB Atlas: Use your connection string in `MONGODB_URI`

5. **Start the server:**
   ```bash
   npm run dev
   ```

   The backend should now be running on `http://localhost:5000`

### 2. Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend should now be running on `http://localhost:3000`

### 3. First Admin User

To create an admin user, you can either:

**Option A: Use MongoDB directly:**
1. Connect to your MongoDB database
2. Find a user in the `users` collection
3. Update their `role` field to `"admin"`

**Option B: Modify the User model temporarily:**
1. In `backend/models/User.js`, change the default role to `'admin'`
2. Register a new user
3. Change it back to `'user'`

## Testing the Application

1. **Register a new user** at `http://localhost:3000/register`
2. **Login** at `http://localhost:3000/login`
3. **Create an event** by clicking "Create Event" in the navbar
4. **Browse events** on the home page
5. **Register for events** by clicking on an event and clicking "Register for Event"

## Troubleshooting

### Backend Issues

- **MongoDB Connection Error:** Make sure MongoDB is running and the connection string is correct
- **Port Already in Use:** Change the PORT in `.env` file
- **JWT Error:** Make sure JWT_SECRET is set in `.env`

### Frontend Issues

- **API Connection Error:** Make sure the backend is running on port 5000
- **CORS Error:** Check that CORS is enabled in the backend (it should be by default)

### Image Upload Issues

- **Cloudinary Error:** Make sure your Cloudinary credentials are correct in the backend `.env`
- **No Image Upload:** If Cloudinary is not configured, image uploads will not work, but the rest of the app will function normally

## Production Deployment

### Backend
1. Set all environment variables on your hosting platform
2. Ensure MongoDB is accessible
3. Deploy to platforms like Heroku, Railway, or Render

### Frontend
1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Update the API URL in your production environment
3. Deploy the `dist` folder to Vercel, Netlify, or similar

## Need Help?

Check the main README.md for more detailed information about the project structure and API endpoints.

