const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// DATABASE
const db = new sqlite3.Database('./restaurant.db', (err) => {
  if (err) console.error(err.message);
  else console.log('Connected to SQLite DB');
});

// CREATE TABLES
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT,
      items TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      phone TEXT,
      date TEXT,
      time TEXT,
      guests TEXT,
      occasion TEXT,
      requests TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});


// 🛒 SAVE ORDER
app.post('/order', (req, res) => {
  const { name, items } = req.body;

  const query = `INSERT INTO orders (customer_name, items) VALUES (?, ?)`;
  db.run(query, [name, JSON.stringify(items)], function(err) {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order saved", orderId: this.lastID });
  });
});


// 📅 SAVE RESERVATION
app.post('/reserve', (req, res) => {
  const { name, phone, date, time, guests, occasion, requests } = req.body;

  const query = `
    INSERT INTO reservations (name, phone, date, time, guests, occasion, requests)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [name, phone, date, time, guests, occasion, requests], function(err) {
    if (err) return res.status(500).json(err);
    res.json({ message: "Reservation saved", id: this.lastID });
  });
});


// 📊 VIEW DATA (for owner dashboard later)
app.get('/orders', (req, res) => {
  db.all("SELECT * FROM orders", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get('/reservations', (req, res) => {
  db.all("SELECT * FROM reservations", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});


app.listen(5000, () => console.log("Server running on http://localhost:5000"));