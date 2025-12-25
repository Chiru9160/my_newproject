import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <Link className="navbar-brand" to="/">StudentResultPro</Link>

            <ul className="navbar-nav">
                <li className="nav-item">
                    <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/admin">Admin</Link>
                </li>
            </ul>

            <div className="navbar-actions">
                {/* Search or other actions can go here if needed 
                <button className="btn btn-primary btn-nav">Get Started</button>
               */}
            </div>
        </nav>
    );
}

export default Navbar;