import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import image1 from '../images/college_logo.png';

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <img src={image1} alt="College Logo" className="college-logo" />
        <h3>Admin Portal</h3>
        <h1>ADARSH EDUCATIONAL INSTITUTIONS</h1>
        <p>Manage results, updates, and student performance efficiently.</p>

        <div className="home-actions">
          {/* Actions if needed, otherwise removed to focus on cards */}
        </div>
      </div>

      <div className="boxes-container">
        <Link to="/upload" className="card">
          <h3>Results Management</h3>
          <p>Upload and process student result PDFs.</p>
        </Link>
        <Link to="/upload-updates" className="card">
          <h3>Campus Updates</h3>
          <p>Post announcements and notifications.</p>
        </Link>
        <Link to="/students" className="card">
          <h3>Student Directory</h3>
          <p>View and manage student records.</p>
        </Link>
        <Link to="/admin/dashboard" className="card">
          <h3>Performance Analysis</h3>
          <p>Visualize branch-wise performance data.</p>
        </Link>
      </div>

      <footer className="home-footer">
        <p>&copy; {new Date().getFullYear()} Developed by M. Chiranjeevi & K. Leelamohan (2022-2026)</p>
      </footer>
    </div>
  );
}

export default Home;