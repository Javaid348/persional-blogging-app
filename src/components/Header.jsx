import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={headerStyle}>
      <h1 style={h1Style}><Link to="/" style={linkStyle}>My Personal Blog</Link></h1>
      <nav>
        <ul style={ulStyle}>
          <li style={liStyle}><Link to="/" style={linkStyle}>Home</Link></li>
          {/* Add more navigation links here if needed */}
        </ul>
      </nav>
    </header>
  );
};

const headerStyle = {
  background: '#333',
  color: '#fff',
  padding: '1rem',
  textAlign: 'center',
};

const h1Style = {
  margin: '0',
};

const ulStyle = {
  listStyle: 'none',
  padding: '0',
  display: 'flex',
  justifyContent: 'center',
};

const liStyle = {
  margin: '0 15px',
};

const linkStyle = {
  color: '#fff',
  textDecoration: 'none',
};

export default Header;
