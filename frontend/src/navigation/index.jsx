import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LoginScreen from '../screens/LoginScreen';
import EncuestasScreen from '../screens/EncuestasScreen';
import EncuestadosScreen from '../screens/EncuestadosScreen';
import PreguntasScreen from '../screens/PreguntasScreen';
import '../index.css';

export default function Navigation() {
  return (
    <Router>
      <nav className="nav-bar">
        <Link to="/">
          <button>Login</button>
        </Link>
        <Link to="/encuestas">
          <button>Encuestas</button>
        </Link>
        <Link to="/encuestados">
          <button>Encuestados</button>
        </Link>
        <Link to="/preguntas">
          <button>Preguntas</button>
        </Link>
      </nav>

      <div className="main-content">
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/encuestas" element={<EncuestasScreen />} />
          <Route path="/encuestados" element={<EncuestadosScreen />} />
          <Route path="/preguntas" element={<PreguntasScreen />} />
        </Routes>
      </div>
    </Router>
  );
}