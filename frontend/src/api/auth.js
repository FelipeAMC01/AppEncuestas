const API_URL = "http://users-service:3002"; 

export const loginUser = async (username, password) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(()=>({message:'Credenciales incorrectas'}));
    throw new Error(err.message || 'Credenciales incorrectas');
  }
  return await res.json();
};
