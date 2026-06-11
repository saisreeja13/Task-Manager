import React from 'react';
import './welcome.css';
import illustration from '../assets/Images/task-manager.webp'; // Make sure this is your screenshot

const LandingPage = () => {
  return (
    <div className="landing-page">
      
      <div className="illustration-container">
      <div className="text-section">
        <h2>Task Manager Illustration</h2>
        <p>
          Task manager vector design concept. To do list application landing
          page template. Software development process and project management
          activities.
        </p>
        <button className="read-more-btn">Read More</button>
      </div>
      <div className="image-section">
        <img src={illustration} alt="Task Manager Illustration" />
      </div>
    </div>
    </div>
  );
};

export default LandingPage;
