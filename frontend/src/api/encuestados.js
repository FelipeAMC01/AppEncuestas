const API_URL = "http://encuestados-service:3001";

export const getEncuestados = async () => {
  const res = await fetch(`${API_URL}/encuestados`);
  return await res.json();
};

// createEncuestado recibe un objeto { nombre, correo }
export const createEncuestado = async (payload) => {
  const res = await fetch(`${API_URL}/encuestados`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await res.json();
};

export const createRespuesta = async (payload) => {
  const res = await fetch(`${API_URL}/respuestas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await res.json();
};
