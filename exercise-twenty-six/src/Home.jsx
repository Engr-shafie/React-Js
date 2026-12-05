import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from './AppContext';

const Home = () => {
  const { posts } = useApp();
  const search = new URLSearchParams(useLocation().search).get('search') || '';

  const filteredPosts = posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2>Blog Posts</h2>
      <form>
        <input type="text" name="search" placeholder="Search posts" defaultValue={search} className="search-input" />
        <button type="submit" className="btn-primary">Search</button>
      </form>
      <ul>
        {filteredPosts.map((post) => (
          <li key={post.id}><Link to={`/posts/${post.id}`}>{post.title}</Link></li>
        ))}
      </ul>
    </div>
  );
};

export default Home;