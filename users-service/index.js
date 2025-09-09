const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(bodyParser.json());

// Usuarios definidos en .env
const USERS = [
  {
    username: process.env.USERNAME1,
    password: process.env.PASSWORD1,
    role: process.env.ROLE1
  },
  {
    username: process.env.USERNAME2,
    password: process.env.PASSWORD2,
    role: process.env.ROLE2
  }
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Buscar usuario en el array
  const foundUser = USERS.find(
    (u) => u.username === username && u.password === password
  );

  if (foundUser) {
    return res.json({
      username: foundUser.username,
      role: foundUser.role,
      message: 'Login exitoso'
    });
  }

  res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
});

app.listen(PORT, () => {
  console.log(`Users service corriendo en puerto ${PORT}`);
});
