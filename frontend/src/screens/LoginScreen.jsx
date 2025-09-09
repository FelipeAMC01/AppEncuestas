import React from "react";
import "../index.css"; 

const LoginScreen = () => {
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Iniciar Sesión</h2>
        <form>
          <div className="form-group">
            <label htmlFor="username">Usuario</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Ingresa tu usuario"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>
          <button type="submit">Ingresar</button>
        </form>
        
        {/* Agregamos el nuevo botón de Encuesta aquí */}
        <button className="survey-button">Encuesta</button>
        
      </div>
    </div>
  );
};

export default LoginScreen;