import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState(null); // Simple toast state for auth events

  useEffect(() => {
    // Check local storage for session on mount
    const storedAuth = localStorage.getItem('authSession');
    if (storedAuth) {
      try {
        const session = JSON.parse(storedAuth);
        setIsAuthenticated(session.isAuthenticated);
        setCurrentUser(session.user);
      } catch (e) {
        console.error("Corrupted Local Storage", e);
        localStorage.removeItem('authSession');
      }
    }
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const login = (email, password) => {
    // Demo logic
    if (email === 'admin@routemaster.com' && password === 'Password123') {
      const user = { email, name: 'Admin User', role: 'Admin', avatar: 'AU', loginTime: new Date().toISOString() };
      setIsAuthenticated(true);
      setCurrentUser(user);
      localStorage.setItem('authSession', JSON.stringify({ isAuthenticated: true, user }));
      showToast('Login Successful: Welcome Admin');
      return { success: true };
    } else if (email === 'user@routemaster.com' && password === 'Password123') {
      const user = { email, name: 'Normal User', role: 'User', avatar: 'NU', loginTime: new Date().toISOString() };
      setIsAuthenticated(true);
      setCurrentUser(user);
      localStorage.setItem('authSession', JSON.stringify({ isAuthenticated: true, user }));
      showToast('Login Successful: Welcome User');
      return { success: true };
    }
    showToast('Invalid Login Credentials', 'error');
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = (sessionExpired = false) => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('authSession');
    if (sessionExpired) {
      showToast('Session Expired. Please login again.', 'error');
    } else {
      showToast('Logout Successful');
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, currentUser, login, logout, toast, showToast }}>
      {children}
    </AuthContext.Provider>
  );
};
