import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from './AppContext';

const PostDetail = () => {
  const { posts } = useApp();
  const { postId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const id = parseInt(postId);
  const post = posts.find((p) => p.id === id);

  if (!post) return <p>Post not found.</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      {posts.some(p => p.id === id - 1) && <button onClick={() => navigate(`/posts/${id - 1}`, { state: { fromPostId: id } })}>Previous</button>}
      {posts.some(p => p.id === id + 1) && <button onClick={() => navigate(`/posts/${id + 1}`, { state: { fromPostId: id } })}>Next</button>}
      {location.state && <p>Navigated from post ID: {location.state.fromPostId}</p>}
    </div>
  );
};

export default PostDetail;