const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Configuración de PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Endpoints
// Obtener todas las encuestas
app.get('/encuestas', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM encuestas');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error obteniendo encuestas' });
  }
});

// Crear una nueva encuesta
app.post('/encuestas', async (req, res) => {
  const { titulo, descripcion } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO encuestas (titulo, descripcion) VALUES ($1, $2) RETURNING *',
      [titulo, descripcion]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creando encuesta' });
  }
});

// Servidor
const port = process.env.PORT || 3003;
app.listen(port, () => {
  console.log(`Surveys service running on port ${port}`);
});
