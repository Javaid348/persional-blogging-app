import React from 'react';
import { useParams } from 'react-router-dom';
import posts from '../data/data';

const PostDetail = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Post not found!</h2>;
  }

  return (
    <div style={postDetailStyle}>
      <h1 style={titleStyle}>{post.title}</h1>
      <p style={metaStyle}>
        By {post.author} on {post.date}
      </p>
      <div dangerouslySetInnerHTML={{ __html: post.content }} style={contentStyle} />
    </div>
  );
};

const postDetailStyle = {
  maxWidth: '800px',
  margin: '20px auto',
  padding: '20px',
  backgroundColor: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  borderRadius: '8px',
};

const titleStyle = {
  fontSize: '2.5rem',
  marginBottom: '0.8rem',
  color: '#333',
};

const metaStyle = {
  fontSize: '1rem',
  color: '#666',
  marginBottom: '1.5rem',
  borderBottom: '1px solid #eee',
  paddingBottom: '1rem',
};

const contentStyle = {
  lineHeight: '1.6',
  color: '#444',
};

export default PostDetail;
