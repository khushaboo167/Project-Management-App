import React, { createContext, useReducer } from 'react';
import jwtDecode from 'jwt-decode';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      localStorage.setItem('token', action.payload);
      return { ...state, token: action.payload, user: jwtDecode(action.payload), isAuthenticated: true };
    case 'LOGOUT':
      localStorage.removeItem('token');
      return { ...state, token: null, user: null, isAuthenticated: false };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    token: localStorage.getItem('token'),
    user: localStorage.getItem('token') ? jwtDecode(localStorage.getItem('token')) : null,
    isAuthenticated: !!localStorage.getItem('token')
  });

  const login = token => dispatch({ type: 'LOGIN', payload: token });
  const logout = () => dispatch({ type: 'LOGOUT' });

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;