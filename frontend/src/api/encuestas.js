const API_URL = "http://encuestas-service:3003";

export const getEncuestas = async () => {
  const res = await fetch(`${API_URL}/encuestas`);
  return await res.json();
};

export const createEncuesta = async (payload) => {
  const res = await fetch(`${API_URL}/encuestas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await res.json();
};
