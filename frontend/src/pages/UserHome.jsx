import React from 'react';
import { Link } from 'react-router-dom';
import './UserHome.css';
import image1 from '../images/college_logo.png';

function UserHome() {
  return (
    <div className="user-home-container">
      <h1>Adarsh College of Engineering</h1>
      <img
        src={image1}
        alt="Adarsh College of Engineering"
        className="college-logo"
      />
      <div className="user-actions">
        <Link to="/login" className="btn btn-primary">
          Login
        </Link>
        <Link to="/register" className="btn btn-secondary">
          Sign Up
        </Link>
      </div>
    </div>
  );
}

export default UserHome;