import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "./AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Login</h2>
      <p className="text-sm text-gray-500 mb-6">
        Sign in to access your protected Chef Dashboard.
      </p>
      <button
        onClick={handleLogin}
        className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg transition"
      >
        Login
      </button>
    </div>
  );
};

export default Login;