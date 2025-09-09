import React from 'react';

const EncuestadosScreen = () => {
  const encuestados = [
    { nombre: "Juan Pérez", correo: "juan.perez@email.com", fechaRegistro: "2024-05-10" },
    { nombre: "María García", correo: "maria.garcia@email.com", fechaRegistro: "2024-05-11" },
    { nombre: "Carlos López", correo: "carlos.lopez@email.com", fechaRegistro: "2024-05-12" },
  ];

  return (
    <div className="encuestados-container">
      <h2>Lista de Encuestados</h2>
      <div className="encuestados-list">
        {encuestados.length > 0 ? (
          <div className="encuestados-table">
            <div className="table-header">
              <div className="column">Nombre</div>
              <div className="column">Correo</div>
              <div className="column">Fecha de Registro</div>
            </div>
            {encuestados.map((encuestado, index) => (
              <div key={index} className="table-row">
                <div className="column">{encuestado.nombre}</div>
                <div className="column">{encuestado.correo}</div>
                <div className="column">{encuestado.fechaRegistro}</div>
              </div>
            ))}
          </div>
        ) : (
          <p>No hay encuestados registrados.</p>
        )}
      </div>
    </div>
  );
};

export default EncuestadosScreen;