import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  loginAPI,
  getUserAPI,
  logoutAPI,
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() =>
    Boolean(sessionStorage.getItem('access_token'))
  );

  useEffect(() => {
    const token = sessionStorage.getItem('access_token');
    if (!token) {
      return;
    }

    let cancelled = false;

    getUserAPI()
      .then((res) => {
        if (!cancelled) {
          setUser(res.data.user);
        }
      })
      .catch(() => {
        sessionStorage.removeItem('access_token');
        if (!cancelled) {
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (credentials) => {
    const res = await loginAPI(credentials);
    sessionStorage.setItem('access_token', res.data.access_token);
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    try {
      await logoutAPI();
    } catch {
      // Tetap hapus sesi lokal meskipun token sudah kedaluwarsa di server
    } finally {
      sessionStorage.removeItem('access_token');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
