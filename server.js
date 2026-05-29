const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// SQLite Database
const db = new sqlite3.Database('./quickbook.db');

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullname TEXT, email TEXT UNIQUE, mobile TEXT,
    dob TEXT, password TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mode TEXT, pickup TEXT, dropoff TEXT, seat TEXT,
    class TEXT, adults INTEGER, children INTEGER, infants INTEGER
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS stays (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location TEXT, type TEXT, roomType TEXT, price INTEGER
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS customer_service (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT, email TEXT, subject TEXT, message TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS group_travel (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT, phone TEXT, date TEXT, destination TEXT, members INTEGER
  )`);
});

// Signup
app.post('/signup', (req, res) => {
  const { fullname, email, mobile, dob, password } = req.body;
  db.run(`INSERT INTO users (fullname, email, mobile, dob, password) VALUES (?, ?, ?, ?, ?)`,
    [fullname, email, mobile, dob, password],
    err => {
      if (err) return res.json({ success: false, message: 'Email already exists' });
      res.json({ success: true });
    }
  );
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ? AND password = ?`, [username, password], (err, row) => {
    if (row) return res.json({ success: true });
    res.json({ success: false });
  });
});

// Ticket reservation
app.post('/reserve', (req, res) => {
  const { mode, pickup, dropoff, seat, classType, adults, children, infants } = req.body;
  db.run(`INSERT INTO reservations (mode, pickup, dropoff, seat, class, adults, children, infants) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [mode, pickup, dropoff, seat, classType, adults, children, infants],
    err => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

// Stay reservation
app.post('/stay', (req, res) => {
  const { location, type, roomType, price } = req.body;
  db.run(`INSERT INTO stays (location, type, roomType, price) VALUES (?, ?, ?, ?)`,
    [location, type, roomType, price],
    err => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

// Feedback submission
app.post('/feedback', (req, res) => {
  const { content } = req.body;
  db.run(`INSERT INTO feedback (content) VALUES (?)`, [content], err => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
});

// Customer service contact
app.post('/customer-service', (req, res) => {
  const { name, email, subject, message } = req.body;
  db.run(`INSERT INTO customer_service (name, email, subject, message) VALUES (?, ?, ?, ?)`,
    [name, email, subject, message],
    err => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

// Group travel request
app.post('/group-travel', (req, res) => {
  const { email, phone, date, destination, members } = req.body;
  db.run(`INSERT INTO group_travel (email, phone, date, destination, members) VALUES (?, ?, ?, ?, ?)`,
    [email, phone, date, destination, members],
    err => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
