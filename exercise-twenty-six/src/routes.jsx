import React from 'react';
import { createBrowserRouter, Navigate, useLocation } from 'react-router-dom';
import App from './App';
import Home from './Home';
import PostDetail from './PostDetail';
import CreatePost from './CreatePost';
import Login from './Login';
import NotFound from './NotFound';
import { useApp } from './AppContext';


const ProtectedLayout = ({ children }) => {
  const { isAuthenticated } = useApp();
  const location = useLocation();
  return isAuthenticated ? children : <Navigate to="/login" state={{ from: location }} replace />;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'posts/:postId', element: <PostDetail /> },
      { path: 'create', element: <ProtectedLayout><CreatePost /></ProtectedLayout> },
      { path: 'login', element: <Login /> },
    ],
  },
]);

export default router;