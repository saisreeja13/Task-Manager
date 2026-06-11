import React from "react";
import "./Footer.css";
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-column">
          <h4>Responsive Footer</h4>
          <p><strong>Contact Us</strong></p>
          <p><FaPhoneAlt className="icon" /> +91 77xxxxxxxx</p>
          <p><FaEnvelope className="icon" /> yourmail@gmail.com</p>
        </div>

        <div className="footer-column">
          <h4>About</h4>
          <ul>
            <li><a ><Link to='/'>Home</Link></a></li>
            <li><a ><Link to='/aboutUs'>About</Link></a></li>
            <li><a href="#">Projects</a></li>
            <li><a ><Link to='/contactUs'>Contact</Link></a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Social Media</h4>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © Your Copyright 2023 All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
