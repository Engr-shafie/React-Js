import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from './Home';
import RecipesList from './RecipesList';
import RecipeDetail from './RecipeDetail';
import Categories from './Categories';
import CategoryRecipes from './CategoryRecipes';
import Login from './Login';
import Dashboard from './Dashboard';
import ProtectedRoute from './ProtectedRoute';
import NotFound from './NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'recipes',
        element: <RecipesList />,
      },
      {
        path: 'recipes/:id',
        element: <RecipeDetail />,
      },
      {
        path: 'categories',
        element: <Categories />,
        children: [
          {
            index: true,
            element: <CategoryRecipes />,
          },
          {
            path: ':categoryId',
            element: <CategoryRecipes />,
          },
        ],
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'dashboard',
        element: <ProtectedRoute element={<Dashboard />} />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;