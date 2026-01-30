const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const { faker } = require('@faker-js/faker');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new sqlite3.Database('./messages.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initDatabase();
  }
});

// Create table if it doesn't exist
function initDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      message TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Messages table ready');
    }
  });
}

// Routes

// GET all messages
app.get('/api/messages', (req, res) => {
  db.all('SELECT * FROM messages ORDER BY date DESC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET single message
app.get('/api/messages/:id', (req, res) => {
  db.get('SELECT * FROM messages WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Message not found' });
      return;
    }
    res.json(row);
  });
});

// POST create new message
app.post('/api/messages', (req, res) => {
  const { firstName, lastName, message } = req.body;
  
  if (!firstName || !lastName || !message) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  const date = new Date().toISOString();
  
  db.run(
    'INSERT INTO messages (date, firstName, lastName, message) VALUES (?, ?, ?, ?)',
    [date, firstName, lastName, message],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.status(201).json({
        id: this.lastID,
        date,
        firstName,
        lastName,
        message
      });
    }
  );
});

// PUT update message
app.put('/api/messages/:id', (req, res) => {
  const { firstName, lastName, message } = req.body;
  
  if (!firstName || !lastName || !message) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  db.run(
    'UPDATE messages SET firstName = ?, lastName = ?, message = ? WHERE id = ?',
    [firstName, lastName, message, req.params.id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Message not found' });
        return;
      }
      res.json({
        id: req.params.id,
        firstName,
        lastName,
        message,
        updated: true
      });
    }
  );
});

// DELETE message
app.delete('/api/messages/:id', (req, res) => {
  db.run('DELETE FROM messages WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Message not found' });
      return;
    }
    res.json({ deleted: true, id: req.params.id });
  });
});

// POST generate random data
app.post('/api/messages/generate', (req, res) => {
  const count = req.body.count || 5;
  const messages = [];

  for (let i = 0; i < count; i++) {
    const date = faker.date.recent({ days: 30 }).toISOString();
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const message = faker.lorem.paragraph({ min: 1, max: 3 });

    messages.push([date, firstName, lastName, message]);
  }

  const placeholders = messages.map(() => '(?, ?, ?, ?)').join(',');
  const values = messages.flat();

  db.run(
    `INSERT INTO messages (date, firstName, lastName, message) VALUES ${placeholders}`,
    values,
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.status(201).json({ 
        message: `Generated ${count} random messages`,
        count: count
      });
    }
  );
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});