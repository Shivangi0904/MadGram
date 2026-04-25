import { createContext, useContext, useEffect, useState } from "react";
import api from "./api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [authLoading, setAuthLoading] = useState(Boolean(token));

  const syncAuthState = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);

    if (nextToken) {
      localStorage.setItem("token", nextToken);
      localStorage.setItem("user", JSON.stringify(nextUser));
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  };

  const login = (payload) => {
    syncAuthState(payload.token, payload.user);
  };

  const logout = () => {
    syncAuthState(null, null);
  };

  const refreshProfile = async () => {
    if (!localStorage.getItem("token")) {
      setAuthLoading(false);
      return;
    }

    try {
      const { data } = await api.get("/users/me");
      syncAuthState(localStorage.getItem("token"), data.user);
    } catch (error) {
      syncAuthState(null, null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();
  }, []);

  const value = {
    token,
    user,
    authLoading,
    login,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
