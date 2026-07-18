import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-box">
          <h2>Harmoni Event Management</h2>

          <p>
            We organize unforgettable events with creativity,
            perfection, and professional management services.
          </p>
        </div>

        {/* Social Media Links */}
        <div className="footer-box">
          <h3>Follow Us</h3>

          <div className="footer-links">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
            >
              Twitter
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="footer-box">
          <h3>Contact Info</h3>

          <p>Email: info@harmonieventmanagement.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Ahmedabad, Gujarat, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Harmoni Event Management. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer