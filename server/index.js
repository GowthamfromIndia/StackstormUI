const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 5000;

/* ---------------- Middleware ---------------- */

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  name: 'ankercloud.sid',
  secret: process.env.SESSION_SECRET || 'ankercloud-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'none',
    secure: false,
    maxAge: 24 * 60 * 60 * 1000
  }
}));


/* ---------------- MongoDB ---------------- */

const MONGODB_URI = process.env.MONGODB_URI ||
  'mongodb://admin:admin123@mongodb:27017/ankercloud?authSource=admin';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

/* ---------------- Models ---------------- */

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  email: String,
  password: String,
  role: { type: String, default: 'admin' }
});

const User = mongoose.model('User', userSchema);

/* ---------------- Auth Middleware ---------------- */

const requireAuth = (req, res, next) => {
  if (!req.session.userId)
    return res.status(401).json({ error: 'Unauthorized' });
  next();
};

/* ---------------- Routes ---------------- */

app.get('/health', (req, res) => {
  res.json({ mongo: mongoose.connection.readyState === 1 ? 'connected' : 'down' });
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;

  let user = await User.findOne({ username });

  if (!user && username === 'admin') {
    const hash = await bcrypt.hash(password, 10);
    user = await User.create({ username, password: hash });
  }

  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ error: 'Invalid credentials' });

  req.session.userId = user._id;
  res.json({ user: { username: user.username, role: user.role } });
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.session.userId).select('-password');
  res.json({ user });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ error: 'Logout failed' });

    res.clearCookie('ankercloud.sid', {
      path: '/',
      httpOnly: true,
      sameSite: 'none',
      secure: false
    });

    res.json({ success: true });
  });
});

