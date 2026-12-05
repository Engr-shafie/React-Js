import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useApp } from './AppContext';


const App = () => {
  const { isAuthenticated, logout } = useApp();

  return (
    <div>
      <h1>React Blog</h1>
      <nav>
        <NavLink to="/">Home</NavLink> |{' '}
        {isAuthenticated ? (
          <>
            <NavLink to="/create">Create Post</NavLink> |{' '}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
      <hr />
      <Outlet />
    </div>
  );
};

export default App;