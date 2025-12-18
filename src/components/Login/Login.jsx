import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../../redux/authSlice';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email) return;
    dispatch(login({ email }));
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('email', email);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r bg-primary/40 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-2xl max-w-sm w-full transition-all duration-300"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-primary dark:text-white">Welcome Back</h2>

        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-secondary text-white py-2 px-4 rounded-md transition-all duration-200 font-semibold text-lg shadow-md"
        >
          Login
        </button>

        <p className="text-center text-sm mt-4 text-gray-500 dark:text-gray-400">
          Don’t have an account? <span className="text-primary font-medium cursor-pointer hover:underline">Sign up</span>
        </p>
      </form>
    </div>
  );
}

export default Login;
