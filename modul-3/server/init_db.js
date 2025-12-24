const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'db.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      membership_type TEXT,
      join_date TEXT,
      phone TEXT
    )
  `);

  // Optional: insert some sample data only if table empty
  db.get('SELECT COUNT(*) AS cnt FROM members', (err, row) => {
    if (err) return console.error(err);
    if (row.cnt === 0) {
      const stmt = db.prepare('INSERT INTO members (name, email, membership_type, join_date, phone) VALUES (?,?,?,?,?)');
      stmt.run('Andi Pratama', 'andi@example.com', 'Premium', '2025-01-15', '081234567890');
      stmt.run('Sinta Kurnia', 'sinta@example.com', 'Basic', '2025-03-02', '089876543210');
      stmt.run('Rizal H', 'rizal@example.com', 'Monthly', '2025-05-20', '08211223344');
      stmt.finalize(() => console.log('Sample data inserted into members table.'));
    }
  });
});

db.close();

console.log('Database initialized at', dbPath);
