const express = require('express');
const { Pool } = require('pg');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// GET todos los encuestados
app.get('/encuestados', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM encuestados');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST nuevo encuestado
app.post('/encuestados', async (req, res) => {
  const { nombre, correo } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO encuestados(nombre, correo, fecha_registro) VALUES ($1, $2, NOW()) RETURNING *',
      [nombre, correo]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Encuestados service running on port ${PORT}`));
