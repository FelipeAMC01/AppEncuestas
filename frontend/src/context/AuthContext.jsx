import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate(); // Para redirección según rol

  // Login con microservicio
  const login = async (username, password) => {
    try {
      const res = await fetch("http://localhost:3002/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        return false; // credenciales incorrectas
      }

      const data = await res.json();
      setUser(data);

      // Redirección según rol
      if (data.role === "admin" || data.role === "supervisor") {
        navigate("/admin"); // Pantalla de administración
      }

      return true;
    } catch (err) {
      console.error("Error conectando al servicio de auth:", err);
      return false;
    }
  };

  // Login de encuestado directo sin usuario
  const guestLogin = (guestName, guestEmail) => {
    const guestUser = {
      username: guestName,
      email: guestEmail,
      role: "guest",
    };
    setUser(guestUser);
    navigate("/survey"); // Pantalla de encuestado
  };

  // Logout
  const logout = () => {
    setUser(null);
    navigate("/"); // Regresa a la página de inicio
  };

  return (
    <AuthContext.Provider value={{ user, login, guestLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
