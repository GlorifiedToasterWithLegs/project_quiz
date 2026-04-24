const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

// MySQL Database Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'quizdb'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL database.');
});

app.get('/', (req, res) => {
  return res.json("Well you're not supposed to be here.");
});

app.get('/questions', (req, res) => {
  db.query('SELECT * FROM questions', (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

app.get('/scores', (req, res) => {
  db.query('SELECT * FROM scores', (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

app.post('/questions', (req, res) => {
  const { question, A, B, C, D, answer, genre, difficulty } = req.body;
  db.query('INSERT INTO questions (question, A, B, C, D, answer, genre, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [question, A, B, C, D, answer, genre, difficulty], (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ id: results.insertId, question, A, B, C, D, answer, genre, difficulty });
    }
  });
});

app.post('/scores', (req, res) => {
  const { mode, name, score, difficulty } = req.body;
  db.query('INSERT INTO scores (mode, name, score, difficulty) VALUES (?, ?, ?, ?)', [mode, name, score, difficulty], (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ id: results.insertId, mode, name, score, difficulty });
    }
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});