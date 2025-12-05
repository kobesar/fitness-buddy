# 🚂 Railway Deployment Guide for FlexSnap

Complete step-by-step guide to deploy FlexSnap on Railway.

## Prerequisites

- Railway account (sign up at [railway.app](https://railway.app))
- GitHub repository with your code

## Option 1: Deploy via Railway Dashboard (Recommended)

### Step 1: Deploy the Backend

1. Go to [railway.app](https://railway.app) and click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Select your `fitness-buddy` repository
4. Railway will detect it's a monorepo. Click **"Add variables"** first:
   - Click **"Configure"** or **"Variables"**
   - Add: `ROOT` = `backend` (this tells Railway to deploy from the backend folder)
   - Add: `NODE_ENV` = `production`
5. Click **"Deploy"**
6. Wait for deployment to complete
7. Click on your service → **"Settings"** → Copy the **"Public Domain"** URL (e.g., `https://your-app.up.railway.app`)
8. **IMPORTANT**: Add a volume for persistent storage:
   - Go to **"Settings"** → **"Volumes"**
   - Click **"Add Volume"**
   - Mount path: `/app/uploads`
   - Size: `1GB` (free tier allows up to 1GB)
   - This ensures your uploaded photos persist across deployments!

### Step 2: Deploy the Frontend

1. In Railway, click **"New"** → **"GitHub Repo"** (same repo)
2. Add environment variables:
   - `ROOT` = `frontend`
   - `VITE_API_URL` = `https://your-backend-url.up.railway.app` (use URL from Step 1)
3. Click **"Deploy"**
4. Once deployed, click **"Settings"** → Get your frontend **"Public Domain"**

### Step 3: Update Backend CORS

1. Go to your backend service in Railway
2. Click **"Variables"**
3. Add a new variable:
   - `FRONTEND_URL` = `https://your-frontend-url.up.railway.app`

Now update your backend code to use this:

```javascript
// backend/src/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Step 4: Test Your App

Open your frontend URL and test:
- Login with a username
- Post an activity with a photo
- Check the feed
- View your profile and calendar

## Option 2: Deploy via Railway CLI

### Install Railway CLI

```bash
npm install -g @railway/cli
```

### Login

```bash
railway login
```

### Deploy Backend

```bash
cd backend
railway init
railway up
railway variables set NODE_ENV=production
railway domain
```

Save the domain URL for the next step.

### Deploy Frontend

```bash
cd ../frontend
railway init
railway up
railway variables set VITE_API_URL=https://your-backend-url.up.railway.app
railway domain
```

## Important Configuration Files

I've added `railway.json` files to both backend and frontend folders:

### Backend (`backend/railway.json`)
```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install"
  },
  "deploy": {
    "startCommand": "node src/server.js"
  }
}
```

### Frontend (`frontend/railway.json`)
```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install && npm run build"
  },
  "deploy": {
    "startCommand": "npm run preview -- --host 0.0.0.0 --port $PORT"
  }
}
```

## Troubleshooting

### Error: "No start command was found"

**Solution**: Make sure you've set the `ROOT` variable correctly:
- Backend: `ROOT=backend`
- Frontend: `ROOT=frontend`

Or deploy each folder as a separate Railway project.

### Error: "Cannot find module"

**Solution**: Delete the deployment and redeploy. Make sure `package.json` is in the correct directory.

### Images not persisting after redeployment

**Solution**: Add a Railway Volume (see Step 1, point 8 above)

### CORS errors

**Solution**: Make sure your backend has the frontend URL in CORS configuration:

```javascript
// backend/src/server.js
const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL,
  'https://your-frontend-url.up.railway.app'
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
```

### Database keeps resetting

**Solution**: Add a Railway Volume for the database:
- Mount path: `/app` (this preserves `flexsnap.db`)

## Using Railway's Database Services (Optional Upgrade)

For better persistence, consider using Railway's PostgreSQL:

1. Add PostgreSQL to your project
2. Update backend to use PostgreSQL instead of SQLite
3. Railway will auto-inject `DATABASE_URL`

## Environment Variables Reference

### Backend
- `NODE_ENV=production`
- `PORT` (auto-set by Railway)
- `FRONTEND_URL` (your frontend domain)

### Frontend
- `VITE_API_URL` (your backend domain)

## Cost Estimate

Railway free tier includes:
- $5 of usage per month
- 500 hours of execution
- 1GB storage
- Perfect for hobby projects!

After free tier, you pay only for what you use.

## Need Help?

- Railway Docs: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- Check Railway logs in the dashboard for error details

---

Happy deploying! 🚂💪
