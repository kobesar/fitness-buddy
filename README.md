# 💪 FlexSnap - Fitness Activity Tracker

A full-stack fitness tracking web app where users can share their workouts with photos, track streaks, and stay motivated! Built with React, Node.js, Express, and SQLite.

## ✨ Features

- 🔐 **Simple Login** - Username-based authentication (no password needed)
- 📸 **Photo Uploads** - Share workout photos with your activities
- 📱 **Instagram-Style Feed** - View recent activities from all users with photos prominently displayed
- 📅 **Calendar View** - Visual calendar showing active workout days
- 🔥 **Streak Tracking** - Monitor current and longest workout streaks
- 📊 **Activity Details** - Click on calendar dates to see detailed workout info
- 📱 **Mobile Responsive** - Works great on all device sizes

## 🏗️ Project Structure

```
fitness-buddy/
├── backend/              # Node.js/Express API
│   ├── src/
│   │   ├── server.js    # Main server file
│   │   ├── database.js  # SQLite database setup
│   │   └── streaks.js   # Streak calculation logic
│   ├── uploads/         # Uploaded images storage
│   └── package.json
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── utils/       # API utilities
│   │   └── main.jsx     # App entry point
│   └── package.json
└── README.md
```

## 🚀 Getting Started Locally

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```bash
cp .env.example .env
```

4. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Access the App

Open your browser and navigate to `http://localhost:3000`

## 📝 API Endpoints

### User Endpoints
- `POST /api/login` - Login or create user
- `GET /api/users/:userId/activities` - Get user's activities
- `GET /api/users/:userId/summary` - Get user summary (calendar & streaks)
- `GET /api/users/:userId/activities/date/:date` - Get activities for specific date

### Activity Endpoints
- `POST /api/activities` - Create new activity (with photo upload)
- `GET /api/activities` - Get activity feed (paginated)

## 🌐 Deployment

### Deploy to Render

#### Backend Deployment

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `NODE_ENV=production`
     - `PORT=5000` (optional, Render sets this automatically)

4. Add a persistent disk:
   - Mount path: `/opt/render/project/src/backend`
   - This preserves the SQLite database and uploads folder

#### Frontend Deployment

1. Create a new Static Site on Render
2. Connect your GitHub repository
3. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

4. Update frontend API calls:
   - In `frontend/src/utils/api.js`, update `API_BASE` to your backend URL
   - Or set environment variable `VITE_API_URL`

### Deploy to Railway

**⚠️ Important: Railway requires specific configuration for monorepos.**

See the complete step-by-step guide: **[RAILWAY_DEPLOYMENT.md](RAILWAY_DEPLOYMENT.md)**

Quick summary:
1. Deploy backend and frontend as separate Railway services
2. Set `ROOT=backend` for backend service, `ROOT=frontend` for frontend
3. Add persistent volumes for uploads and database
4. Configure environment variables (FRONTEND_URL, VITE_API_URL)

Configuration files included:
- `backend/railway.json` and `backend/nixpacks.toml`
- `frontend/railway.json` and `frontend/nixpacks.toml`

### Deploy to Fly.io

1. Install Fly CLI: https://fly.io/docs/hands-on/install-flyctl/

2. Create `fly.toml` files for backend and frontend

3. Deploy:
```bash
cd backend
fly launch
fly deploy

cd ../frontend
fly launch
fly deploy
```

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **better-sqlite3** - Database
- **Multer** - File uploads
- **CORS** - Cross-origin requests

## 📸 Photo Upload Details

- **Max file size**: 5MB
- **Allowed formats**: JPEG, PNG, GIF, WebP
- **Storage**: Local filesystem in `/backend/uploads/`
- **Validation**: File type and size checks on upload

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
```

### Frontend Environment Variables

For production, update the API base URL in `frontend/src/utils/api.js` or use Vite environment variables:

```env
VITE_API_URL=https://your-backend-url.com
```

## 🐛 Troubleshooting

### Issue: Images not loading
- Ensure the backend `/uploads` directory exists and has write permissions
- Check that the backend server is serving static files from `/uploads`
- Verify the photo paths in the database are correct

### Issue: Database locked error
- This can happen with SQLite in high-concurrency scenarios
- Consider upgrading to PostgreSQL for production if needed

### Issue: CORS errors
- Ensure the backend CORS configuration allows your frontend domain
- Update `cors()` configuration in `backend/src/server.js`

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 🎯 Future Enhancements

- [ ] User profiles with avatars
- [ ] Comments on activities
- [ ] Like/reaction system
- [ ] Activity categories and filters
- [ ] Export workout data
- [ ] Integration with fitness trackers
- [ ] Social features (follow users, private accounts)
- [ ] Challenges and goals

---

Built with 💪 and lots of ☕
