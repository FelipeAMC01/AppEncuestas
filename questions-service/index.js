// questions-service/index.js
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// GET
app.get('/questions', async (req, res) => {
  try {
    const { encuestaId } = req.query;
    const q = encuestaId
      ? 'SELECT * FROM questions WHERE encuesta_id = $1 ORDER BY id'
      : 'SELECT * FROM questions ORDER BY id';
    const params = encuestaId ? [encuestaId] : [];
    const result = await pool.query(q, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// POST
app.post('/questions', async (req, res) => {
  try {
    const { text, encuestaId } = req.body;
    const result = await pool.query(
      'INSERT INTO questions (text, encuesta_id) VALUES ($1, $2) RETURNING *',
      [text, encuestaId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Questions service running on port ${PORT}`));
