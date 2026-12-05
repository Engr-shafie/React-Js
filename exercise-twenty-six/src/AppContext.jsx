import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [posts, setPosts] = useState([
    { id: 1, title: 'Introduction to React', content: 'Content of post 1' },
    { id: 2, title: 'Understanding React Router', content: 'Content of post 2' },
    { id: 3, title: 'React Hooks in Depth', content: 'Content of post 3' },
  ]);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);
  const addPost = (post) => {
    setPosts((prev) => [...prev, { ...post, id: prev.length + 1 }]);
  };

  return (
    <AppContext.Provider value={{ isAuthenticated, login, logout, posts, addPost }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);