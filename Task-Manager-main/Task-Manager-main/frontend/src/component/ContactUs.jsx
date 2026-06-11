import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contact-container">
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>Any questions or remarks? Just write us a message!</p>

        <form className="contact-form">
          <input type="email" placeholder="Enter a valid email address" required />
          <input type="text" placeholder="Enter your Name" required />
          <button type="submit">SUBMIT</button>
        </form>
      </div>

      {/* <div className="contact-info">
        <div className="info-card">
          <div className="icon-circle">
            <span role="img" aria-label="run">🏃‍♂️</span>
          </div>
          <h4>ABOUT CLUB</h4>
          <p>Running Guide<br />Workouts</p>
        </div>

        <div className="info-card">
          <div className="icon-circle">
            <span role="img" aria-label="phone">📞</span>
          </div>
          <h4>PHONE (LANDLINE)</h4>
          <p>+912 3 567 8987<br />+912 5 252 3336</p>
        </div>

        <div className="info-card">
          <div className="icon-circle">
            <span role="img" aria-label="location">📍</span>
          </div>
          <h4>OUR OFFICE LOCATION</h4>
          <p>
            The Interior Design Studio Company<br />
            The Courtyard, Al Quoz 1, Colorado, USA
          </p>
        </div>
      </div> */}
    </div>
  );
};

export default ContactUs;
