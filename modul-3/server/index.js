const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'data', 'db.sqlite');
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) return console.error('DB open error:', err.message);
  console.log('Connected to SQLite database.');
});

// Helper: sanitize orderBy
const allowedOrderBy = new Set(['id', 'name', 'email', 'membership_type', 'join_date']);

// GET /members - pagination, search, ordering
app.get('/members', (req, res) => {
  const { limit = 10, page = 1, search = '', orderBy = 'id', sortBy = 'ASC' } = req.query;
  const lim = Math.max(1, parseInt(limit));
  const pg = Math.max(1, parseInt(page));
  const offset = (pg - 1) * lim;
  const order = allowedOrderBy.has(orderBy) ? orderBy : 'id';
  const sort = String(sortBy).toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
  const q = `%${search}%`;

  db.get('SELECT COUNT(*) AS total FROM members WHERE name LIKE ? OR email LIKE ?', [q, q], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    const total = row.total || 0;
    db.all(`SELECT * FROM members WHERE name LIKE ? OR email LIKE ? ORDER BY ${order} ${sort} LIMIT ? OFFSET ?`, [q, q, lim, offset], (err2, rows) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ data: rows, meta: { total, page: pg, limit: lim } });
    });
  });
});

// GET /members/:id
app.get('/members/:id', (req, res) => {
  const id = parseInt(req.params.id);
  db.get('SELECT * FROM members WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Member not found' });
    res.json(row);
  });
});

// POST /members
app.post('/members', (req, res) => {
  const { name, email, membership_type = '', join_date = '', phone = '' } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

  const stmt = 'INSERT INTO members (name, email, membership_type, join_date, phone) VALUES (?,?,?,?,?)';
  db.run(stmt, [name, email, membership_type, join_date, phone], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    const createdId = this.lastID;
    db.get('SELECT * FROM members WHERE id = ?', [createdId], (err2, row) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.status(201).json(row);
    });
  });
});

// PUT /members/:id
app.put('/members/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, membership_type, join_date, phone } = req.body;
  db.get('SELECT * FROM members WHERE id = ?', [id], (err, existing) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!existing) return res.status(404).json({ error: 'Member not found' });

    const updated = {
      name: name ?? existing.name,
      email: email ?? existing.email,
      membership_type: membership_type ?? existing.membership_type,
      join_date: join_date ?? existing.join_date,
      phone: phone ?? existing.phone,
    };

    const stmt = 'UPDATE members SET name = ?, email = ?, membership_type = ?, join_date = ?, phone = ? WHERE id = ?';
    db.run(stmt, [updated.name, updated.email, updated.membership_type, updated.join_date, updated.phone, id], function (err2) {
      if (err2) return res.status(500).json({ error: err2.message });
      db.get('SELECT * FROM members WHERE id = ?', [id], (err3, row) => {
        if (err3) return res.status(500).json({ error: err3.message });
        res.json(row);
      });
    });
  });
});

// DELETE /members/:id
app.delete('/members/:id', (req, res) => {
  const id = parseInt(req.params.id);
  db.get('SELECT * FROM members WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Member not found' });
    db.run('DELETE FROM members WHERE id = ?', [id], function (err2) {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ success: true, message: 'Member deleted' });
    });
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API server running on http://localhost:${PORT}`));
