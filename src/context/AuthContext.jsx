import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('fittrack-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('fittrack-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const { user: loggedInUser } = await api.login(email, password);
      setUser(loggedInUser);
      localStorage.setItem('fittrack-user', JSON.stringify(loggedInUser));
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
      // Re-throw the error so the UI component can catch it and display a message
      throw new Error('Invalid credentials. Please check your email and password.');
    }
  };

  const signup = async (userData) => {
    try {
      const { user: signedUpUser } = await api.signup(userData);
      setUser(signedUpUser);
      localStorage.setItem('fittrack-user', JSON.stringify(signedUpUser));
      navigate('/');
    } catch (error) {
      console.error('Signup failed:', error);
      throw new Error('Signup failed. The email might already be in use.');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fittrack-user');
    navigate('/login');
  };

  const value = { user, login, logout, signup, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
