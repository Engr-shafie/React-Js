import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from './AuthContext.jsx';

const Navbar = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-rose-600 font-semibold transition-colors'
      : 'text-gray-600 hover:text-rose-600 transition-colors';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="text-xl font-bold text-rose-600 tracking-tight">
          Recipe Book
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-6 text-sm">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/recipes" className={linkClass}>
            Recipes
          </NavLink>
          <NavLink to="/categories" className={linkClass}>
            Categories
          </NavLink>
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>

          {isAuthenticated ? (
            <button
              onClick={logout}
              className="ml-2 px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium transition"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="ml-2 px-3 py-1.5 rounded-md bg-rose-600 text-white hover:bg-rose-700 font-medium transition"
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;