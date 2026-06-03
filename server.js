const express = require('express');
const cors = require('cors');
const path = require('path');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database initialization
const DB_PATH = process.env.NODE_ENV === 'production'
  ? '/opt/render/project/src/disney-tv.db'
  : 'disney-tv.db';

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');

// Initialize database tables
async function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      source_type TEXT NOT NULL,
      duration INTEGER DEFAULT 0,
      thumbnail TEXT,
      category TEXT,
      tags TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS schedules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      media_id INTEGER NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT,
      day_of_week TEXT,
      repeat_mode TEXT DEFAULT 'once',
      priority INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      FOREIGN KEY (media_id) REFERENCES media(id)
    );

    CREATE TABLE IF NOT EXISTS ads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      type TEXT NOT NULL,
      placement TEXT DEFAULT 'pre-roll',
      duration INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Insert default settings
  const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  insertSetting.run('channel_name', 'Disney TV');
  insertSetting.run('autoplay', 'true');
  insertSetting.run('fallback_video', '');

  // Create default admin if not exists (username: admin, password: admin123)
  const adminExists = db.prepare('SELECT COUNT(*) as count FROM admins').get();
  
  if (adminExists.count === 0) {
    const defaultPassword = 'admin123';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);
    
    db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', hashedPassword);
    
    console.log('⚠️  DEFAULT ADMIN CREATED');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('   ⚠️  CHANGE PASSWORD IMMEDIATELY AFTER FIRST LOGIN!');
  }
}

initDatabase();

// Auth middleware
const { authenticateToken } = require('./middleware/auth');

// Routes
const authRoutes = require('./routes/auth')(db);
const mediaRoutes = require('./routes/media')(db, authenticateToken);
const scheduleRoutes = require('./routes/schedules')(db, authenticateToken);
const adsRoutes = require('./routes/ads')(db, authenticateToken);
const streamRoutes = require('./routes/stream')(db);
const settingsRoutes = require('./routes/settings')(db, authenticateToken);

app.use('/api/auth', authRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/ads', adsRoutes);
app.use('/api/stream', streamRoutes);
app.use('/api/settings', settingsRoutes);

// Scheduler service
const schedulerService = require('./services/scheduler')(db);
schedulerService.start();

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Disney TV server running on port ${PORT}`);
});

// Render recommends setting these to avoid connection resets
server.keepAliveTimeout = 120000;
server.headersTimeout = 120000;
