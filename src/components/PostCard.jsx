import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>
        <Link to={`/post/${post.id}`} style={linkStyle}>{post.title}</Link>
      </h2>
      <p style={metaStyle}>
        By {post.author} on {post.date}
      </p>
      <p>{post.excerpt}</p>
      <Link to={`/post/${post.id}`} style={readMoreLinkStyle}>Read More</Link>
    </div>
  );
};

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '1.5rem',
  marginBottom: '1.5rem',
  backgroundColor: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
};

const titleStyle = {
  fontSize: '1.8rem',
  marginBottom: '0.5rem',
};

const metaStyle = {
  fontSize: '0.9rem',
  color: '#666',
  marginBottom: '1rem',
};

const linkStyle = {
  textDecoration: 'none',
  color: '#333',
};

const readMoreLinkStyle = {
  display: 'inline-block',
  marginTop: '1rem',
  padding: '0.6rem 1.2rem',
  backgroundColor: '#007bff',
  color: '#fff',
  textDecoration: 'none',
  borderRadius: '5px',
};

export default PostCard;
