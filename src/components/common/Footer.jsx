import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      {/* Footer Styles */}
      <style>{`
        .footer {
          background: #1a1a1a;
          color: #9ca3af;
          padding: 0;
        }

        .footer-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          padding: 48px 0;
          border-bottom: 1px solid #2a2a2a;
        }

        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1fr;
          }
        }

        .footer-brand .logo-text {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: white;
          display: inline-block;
        }

        .footer-brand .logo-text span {
          color: #9E8356;
        }

        .footer-brand .logo-location {
          display: inline;
          font-size: 12px;
          color: #6b7280;
          border-left: 2px solid #9E8356;
          padding-left: 8px;
          margin-left: 8px;
        }

        .footer-brand p {
          color: #6b7280;
          font-size: 14px;
          line-height: 1.6;
          margin-top: 12px;
          max-width: 300px;
        }

        .footer-heading {
          color: white;
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 10px;
        }

        .footer-links a {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }

        .footer-links a:hover {
          color: #9E8356;
        }

        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
          font-size: 14px;
          color: #9ca3af;
        }

        .footer-contact-item .icon {
          color: #9E8356;
          font-size: 16px;
          width: 20px;
          text-align: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-contact-item .label {
          color: #6b7280;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .footer-social {
          display: flex;
          gap: 12px;
          margin-top: 16px;
        }

        .footer-social a {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #2a2a2a;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: #9ca3af;
          font-size: 18px;
          transition: all 0.3s;
        }

        .footer-social a:hover {
          background: #9E8356;
          color: white;
          transform: translateY(-3px);
        }

        .footer-bottom {
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: #6b7280;
        }

        @media (min-width: 640px) {
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        .footer-bottom-links {
          display: flex;
          gap: 20px;
        }

        .footer-bottom-links a {
          color: #6b7280;
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-bottom-links a:hover {
          color: #9E8356;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-inner">
          {/* Main Footer Grid */}
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand">
              <div>
                <span className="logo-text">
                  <span>The</span> Demo Hotel
                  <span className="logo-location">Place</span>
                </span>
              </div>
              <p>
                Experience luxury and comfort at The Demo Hotel Place, 
                the premier business hotel in the heart of Place.
              </p>
              <div className="footer-social">
                <a href="#" aria-label="Facebook">📱</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="Instagram">📷</a>
                <a href="#" aria-label="LinkedIn">in</a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/accommodations">Accommodations</Link></li>
                <li><Link to="/dining">Dining</Link></li>
                <li><Link to="/experiences">Experiences</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/location">Location</Link></li>
              </ul>
            </div>

            {/* Information */}
            <div>
              <h4 className="footer-heading">Information</h4>
              <ul className="footer-links">
                <li><Link to="/about">About Place</Link></li>
                <li><Link to="/events">Plan an Event</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/booking">Manage Booking</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="footer-heading">Get In Touch</h4>
              <div className="footer-contact-item">
                <span className="icon">📞</span>
                <div>
                  <div className="label">Reservation</div>
                  <div>+91 923123</div>
                </div>
              </div>
              <div className="footer-contact-item">
                <span className="icon">📞</span>
                <div>
                  <div className="label">Hotel</div>
                  <div>+91 8979879</div>
                </div>
              </div>
              <div className="footer-contact-item">
                <span className="icon">✉️</span>
                <div>
                  <div className="label">Email</div>
                  <div style={{ color: '#9E8356' }}>booking@leisurehotels.in</div>
                </div>
              </div>
              <div className="footer-contact-item">
                <span className="icon">📍</span>
                <div>
                  <div className="label">Address</div>
                  <div>ABC Place</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <span>© 2026 The Demo Hotel, Place. All rights reserved.</span>
            <div className="footer-bottom-links">
              <a href="/sitemap">Sitemap</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;