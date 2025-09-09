const API_URL = "http://questions-service:3000";

export const getQuestions = async (encuestaId) => {
  const url = encuestaId ? `${API_URL}/questions?encuestaId=${encuestaId}` : `${API_URL}/questions`;
  const res = await fetch(url);
  return await res.json();
};

export const createQuestion = async (payload) => {
  const res = await fetch(`${API_URL}/questions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload), // { text, encuestaId }
  });
  return await res.json();
};
