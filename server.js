require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const SESSION_SECRET = process.env.SESSION_SECRET;
if (!MONGODB_URI) throw new Error('MONGODB_URI must be configured before startup.');
if (!SESSION_SECRET) throw new Error('SESSION_SECRET must be configured before startup.');

// ─── DB Connection ───────────────────────────────────────────────────────────
const databaseReady = mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => { console.error('❌ MongoDB Error:', err); throw err; });

// ─── View Engine ─────────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' }
}));

app.use(flash());

// Make flash & session available in all views
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.admin = req.session.admin || null;
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/', require('./routes/front'));
app.use('/admin', require('./routes/admin'));

// ─── 404 ─────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('404');
});

// ─── Start ───────────────────────────────────────────────────────────────────
databaseReady.then(() => {
  app.listen(PORT, () => console.log(`🚀 LeatherCo running at http://localhost:${PORT}`));
}).catch(() => console.error('Server startup aborted because MongoDB is unavailable.'));
