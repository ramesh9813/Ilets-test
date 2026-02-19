import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing-container">
      <h1>IELTS Practice & Evaluation</h1>
      <p>Master your IELTS skills with AI-powered feedback.</p>
      <div className="actions">
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/register" className="btn btn-secondary">Register</Link>
      </div>
    </div>
  );
};

export default Landing;
