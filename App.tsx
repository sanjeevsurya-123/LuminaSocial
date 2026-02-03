
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import Explore from './pages/Explore';
import Messages from './pages/Messages';
import Navbar from './components/Navbar';
import { AuthState, User } from './types';

interface AuthContextType {
  auth: AuthState;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: !!localStorage.getItem('token'),
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setAuth(prev => ({ ...prev, user: JSON.parse(storedUser) }));
    }
  }, []);

  const login = (token: string, user: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setAuth({ token, user, isAuthenticated: true });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth({ token: null, user: null, isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      <HashRouter>
        <div className="min-h-screen bg-[#050505] text-white">
          {auth.isAuthenticated && <Navbar />}
          <main className={auth.isAuthenticated ? "pt-16 pb-20 md:pb-0" : ""}>
            <Routes>
              <Route path="/auth" element={!auth.isAuthenticated ? <Auth /> : <Navigate to="/" />} />
              <Route path="/" element={auth.isAuthenticated ? <Home /> : <Navigate to="/auth" />} />
              <Route path="/explore" element={auth.isAuthenticated ? <Explore /> : <Navigate to="/auth" />} />
              <Route path="/messages" element={auth.isAuthenticated ? <Messages /> : <Navigate to="/auth" />} />
              <Route path="/profile/:id" element={auth.isAuthenticated ? <Profile /> : <Navigate to="/auth" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AuthContext.Provider>
  );
};

export default App;
