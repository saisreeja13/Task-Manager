import React from 'react';
import './AboutUs.css';

const teamMembers = [
  { id: 1, name: "Nicole Ward", role: "Senior Account Director", color: "#f4a300" },
  { id: 2, name: "Victoria", role: "Senior Account Director", color: "#f47d2e" },
  { id: 3, name: "Jennifer", role: "Account Director", color: "#d4145a" },
  { id: 4, name: "Vivanco", role: "Account Director", color: "#7f56d9" },
  { id: 5, name: "Rachel Cullitan", role: "Account Director", color: "#2196f3" },
];

const AboutUs = () => {
  return (
    <div className="about-container">
      <div className="about-left">
        <h2 className="about-heading">
          <span style={{ color: '#6a1b9a' }}>About </span>
          <span style={{ color: '#6a1b9a' }}>Us</span>
        </h2>
        <p className="about-paragraph">
          Our team is your team. When your mission is to be better, faster and smarter, you need the best people
          driving your vision forward. You need people who can create focused marketing strategies that align with
          business goals, who can infuse their creativity into groundbreaking campaigns, and who can analyze data
          to optimize every tactic along the way. You need Walker Sands. Get to know your team below.
        </p>
        <p className="about-cta">
          <strong>You need Walker Sands. Get to know your team below.</strong>
        </p>
      </div>

      <div className="about-right">
        {teamMembers.map(member => (
          <div className="team-member" key={member.id}>
            <div className="circle" style={{ backgroundColor: '#6a1b9a' }}>{member.id}</div>
            <div className="team-info">
              <span className="role">{member.role}</span>
              <h4 className="name">{member.name}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
