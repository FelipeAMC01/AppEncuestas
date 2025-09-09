import React from 'react';

const EncuestasScreen = () => {
  return (
    <div className="encuestas-container">
      <h2>Gestión de Encuestas</h2>
      <div className="encuestas-form">
        <h3>Agregar/Editar Encuesta</h3>
        <form>
          <div className="form-group">
            <label htmlFor="titulo">Título</label>
            <input type="text" id="titulo" placeholder="Título de la encuesta" />
          </div>
          <div className="form-group">
            <label htmlFor="descripcion">Descripción</label>
            <textarea id="descripcion" rows={4} placeholder="Descripción de la encuesta"></textarea>
          </div>
          <button type="submit">Guardar Encuesta</button>
        </form>
      </div>
      <div className="encuestas-list">
        <h3>Lista de Encuestas</h3>
        {/* Aquí se mostrará la lista de encuestas */}
        <p>No hay encuestas para mostrar.</p>
      </div>
    </div>
  );
};

export default EncuestasScreen;