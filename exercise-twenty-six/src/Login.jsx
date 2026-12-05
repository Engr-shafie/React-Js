import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from './AppContext';

const Login = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    login();
    navigate(location.state?.from?.pathname || '/', { replace: true });
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={handleLogin}>Log In</button>
    </div>
  );
};

export default Login;