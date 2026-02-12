import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../api/client";

const AuthContext = createContext(null);

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

function storageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

// PUBLIC_INTERFACE
export function AuthProvider({ children }) {
  /** Provides authentication state and helpers. */
  const [token, setToken] = useState(() => storageGet("ms_token"));
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setMe(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    apiRequest("/auth/me", { token })
      .then((data) => {
        if (!cancelled) setMe(data);
      })
      .catch(() => {
        storageRemove("ms_token");
        setToken(null);
        setMe(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      me,
      loading,
      // PUBLIC_INTERFACE
      async login(email, password) {
        /** Log in and store token. */
        const data = await apiRequest("/auth/login", {
          method: "POST",
          body: { email, password },
        });
        storageSet("ms_token", data.access_token);
        setToken(data.access_token);
        return data;
      },
      // PUBLIC_INTERFACE
      async signup(email, password, display_name) {
        /** Sign up and store token. */
        const data = await apiRequest("/auth/signup", {
          method: "POST",
          body: { email, password, display_name },
        });
        storageSet("ms_token", data.access_token);
        setToken(data.access_token);
        return data;
      },
      // PUBLIC_INTERFACE
      logout() {
        /** Clear auth session. */
        storageRemove("ms_token");
        setToken(null);
        setMe(null);
      },
    }),
    [token, me, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// PUBLIC_INTERFACE
export function useAuth() {
  /** Hook to access auth context. */
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
