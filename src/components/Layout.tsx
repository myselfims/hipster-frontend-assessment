import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => (
  <div className="pt-20 px-4">
    <nav className="mb-4 space-x-4">
      <Link to="/" className="text-blue-600 hover:underline">Home</Link>
      <Link to="/about" className="text-blue-600 hover:underline">About</Link>
      <Link to="/contact" className="text-blue-600 hover:underline">Contact</Link>
    </nav>
    {children}
  </div>
);

export default Layout;