import { createContext, useContext, useEffect, useState } from "react";
import { fetchMe, login as apiLogin, register as apiRegister } from "../utils/api";
import {
  getStoredUser,
  getToken,
  removeToken,
  setStoredUser,
  setToken,
} from "../utils/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken();

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const userData = await fetchMe();
        setUser(userData);
        setStoredUser(userData);
      } catch {
        removeToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const data = await apiLogin(email, password);
    setToken(data.token);

    const userData = { _id: data._id, name: data.name, email: data.email };
    setStoredUser(userData);
    setUser(userData);
    setLoading(false);

    return userData;
  };

  const register = async (name, email, password) => {
    const data = await apiRegister(name, email, password);
    setToken(data.token);

    const userData = { _id: data._id, name: data.name, email: data.email };
    setStoredUser(userData);
    setUser(userData);
    setLoading(false);

    return userData;
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
