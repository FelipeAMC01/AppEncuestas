import React, { useState } from 'react';

const PreguntasScreen: React.FC = () => {
  const [preguntaTexto, setPreguntaTexto] = useState<string>('');
  const [preguntas, setPreguntas] = useState([
    { id: 1, texto: "¿Qué tan satisfecho está con el servicio?" },
    { id: 2, texto: "¿Recomendaría nuestro producto a un amigo?" },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPreguntaTexto(e.target.value);
  };

  const handleAddPregunta = (e: React.FormEvent) => {
    e.preventDefault();
    if (preguntaTexto.trim() === '') return;

    const newPregunta = {
      id: preguntas.length > 0 ? Math.max(...preguntas.map(p => p.id)) + 1 : 1,
      texto: preguntaTexto,
    };

    setPreguntas([...preguntas, newPregunta]);
    setPreguntaTexto('');
  };

  const handleDeletePregunta = (id: number) => {
    setPreguntas(preguntas.filter(pregunta => pregunta.id !== id));
  };

  const handleEditPregunta = (id: number) => {
    const preguntaToEdit = preguntas.find(p => p.id === id);
    if (preguntaToEdit) {
      setPreguntaTexto(preguntaToEdit.texto);
      handleDeletePregunta(id);
    }
  };

  return (
    <div className="preguntas-container">
      <h2>Gestión de Preguntas</h2>
      <div className="preguntas-form">
        <h3>Agregar/Editar Pregunta</h3>
        <form onSubmit={handleAddPregunta}>
          <div className="form-group">
            <label htmlFor="preguntaTexto">Texto de la Pregunta</label>
            <input
              type="text"
              id="preguntaTexto"
              value={preguntaTexto}
              onChange={handleInputChange}
              placeholder="Escribe la pregunta aquí"
              required
            />
          </div>
          <button type="submit">Guardar Pregunta</button>
        </form>
      </div>

      <div className="preguntas-list">
        <h3>Lista de Preguntas</h3>
        {preguntas.length > 0 ? (
          <div className="table">
            <div className="table-header">
              <div className="column">ID</div>
              <div className="column full-width">Texto de la Pregunta</div>
              <div className="column actions">Acciones</div>
            </div>
            {preguntas.map((pregunta) => (
              <div key={pregunta.id} className="table-row">
                <div className="column">{pregunta.id}</div>
                <div className="column full-width">{pregunta.texto}</div>
                <div className="column actions">
                  <button onClick={() => handleEditPregunta(pregunta.id)} className="edit-btn">
                    Editar
                  </button>
                  <button onClick={() => handleDeletePregunta(pregunta.id)} className="delete-btn">
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No hay preguntas para mostrar.</p>
        )}
      </div>
    </div>
  );
};

export default PreguntasScreen;