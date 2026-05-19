import { useContext, createContext, useState, useEffect } from "react";
import api from "../api/axios";

// It creates a shared data channel that components can read from,
// but only if a Provider puts data into that channel:
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  async function checkAuth() {
    try {
      const response = await api.get("/auth/me");
      setUser(response.data.data.user);
    } catch (error) {
      setUser(null);
      console.error(error.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  async function login(userForm) {
    const response = await api.post("/auth/login", userForm);
    setUser(response.data.data.user);
  }

  async function signup(userForm) {
    const response = await api.post("/auth/signup", userForm);
    setUser(response.data.data.user);
  }

  async function logout() {
    await api.post("/auth/logout");
    setUser(null);
  }

  const value = {
    user,
    isLoading,
    checkAuth,
    signup,
    login,
    logout,
  };

  // Everything inside this Provider can read whatever value I provide:
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>; // AuthContext.Provider is the actual component
}

export function useAuth() {
  return useContext(AuthContext);
}
