import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { User } from '../types';
import { authService } from '../services/auth';
import { useNavigate } from 'react-router-dom';

export interface UserCredentials {
    name: string;
    email: string;
    role: 'buyer' | 'seller';
    password: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  register: (credentials: UserCredentials) => Promise<User>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: true, // Start with true to check localStorage
  error: null,
  isAuthenticated: false,
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>(initialState);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('pn-token');
      const storedUser = localStorage.getItem('pn-user');
      
      if (storedToken && storedUser) {
        setAuthState({
          ...initialState,
          user: JSON.parse(storedUser),
          token: storedToken,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        setAuthState(prevState => ({ ...prevState, isLoading: false }));
      }
    } catch (error) {
      console.error("Failed to parse auth data from localStorage", error);
      setAuthState(prevState => ({ ...prevState, isLoading: false }));
    }
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    setAuthState(prevState => ({ ...prevState, isLoading: true, error: null }));
    try {
      const { user, token } = await authService.login(email, password);
      localStorage.setItem('pn-token', token);
      localStorage.setItem('pn-user', JSON.stringify(user));
      setAuthState({
        user,
        token,
        isLoading: false,
        error: null,
        isAuthenticated: true,
      });
      return user;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An unknown error occurred.';
      setAuthState(prevState => ({ ...prevState, isLoading: false, error }));
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('pn-token');
    localStorage.removeItem('pn-user');
    setAuthState({ ...initialState, isLoading: false });
    navigate('/');
  };
  
  const register = async (credentials: UserCredentials): Promise<User> => {
    setAuthState(prevState => ({ ...prevState, isLoading: true, error: null }));
    try {
      const { user, token } = await authService.register(credentials);
      
      localStorage.setItem('pn-token', token);
      localStorage.setItem('pn-user', JSON.stringify(user));
      setAuthState({
        user,
        token,
        isLoading: false,
        error: null,
        isAuthenticated: true,
      });

      navigate(`/${user.role}`);
      return user;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An unknown error occurred.';
      setAuthState(prevState => ({ ...prevState, isLoading: false, error }));
      throw err;
    }
  };


  const value = {
    ...authState,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};