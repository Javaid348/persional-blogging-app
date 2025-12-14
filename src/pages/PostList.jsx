import React from 'react';
import PostCard from '../components/PostCard.jsx';
import posts from '../data/data';

const PostList = () => {
  return (
    <div style={postListStyle}>
      <h1 style={headingStyle}>All Blog Posts</h1>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

const postListStyle = {
  maxWidth: '800px',
  margin: '20px auto',
  padding: '20px',
};

const headingStyle = {
  textAlign: 'center',
  marginBottom: '30px',
  color: '#333',
};

export default PostList;
