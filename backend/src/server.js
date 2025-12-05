require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { initDatabase, userOps, activityOps } = require('./database');
const { calculateStreaks } = require('./streaks');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Initialize database
initDatabase();

// Middleware
const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);

    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins in development
    }
  },
  credentials: true
}));

app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'activity-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: fileFilter
});

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'FlexSnap API is running' });
});

// User login (create user if doesn't exist)
app.post('/api/login', (req, res) => {
  try {
    const { username } = req.body;

    if (!username || username.trim().length === 0) {
      return res.status(400).json({ error: 'Username is required' });
    }

    const trimmedUsername = username.trim();

    if (trimmedUsername.length < 3) {
      return res.status(400).json({ error: 'Username must be at least 3 characters' });
    }

    // Check if user exists
    let user = userOps.findByUsername.get(trimmedUsername);

    if (!user) {
      // Create new user
      const result = userOps.create.run(trimmedUsername);
      user = userOps.getById.get(result.lastInsertRowid);
    }

    res.json({
      user: {
        id: user.id,
        username: user.username,
        created_at: user.created_at
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Post new activity
app.post('/api/activities', upload.single('photo'), (req, res) => {
  try {
    const { userId, username, activityType, duration, notes, activityDate } = req.body;

    if (!userId || !username || !activityType || !duration || !activityDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

    const result = activityOps.create.run(
      parseInt(userId),
      username,
      activityType,
      parseInt(duration),
      notes || null,
      photoPath,
      activityDate
    );

    const newActivity = {
      id: result.lastInsertRowid,
      user_id: parseInt(userId),
      username,
      activity_type: activityType,
      duration: parseInt(duration),
      notes: notes || null,
      photo_path: photoPath,
      activity_date: activityDate,
      created_at: new Date().toISOString()
    };

    res.status(201).json({ activity: newActivity });
  } catch (error) {
    console.error('Create activity error:', error);
    res.status(500).json({ error: 'Failed to create activity' });
  }
});

// Get activity feed (all activities, paginated)
app.get('/api/activities', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    const activities = activityOps.getAll.all(limit, offset);

    res.json({ activities });
  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// Get user-specific activities
app.get('/api/users/:userId/activities', (req, res) => {
  try {
    const { userId } = req.params;
    const activities = activityOps.getByUserId.all(parseInt(userId));

    res.json({ activities });
  } catch (error) {
    console.error('Get user activities error:', error);
    res.status(500).json({ error: 'Failed to fetch user activities' });
  }
});

// Get user summary (calendar data and streaks)
app.get('/api/users/:userId/summary', (req, res) => {
  try {
    const { userId } = req.params;
    const { year, month } = req.query;

    const currentYear = year ? parseInt(year) : new Date().getFullYear();
    const currentMonth = month ? parseInt(month) : new Date().getMonth() + 1;

    // Get first and last day of the month
    const firstDay = `${currentYear}-${String(currentMonth).padStart(2, '0')}-01`;
    const lastDay = new Date(currentYear, currentMonth, 0);
    const lastDayStr = `${currentYear}-${String(currentMonth).padStart(2, '0')}-${String(lastDay.getDate()).padStart(2, '0')}`;

    // Get active dates for the month
    const activeDates = activityOps.getActiveDates.all(
      parseInt(userId),
      firstDay,
      lastDayStr
    );

    // Get all activities for streak calculation
    const allActivities = activityOps.getByUserId.all(parseInt(userId));
    const allDates = [...new Set(allActivities.map(a => a.activity_date))];

    const streaks = calculateStreaks(allDates);

    res.json({
      activeDates: activeDates.map(row => row.activity_date),
      currentStreak: streaks.currentStreak,
      longestStreak: streaks.longestStreak
    });
  } catch (error) {
    console.error('Get user summary error:', error);
    res.status(500).json({ error: 'Failed to fetch user summary' });
  }
});

// Get activities for a specific date
app.get('/api/users/:userId/activities/date/:date', (req, res) => {
  try {
    const { userId, date } = req.params;
    const activities = activityOps.getByUserAndDate.all(parseInt(userId), date);

    res.json({ activities });
  } catch (error) {
    console.error('Get activities by date error:', error);
    res.status(500).json({ error: 'Failed to fetch activities for date' });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File is too large. Maximum size is 5MB.' });
    }
    return res.status(400).json({ error: error.message });
  }

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  next();
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 FlexSnap API running on port ${PORT}`);
  console.log(`📁 Uploads directory: ${uploadsDir}`);
});
