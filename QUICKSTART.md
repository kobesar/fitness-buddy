# 🚀 Quick Start Guide for FlexSnap

Get FlexSnap running in 5 minutes!

## Option 1: Automatic Setup (Easiest)

Run this from the project root:

```bash
# Install all dependencies (backend + frontend)
npm run install:all
```

Then open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

Open your browser to `http://localhost:3000` and start tracking! 💪

## Option 2: Manual Setup

### Backend

```bash
cd backend
npm install
npm start
```

Backend runs on `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## First Time Using FlexSnap?

1. Open `http://localhost:3000` in your browser
2. Enter any username (no password needed!)
3. Click the **+** button to post your first activity
4. Add a photo of your workout (optional but recommended! 📸)
5. Check out the calendar view in your Profile to see streaks

## Testing the App

Try these things:
- Create a user and post an activity with a photo
- Post multiple activities on different days
- Check your streak counter
- Click on active days in the calendar
- Log out and create a new user to see the feed

## Troubleshooting

**Backend won't start?**
- Make sure port 5000 is not in use
- Check that you ran `npm install` in the backend folder

**Frontend won't start?**
- Make sure port 3000 is not in use
- Check that you ran `npm install` in the frontend folder

**Images not showing?**
- Ensure the backend is running
- Check that `/backend/uploads/` directory exists

**CORS errors?**
- Make sure backend is running on port 5000
- Frontend should proxy to backend automatically

## Production Build

### Frontend
```bash
cd frontend
npm run build
```

This creates a `dist/` folder with optimized static files ready for deployment.

## Need Help?

Check the main [README.md](README.md) for:
- Full deployment instructions
- API documentation
- Tech stack details
- Advanced configuration

---

Happy tracking! 💪🔥
