/*import LoginScreen from './screens/LoginScreen';
import './App.css';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <LoginScreen />
    </div>
  );
}

export default App;*/

/*import EncuestasScreen from './screens/EncuestasScreen';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <EncuestasScreen />
    </div>
  );
}

export default App;*/

/*import EncuestadosScreen from './screens/EncuestadosScreen';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <EncuestadosScreen />
    </div>
  );
}

export default App;*/

// src/App.jsx

/*import PreguntasScreen from './screens/PreguntasScreen';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <PreguntasScreen />
    </div>
  );
}

export default App;*/

import React, { useState } from "react";
import LoginScreen from "./screens/LoginScreen";
import EncuestasScreen from "./screens/EncuestasScreen";
import EncuestadosScreen from "./screens/EncuestadosScreen";
import PreguntasScreen from "./screens/PreguntasScreen";
import './index.css';

function App() {
  const [screen, setScreen] = useState("login");

  const renderScreen = () => {
    switch(screen) {
      case "login": return <LoginScreen />;
      case "encuestas": return <EncuestasScreen />;
      case "encuestados": return <EncuestadosScreen />;
      case "preguntas": return <PreguntasScreen />;
      default: return <LoginScreen />;
    }
  };

  return (
    <div className="app-container">
      <nav className="top-nav">
        <button 
          className={screen === "login" ? "active" : ""} 
          onClick={() => setScreen("login")}
        >
          Login
        </button>
        <button 
          className={screen === "encuestas" ? "active" : ""} 
          onClick={() => setScreen("encuestas")}
        >
          Encuestas
        </button>
        <button 
          className={screen === "encuestados" ? "active" : ""} 
          onClick={() => setScreen("encuestados")}
        >
          Encuestados
        </button>
        <button 
          className={screen === "preguntas" ? "active" : ""} 
          onClick={() => setScreen("preguntas")}
        >
          Preguntas
        </button>
      </nav>

      <div className="screen-container">
        {renderScreen()}
      </div>
    </div>
  );
}

export default App;
