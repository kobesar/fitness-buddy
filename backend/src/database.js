const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'flexsnap.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database tables
function initDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Activities table
  db.exec(`
    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      username TEXT NOT NULL,
      activity_type TEXT NOT NULL,
      duration INTEGER NOT NULL,
      notes TEXT,
      photo_path TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      activity_date DATE NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Create index for faster queries
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_activities_user_date
    ON activities(user_id, activity_date DESC)
  `);

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_activities_created
    ON activities(created_at DESC)
  `);

  console.log('Database initialized successfully');
}

// User operations
const userOps = {
  create: db.prepare('INSERT INTO users (username) VALUES (?)'),
  findByUsername: db.prepare('SELECT * FROM users WHERE username = ?'),
  getById: db.prepare('SELECT * FROM users WHERE id = ?'),
};

// Activity operations
const activityOps = {
  create: db.prepare(`
    INSERT INTO activities (user_id, username, activity_type, duration, notes, photo_path, activity_date)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  getAll: db.prepare(`
    SELECT * FROM activities
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `),
  getByUserId: db.prepare(`
    SELECT * FROM activities
    WHERE user_id = ?
    ORDER BY activity_date DESC, created_at DESC
  `),
  getByUserAndDate: db.prepare(`
    SELECT * FROM activities
    WHERE user_id = ? AND activity_date = ?
    ORDER BY created_at DESC
  `),
  getActiveDates: db.prepare(`
    SELECT DISTINCT activity_date
    FROM activities
    WHERE user_id = ? AND activity_date >= ? AND activity_date <= ?
    ORDER BY activity_date
  `),
};

module.exports = {
  db,
  initDatabase,
  userOps,
  activityOps,
};
