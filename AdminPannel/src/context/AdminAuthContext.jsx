import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const TOKEN_KEY = "token";
const USER_KEY = "sxa_admin_user";

const AdminAuthContext = createContext(null);

const readStoredAdmin = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || "");
  const [admin, setAdmin] = useState(() => readStoredAdmin());
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken("");
    setAdmin(null);
  }, []);

  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      if (!savedToken) {
        if (active) {
          clearSession();
          setLoading(false);
        }
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/api/auth/admin/me`, {
          headers: {
            Authorization: `Bearer ${savedToken}`,
          },
        });

        const payload = await res.json().catch(() => ({}));

        if (!res.ok || !payload?.success) {
          if (active) clearSession();
        } else if (active) {
          const verifiedAdmin = payload.data;
          setToken(savedToken);
          setAdmin(verifiedAdmin);
          localStorage.setItem(USER_KEY, JSON.stringify(verifiedAdmin));
        }
      } catch {
        // Keep session only if verification cannot reach server temporarily,
        // otherwise clear invalid state when we have no stored user
        if (active && !readStoredAdmin()) {
          clearSession();
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    verifySession();

    return () => {
      active = false;
    };
  }, [clearSession]);

  const login = useCallback(async (email, password) => {
    const res = await fetch(`${API_BASE}/api/auth/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const payload = await res.json().catch(() => ({}));

    if (!res.ok || !payload?.success) {
      throw new Error(payload?.message || "Invalid admin email or password.");
    }

    const nextToken = payload.data?.token;
    const nextAdmin = payload.data?.admin;

    if (!nextToken || !nextAdmin) {
      throw new Error("Unexpected login response from server.");
    }

    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextAdmin));
    setToken(nextToken);
    setAdmin(nextAdmin);

    return nextAdmin;
  }, []);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const authFetch = useCallback(
    (url, options = {}) => {
      const currentToken = localStorage.getItem(TOKEN_KEY) || token;
      const headers = {
        ...(options.headers || {}),
        ...(currentToken ? { Authorization: `Bearer ${currentToken}` } : {}),
      };
      return fetch(url, { ...options, headers });
    },
    [token]
  );

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        token,
        loading,
        isAuthenticated: Boolean(token && admin),
        login,
        logout,
        authFetch,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }
  return ctx;
};
