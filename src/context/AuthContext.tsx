import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: number;
  google_id: string;
  name: string;
  email: string;
  phone?: string;
  role?: "Intern" | "Admin";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  profileComplete: boolean;
  error: string | null;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
  setRole: (role: "Intern" | "Admin") => Promise<void>; // ✅ added
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [profileComplete, setProfileComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Helper to get API base URL
  const getApiBaseUrl = () => {
    return import.meta.env.VITE_API_URL || "http://localhost:5000";
  };

  // ✅ Check authentication status
  const checkAuth = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${getApiBaseUrl()}/auth/status`, {
        credentials: "include",
      });
      const data = await response.json();

      if (data.authenticated) {
        setUser(data.user);
        setIsAuthenticated(true);
        setProfileComplete(data.profileComplete);
      } else {
        setUser(null);
        setIsAuthenticated(false);
        setProfileComplete(false);
      }
    } catch (err) {
      console.error("Auth check failed:", err);
      setError("Cannot connect to the server. Make sure backend is running.");
      setUser(null);
      setIsAuthenticated(false);
      setProfileComplete(false);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Logout
  const logout = async () => {
    try {
      await fetch(`${getApiBaseUrl()}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
      setIsAuthenticated(false);
      setProfileComplete(false);
    } catch (err) {
      console.error("Logout failed:", err);
      setError("Logout failed. Try again.");
    }
  };

  // ✅ Set role (Intern/Admin) and save to backend
  const setRole = async (role: "Intern" | "Admin") => {
    if (!user) return;
    try {
      const response = await fetch(`${getApiBaseUrl()}/auth/complete-profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ role }),
      });

      if (!response.ok) throw new Error("Failed to update role");

      // Update local state
      setUser({ ...user, role });
      setProfileComplete(true);
    } catch (err) {
      console.error("Role update failed:", err);
      setError("Could not update role");
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    profileComplete,
    error,
    checkAuth,
    logout,
    setRole, // ✅ now available to RoleSelect
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
