
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

const db = new sqlite3.Database('./karmic_solutions.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the karmic_solutions database.');
});

const fs = require('fs');
const createTablesSql = fs.readFileSync(path.join(__dirname, 'create_tables.sql')).toString();

db.exec(createTablesSql, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log('Tables created successfully.');
  }
});

// API routes for selections
app.get('/api/admin/selections', (req, res) => {
  const sql = 'SELECT * FROM selections';
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/employee/selections', (req, res) => {
  const { id, employee, username, item, category, choice } = req.body;
  const sql = 'INSERT INTO selections (id, employee, username, item, category, choice) VALUES (?, ?, ?, ?, ?, ?)';
  db.run(sql, [id, employee, username, item, category, choice], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});
app.get('/api/admin/requests', (req, res) => {
  const sql = 'SELECT * FROM requests';
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/requests', (req, res) => {
  const { id, name, email, message } = req.body;
  const sql = 'INSERT INTO requests (id, name, email, message) VALUES (?, ?, ?, ?)';
  db.run(sql, [id, name, email, message], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

app.put('/api/admin/requests/:id', (req, res) => {
  const { handled } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE requests SET handled = ? WHERE id = ?';
  db.run(sql, [handled, id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});
app.get('/api/menu', (req, res) => {
  const sql = 'SELECT * FROM menu';
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/admin/menu', (req, res) => {
  const { id, name, category } = req.body;
  const sql = 'INSERT INTO menu (id, name, category) VALUES (?, ?, ?)';
  db.run(sql, [id, name, category], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

app.delete('/api/admin/menu/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM menu WHERE id = ?';
  db.run(sql, id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});
app.post('/api/employee/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM employees WHERE username = ? AND password = ? AND active = TRUE';
  db.get(sql, [username, password], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (row) {
      res.json({ success: true, employee: row });
    } else {
      res.json({ success: false });
    }
  });
});

app.get('/api/admin/employees', (req, res) => {
  const sql = 'SELECT * FROM employees';
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/admin/employees', (req, res) => {
  const { id, name, username, password } = req.body;
  const sql = 'INSERT INTO employees (id, name, username, password) VALUES (?, ?, ?, ?)';
  db.run(sql, [id, name, username, password], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

app.put('/api/admin/employees/:id', (req, res) => {
  const { active } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE employees SET active = ? WHERE id = ?';
  db.run(sql, [active, id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM admins WHERE username = ? AND password = ?';
  db.get(sql, [username, password], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (row) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
