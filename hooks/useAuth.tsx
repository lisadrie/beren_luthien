import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";

interface Decoded {
  id: number;
  pseudo: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
}

interface AuthContextType {
  decoded: Decoded | null;
  loading: boolean;
  message: string;
  error: string;
  isAuthentified: () => boolean;
  Signin: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);
const API = "http://localhost:5001";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [decoded, setDecoded] = useState<Decoded | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const isAuthentified = () => !!decoded;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${API}/auth/me`, { credentials: "include" });
        if (res.ok) setDecoded(await res.json());
      } catch {
        // No backend — comme Bilbo sans cartes
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const Signin = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch(`${API}/auth/signin`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        setDecoded(data);
        setMessage("Connexion réussie, aventurier·ère !");
        setError("");
      } else {
        const json = await res.json();
        setError(json.error || "Mot de passe incorrect.");
      }
    } catch {
      setError("Le Palantír ne répond pas.");
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch(`${API}/auth/logout`, { method: "POST", credentials: "include" });
    } catch {}
    setDecoded(null);
  }, []);

  return (
    <AuthContext.Provider value={{ decoded, loading, message, error, isAuthentified, Signin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
