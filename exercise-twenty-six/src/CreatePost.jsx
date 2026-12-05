import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from './AppContext';

const CreatePost = () => {
  const { addPost } = useApp();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addPost({ title, content });
    navigate('/');
  };

  return (
    <div>
      <h2>Create a New Post</h2>
      <form onSubmit={handleSubmit}>
        <label>Title: <input value={title} onChange={(e) => setTitle(e.target.value)} required /></label>
        <br />
        <label>Content: <textarea value={content} onChange={(e) => setContent(e.target.value)} required /></label>
        <br />
        <button type="submit" className='bg-blue-800 text-white'>Create Post</button>
      </form>
    </div>
  );
};

export default CreatePost;