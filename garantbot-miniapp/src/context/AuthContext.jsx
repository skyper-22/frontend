import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("garantbot_user");
    if (stored) setUser(JSON.parse(stored));
    setReady(true);
  }, []);

  function persist(token, user) {
    localStorage.setItem("garantbot_token", token);
    localStorage.setItem("garantbot_user", JSON.stringify(user));
    setUser(user);
  }

  async function login(email, password) {
    const { token, user } = await api.login({ email, password });
    persist(token, user);
  }

  async function register(email, password, displayName) {
    const { token, user } = await api.register({ email, password, displayName });
    persist(token, user);
  }

  function logout() {
    localStorage.removeItem("garantbot_token");
    localStorage.removeItem("garantbot_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
