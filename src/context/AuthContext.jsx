import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('emerald_auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('emerald_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('emerald_auth_user');
    }
  }, [user]);

  // Simulate network delay for animations
  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      await delay(800);
      // Basic simulation, retrieving users array from store
      const usersRaw = localStorage.getItem('emerald_users') || '[]';
      const users = JSON.parse(usersRaw);
      
      const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      
      if (foundUser) {
        setUser({ id: foundUser.id, name: foundUser.name, email: foundUser.email });
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      await delay(800);
      const usersRaw = localStorage.getItem('emerald_users') || '[]';
      const users = JSON.parse(usersRaw);
      
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('User with this email already exists');
      }

      const newUser = {
        id: crypto.randomUUID(),
        name,
        email,
        password // Storing plaintext for demo ONLY.
      };

      users.push(newUser);
      localStorage.setItem('emerald_users', JSON.stringify(users));
      
      // Auto login
      setUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    isLoading,
    error,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
