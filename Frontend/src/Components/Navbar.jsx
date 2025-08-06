import React from 'react';
import '../App.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <img src="/logo.jpg" alt="logo" width="50" />
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navMenu">
          <ul className="navbar-nav me-3">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/opportunity">Opportunity</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          </ul>
        </div>
        <Link 
          className="btn login-btn me-2" 
          style={{ backgroundColor: '#fff', color: '#03346c', border: '1px solid #03346c' }} 
          to="/login"
        >
          Login
        </Link>
        <Link 
          className="btn text-light me-2 register-btn" 
          style={{ backgroundColor: '#03346c' }} 
          to="/register"
        >
          Register
        </Link>
      </div>
    </nav>
  );

// ...existing code...
};

export default Navbar;