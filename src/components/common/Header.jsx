import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if a link is active
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <>
      {/* Header Styles */}
      <style>{`
        /* Scrolling Top Bar */
        .top-bar {
          background: #1a1a1a;
          color: white;
          font-size: 12px;
          padding: 8px 0;
          border-bottom: 1px solid #2a2a2a;
          overflow: hidden;
          white-space: nowrap;
          position: relative;
          z-index: 10000;
        }

        .top-bar-track {
          display: inline-block;
          animation: scroll-left 25s linear infinite;
        }

        .top-bar-content {
          display: inline-block;
          padding-right: 50px;
          letter-spacing: 0.05em;
          font-weight: 300;
        }

        .top-bar-content span {
          color: #9E8356;
          font-weight: 400;
        }

        .top-bar-content .separator {
          color: #4a4a4a;
          margin: 0 20px;
        }

        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .top-bar:hover .top-bar-track {
          animation-play-state: paused;
        }

        /* Navbar Styles */
        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 9999;
          transition: all 0.3s ease;
        }

        .navbar-scrolled {
          background: white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .main-nav {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }

        .navbar-scrolled .main-nav {
          background: white;
          backdrop-filter: none;
          border-bottom: 1px solid #f3f4f6;
        }

        .main-nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 70px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .logo-text {
          font-size: 24px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #FFFFFF;
          text-shadow: 0 2px 8px rgba(0,0,0,0.4);
          transition: all 0.3s ease;
        }

        .navbar-scrolled .logo-text {
          color: #2E2E2E;
          text-shadow: none;
        }

        .logo-text span {
          color: #9E8356;
        }

        .logo-location {
          display: none;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.8);
          border-left: 2px solid #9E8356;
          padding-left: 8px;
          transition: all 0.3s ease;
        }

        .navbar-scrolled .logo-location {
          color: #6B5637;
        }

        @media (min-width: 640px) {
          .logo-location {
            display: inline;
          }
        }

        .nav-links {
          display: none;
          align-items: center;
          gap: 28px;
        }

        @media (min-width: 768px) {
          .nav-links {
            display: flex;
          }
        }

        .nav-links a {
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.95);
          text-decoration: none;
          transition: all 0.3s ease;
          padding-bottom: 4px;
          border-bottom: 2px solid transparent;
          text-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }

        .navbar-scrolled .nav-links a {
          color: #2E2E2E;
          text-shadow: none;
        }

        .nav-links a:hover {
          color: #9E8356;
        }

        .navbar-scrolled .nav-links a:hover {
          color: #9E8356;
        }

        .nav-links a.active {
          color: #9E8356;
          border-bottom-color: #9E8356;
        }

        .navbar-scrolled .nav-links a.active {
          color: #9E8356;
          border-bottom-color: #9E8356;
        }

        .contact-btn {
          background: #9E8356;
          color: white;
          padding: 8px 24px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        .contact-btn:hover {
          background: #6B5637;
          transform: scale(1.02);
        }

        .navbar-scrolled .contact-btn {
          box-shadow: none;
        }

        .mobile-menu-btn {
          display: block;
          font-size: 28px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px 8px;
          color: white;
          text-shadow: 0 2px 8px rgba(0,0,0,0.4);
          transition: all 0.3s ease;
        }

        .navbar-scrolled .mobile-menu-btn {
          color: #2E2E2E;
          text-shadow: none;
        }

        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none;
          }
        }

        .mobile-menu {
          display: none;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          padding: 20px 24px;
          flex-direction: column;
          gap: 12px;
        }

        .mobile-menu.open {
          display: flex;
        }

        .mobile-menu a {
          font-size: 15px;
          font-weight: 500;
          color: #2E2E2E;
          text-decoration: none;
          padding: 8px 0;
          border-bottom: 1px solid #f3f4f6;
          transition: all 0.2s ease;
        }

        .mobile-menu a:hover {
          color: #9E8356;
        }

        .mobile-menu a:last-child {
          border-bottom: none;
        }

        .mobile-menu a.active {
          color: #9E8356;
        }

        .mobile-contact-btn {
          background: #9E8356;
          color: white;
          padding: 10px 20px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          width: 100%;
          margin-top: 8px;
          transition: all 0.2s ease;
        }

        .mobile-contact-btn:hover {
          background: #6B5637;
        }

        @media (max-width: 640px) {
          .top-bar-content {
            font-size: 10px;
            padding-right: 30px;
          }
          
          .top-bar-content .separator {
            margin: 0 10px;
          }
        }
      `}</style>

      {/* ====== NAVBAR ====== */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        {/* Scrolling Top Bar */}
        <div className="top-bar">
          <div className="top-bar-track">
            <span className="top-bar-content">
              <span>✦</span> Experience Luxury at The Demo Hotel <span className="separator">|</span>
              <span>✦</span> Award-Winning Business Hotel <span className="separator">|</span>
              <span>✦</span> 39 Luxurious Rooms & Suites <span className="separator">|</span>
              <span>✦</span> Multi-Cuisine Restaurant & Bar <span className="separator">|</span>
              <span>✦</span> Conference & Banquet Facilities <span className="separator">|</span>
              <span>✦</span> 24/7 Room Service & Amenities <span className="separator">|</span>
              <span>✦</span> Prime Location Near Railway Station <span className="separator">|</span>
              <span>✦</span> Book Direct for Best Rates
            </span>
            <span className="top-bar-content">
              <span>✦</span> Experience Luxury at The Demo Hotel <span className="separator">|</span>
              <span>✦</span> Award-Winning Business Hotel <span className="separator">|</span>
              <span>✦</span> 39 Luxurious Rooms & Suites <span className="separator">|</span>
              <span>✦</span> Multi-Cuisine Restaurant & Bar <span className="separator">|</span>
              <span>✦</span> Conference & Banquet Facilities <span className="separator">|</span>
              <span>✦</span> 24/7 Room Service & Amenities <span className="separator">|</span>
              <span>✦</span> Prime Location Near Railway Station <span className="separator">|</span>
              <span>✦</span> Book Direct for Best Rates
            </span>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="main-nav">
          <div className="main-nav-inner">
            <Link to="/" className="logo">
              <span className="logo-text"><span>The</span> Demo Hotel</span>
              <span className="logo-location">Place</span>
            </Link>
            
            <div className="nav-links">
              <Link to="/" className={isActive('/') ? 'active' : ''}>
                Home
              </Link>
              <Link to="/accommodations" className={isActive('/accommodations') ? 'active' : ''}>
                Accommodations
              </Link>
              <Link to="/dining" className={isActive('/dining') ? 'active' : ''}>
                Dining
              </Link>
              <Link to="/experiences" className={isActive('/experiences') ? 'active' : ''}>
                Experiences
              </Link>
              <Link to="/gallery" className={isActive('/gallery') ? 'active' : ''}>
                Gallery
              </Link>
              <Link to="/location" className={isActive('/location') ? 'active' : ''}>
                Location
              </Link>
              <button className="contact-btn">Contact Us</button>
            </div>
            
            <button 
              className="mobile-menu-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/accommodations" className={isActive('/accommodations') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
            Accommodations
          </Link>
          <Link to="/dining" className={isActive('/dining') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
            Dining
          </Link>
          <Link to="/experiences" className={isActive('/experiences') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
            Experiences
          </Link>
          <Link to="/gallery" className={isActive('/gallery') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
            Gallery
          </Link>
          <Link to="/location" className={isActive('/location') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
            Location
          </Link>
          <button className="mobile-contact-btn" onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </button>
        </div>
      </nav>
    </>
  );
};

export default Header;