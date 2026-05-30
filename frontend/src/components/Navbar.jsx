import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="nav-logo">📦 ProductManager</NavLink>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active-link' : ''} style={{ marginRight: '10px' }}>Dashboard</NavLink>
          <NavLink to="/add" className={({ isActive }) => isActive ? 'active-link' : ''}>Add Product</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;