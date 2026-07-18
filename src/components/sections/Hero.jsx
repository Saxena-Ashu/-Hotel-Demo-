import React, { useState, useEffect } from 'react';
import Header from '../common/Header';

const Hero = () => {
  // State for rotating background images
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // State for Contact Us popup
  const [showContactPopup, setShowContactPopup] = useState(false);

  // Array of background images
  const backgroundImages = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1584132967338-7eeb4f5d6e2e?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=900&fit=crop'
  ];

  // Rotate background images every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (showContactPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showContactPopup]);

  return (
    <>
      {/* ====== INLINE STYLES ====== */}
      <style>{`
        /* Reset and Base */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', 'Poppins', sans-serif;
          background: #FFFFFF;
          color: #2E2E2E;
          overflow-x: hidden;
        }

        h1, h2, h3, h4, h5 {
          font-family: 'Playfair Display', serif;
          font-weight: 600;
        }

        .font-display {
          font-family: 'Playfair Display', serif;
        }

        .font-body {
          font-family: 'Inter', 'Poppins', sans-serif;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transition: background-image 1s ease-in-out;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
        }

        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          color: white;
          padding: 0 16px;
          max-width: 896px;
          margin: 0 auto;
        }

        .hero-title {
          font-size: 48px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 16px;
          text-shadow: 0 4px 8px rgba(0,0,0,0.3);
        }

        @media (min-width: 640px) {
          .hero-title {
            font-size: 60px;
          }
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 72px;
          }
        }

        @media (min-width: 1024px) {
          .hero-title {
            font-size: 84px;
          }
        }

        .hero-subtitle {
          font-size: 20px;
          font-weight: 300;
          margin-bottom: 32px;
          color: rgba(255, 255, 255, 0.95);
          text-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        @media (min-width: 640px) {
          .hero-subtitle {
            font-size: 24px;
          }
        }

        @media (min-width: 768px) {
          .hero-subtitle {
            font-size: 28px;
          }
        }

        .hero-book-btn {
          background: #9E8356;
          color: white;
          padding: 14px 40px;
          border-radius: 9999px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 16px;
          box-shadow: 0 10px 30px rgba(158, 131, 86, 0.3);
        }

        .hero-book-btn:hover {
          background: #6B5637;
          transform: scale(1.05);
          box-shadow: 0 15px 40px rgba(158, 131, 86, 0.4);
        }

        .image-dots {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          gap: 12px;
        }

        .image-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.4);
          cursor: pointer;
          transition: all 0.3s;
          border: none;
          padding: 0;
        }

        .image-dot.active {
          background: #9E8356;
          width: 30px;
          border-radius: 5px;
        }

        .image-dot:hover {
          background: rgba(255, 255, 255, 0.8);
        }

        /* About Section - White Background */
        .about-section {
          padding: 80px 24px 40px;
          max-width: 800px;
          margin: 0 auto;
          background: #FFFFFF;
          text-align: center;
        }

        .about-label {
          color: #9E8356;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: inline-block;
          margin-bottom: 12px;
        }

        .about-title {
          font-size: 32px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          line-height: 1.2;
          margin-bottom: 16px;
        }

        @media (min-width: 640px) {
          .about-title {
            font-size: 40px;
          }
        }

        .about-description {
          color: #4A3F33;
          line-height: 1.8;
          font-size: 15px;
          max-width: 700px;
          margin: 0 auto 20px;
        }

        .about-features {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px 32px;
          margin: 20px 0 24px;
        }

        .about-feature {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #4A3F33;
        }

        .about-feature .check {
          color: #9E8356;
          font-weight: 700;
          font-size: 16px;
        }

        .about-read-more {
          background: transparent;
          color: #9E8356;
          border: 2px solid #9E8356;
          padding: 10px 32px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }

        .about-read-more:hover {
          background: #9E8356;
          color: white;
        }

        /* Highlights Section - Floral Design (#d4a373) */
        .highlights-section {
          padding: 60px 24px 80px;
          background: #d4a373;
          position: relative;
          overflow: hidden;
        }

        .highlights-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 25%),
            radial-gradient(circle at 90% 80%, rgba(255, 255, 255, 0.06) 0%, transparent 30%),
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.04) 0%, transparent 40%),
            radial-gradient(circle at 20% 40%, rgba(255, 255, 255, 0.1) 2px, transparent 2px),
            radial-gradient(circle at 80% 60%, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
            radial-gradient(circle at 40% 80%, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
            radial-gradient(circle at 60% 20%, rgba(255, 255, 255, 0.07) 2px, transparent 2px),
            radial-gradient(ellipse at 15% 70%, rgba(255, 255, 255, 0.05) 8px, transparent 8px),
            radial-gradient(ellipse at 85% 30%, rgba(255, 255, 255, 0.04) 8px, transparent 8px);
          pointer-events: none;
          z-index: 0;
        }

        .highlights-section::after {
          content: '✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿';
          position: absolute;
          top: 10px;
          left: 0;
          right: 0;
          text-align: center;
          font-size: 14px;
          letter-spacing: 20px;
          color: rgba(255, 255, 255, 0.06);
          white-space: nowrap;
          pointer-events: none;
          z-index: 0;
          transform: rotate(-2deg);
        }

        .highlights-title {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #FFFFFF;
          text-align: center;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .highlights-subtitle {
          text-align: center;
          color: rgba(255, 255, 255, 0.85);
          font-size: 14px;
          font-weight: 300;
          margin-bottom: 40px;
          position: relative;
          z-index: 1;
          letter-spacing: 0.05em;
        }

        .highlights-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          max-width: 1000px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        @media (min-width: 640px) {
          .highlights-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .highlight-item {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          padding: 28px 16px;
          border-radius: 16px;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(255, 255, 255, 0.15);
          position: relative;
          overflow: hidden;
        }

        .highlight-item:hover {
          transform: translateY(-8px);
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.3);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .highlight-icon {
          font-size: 32px;
          display: block;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }

        .highlight-label {
          font-size: 13px;
          font-weight: 500;
          color: #FFFFFF;
          line-height: 1.4;
          position: relative;
          z-index: 1;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }

        /* Rooms Section - White Background */
        .rooms-section {
          padding: 80px 24px;
          max-width: 1100px;
          margin: 0 auto;
          background: #FFFFFF;
        }

        .rooms-title {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          text-align: center;
          margin-bottom: 12px;
        }

        .rooms-description {
          text-align: center;
          color: #4A3F33;
          font-size: 15px;
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto 40px;
        }

        .rooms-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
          max-width: 900px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .rooms-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .room-card {
          background: #F8F5EF;
          border-radius: 16px;
          padding: 30px 24px;
          text-align: center;
          transition: all 0.3s;
          border: 1px solid transparent;
        }

        .room-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
          border-color: #9E8356;
        }

        .room-icon {
          font-size: 36px;
          display: block;
          margin-bottom: 12px;
        }

        .room-name {
          font-size: 18px;
          font-family: 'Playfair Display', serif;
          font-weight: 600;
          color: #2E2E2E;
          margin-bottom: 8px;
        }

        .room-desc {
          font-size: 14px;
          color: #4A3F33;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .room-learn-more {
          background: transparent;
          color: #9E8356;
          border: 2px solid #9E8356;
          padding: 8px 24px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }

        .room-learn-more:hover {
          background: #9E8356;
          color: white;
        }

        /* Dining Section - Floral Design (#d4a373) */
        .dining-section {
          padding: 80px 24px;
          background: #d4a373;
          position: relative;
          overflow: hidden;
        }

        .dining-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.06) 0%, transparent 30%),
            radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.04) 0%, transparent 30%),
            radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 40%);
          pointer-events: none;
          z-index: 0;
        }

        .dining-section::after {
          content: '✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿';
          position: absolute;
          bottom: 10px;
          left: 0;
          right: 0;
          text-align: center;
          font-size: 12px;
          letter-spacing: 15px;
          color: rgba(255, 255, 255, 0.05);
          white-space: nowrap;
          pointer-events: none;
          z-index: 0;
        }

        .dining-inner {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
          text-align: center;
        }

        .dining-title {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 12px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .dining-description {
          color: rgba(255, 255, 255, 0.9);
          font-size: 15px;
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto 24px;
        }

        .dining-learn-more {
          background: rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          border: 2px solid rgba(255, 255, 255, 0.3);
          padding: 10px 32px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          backdrop-filter: blur(10px);
        }

        .dining-learn-more:hover {
          background: #FFFFFF;
          color: #2E2E2E;
          border-color: #FFFFFF;
        }

        /* Conference Section - White Background */
        .conference-section {
          padding: 80px 24px;
          max-width: 900px;
          margin: 0 auto;
          background: #FFFFFF;
          text-align: center;
        }

        .conference-title {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 12px;
        }

        .conference-description {
          color: #4A3F33;
          font-size: 15px;
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto 24px;
        }

        .conference-learn-more {
          background: transparent;
          color: #9E8356;
          border: 2px solid #9E8356;
          padding: 10px 32px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }

        .conference-learn-more:hover {
          background: #9E8356;
          color: white;
        }

        /* Activities Section - Floral Design (#d4a373) */
        .activities-section {
          padding: 80px 24px;
          background: #d4a373;
          position: relative;
          overflow: hidden;
        }

        .activities-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.05) 0%, transparent 25%),
            radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.04) 0%, transparent 25%);
          pointer-events: none;
          z-index: 0;
        }

        .activities-section::after {
          content: '✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿ ✦ ✿ ❀ ✿';
          position: absolute;
          top: 10px;
          left: 0;
          right: 0;
          text-align: center;
          font-size: 12px;
          letter-spacing: 15px;
          color: rgba(255, 255, 255, 0.05);
          white-space: nowrap;
          pointer-events: none;
          z-index: 0;
        }

        .activities-inner {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
          text-align: center;
        }

        .activities-title {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 12px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .activities-description {
          color: rgba(255, 255, 255, 0.9);
          font-size: 15px;
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto 24px;
        }

        .activities-learn-more {
          background: rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          border: 2px solid rgba(255, 255, 255, 0.3);
          padding: 10px 32px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          backdrop-filter: blur(10px);
        }

        .activities-learn-more:hover {
          background: #FFFFFF;
          color: #2E2E2E;
          border-color: #FFFFFF;
        }

        /* Floating Contact Button */
        .floating-contact-btn {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 9998;
          background: #9E8356;
          color: white;
          padding: 14px 28px;
          border-radius: 9999px;
          font-size: 15px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(158, 131, 86, 0.4);
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .floating-contact-btn:hover {
          background: #6B5637;
          transform: scale(1.05);
          box-shadow: 0 15px 40px rgba(158, 131, 86, 0.5);
        }

        .floating-contact-btn .icon {
          font-size: 18px;
        }

        /* Contact Popup Overlay */
        .popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(8px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .popup-content {
          background: white;
          border-radius: 20px;
          padding: 40px;
          max-width: 500px;
          width: 100%;
          position: relative;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
        }

        .popup-close {
          position: absolute;
          top: 16px;
          right: 20px;
          background: none;
          border: none;
          font-size: 28px;
          cursor: pointer;
          color: #9ca3af;
          transition: color 0.2s;
          padding: 4px 8px;
        }

        .popup-close:hover {
          color: #2E2E2E;
        }

        .popup-title {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 8px;
        }

        .popup-subtitle {
          color: #9E8356;
          font-size: 14px;
          margin-bottom: 24px;
        }

        .popup-divider {
          height: 1px;
          background: #f3f4f6;
          margin: 20px 0;
        }

        .contact-info-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 10px 0;
          color: #4A3F33;
          font-size: 15px;
        }

        .contact-info-item .icon {
          font-size: 20px;
          width: 36px;
          text-align: center;
          color: #9E8356;
          flex-shrink: 0;
        }

        .contact-info-item .label {
          font-weight: 500;
          color: #2E2E2E;
        }

        .popup-social {
          display: flex;
          gap: 16px;
          margin-top: 20px;
          justify-content: center;
        }

        .popup-social a {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #f3f4f6;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: #2E2E2E;
          font-size: 20px;
          transition: all 0.3s;
        }

        .popup-social a:hover {
          background: #9E8356;
          color: white;
          transform: translateY(-3px);
        }

        @media (max-width: 640px) {
          .floating-contact-btn {
            padding: 12px 20px;
            font-size: 13px;
            bottom: 20px;
            right: 20px;
          }
          
          .popup-content {
            padding: 28px 20px;
          }
          
          .popup-title {
            font-size: 24px;
          }

          .highlights-grid {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .highlight-item {
            padding: 20px 12px;
          }

          .highlight-icon {
            font-size: 26px;
          }

          .highlight-label {
            font-size: 12px;
          }

          .rooms-grid {
            grid-template-columns: 1fr;
          }

          .room-card {
            padding: 24px 20px;
          }
        }
      `}</style>

      {/* ====== HEADER ====== */}
      <Header />

      {/* ====== HERO SECTION ====== */}
      <section 
        className="hero-section"
        style={{ 
          backgroundImage: `url("${backgroundImages[currentImageIndex]}")`,
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="hero-overlay"></div>
        
        <div className="hero-content">
          <h1 className="hero-title">The Demo Hotel, Place</h1>
          <p className="hero-subtitle">Where Luxury Meets Comfort</p>
          <button className="hero-book-btn">Book Your Stay</button>
        </div>

        <div className="image-dots">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              className={`image-dot ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ====== ABOUT SECTION (White) ====== */}
      <section className="about-section">
        <span className="about-label">ABOUT US</span>
        <h2 className="about-title">Welcome to Place</h2>
        <p className="about-description">
          The Demo Hotel Place Hotel is located at XYZ, Place, 
          and is among the best hotels in Bareilly. Located very close to the railway station, 
          this business hotel in Bareilly offers easy access to nearby commercial and business destinations.
        </p>
        
        <div className="about-features">
          <div className="about-feature">
            <span className="check">✓</span> Near Railway Station
          </div>
          <div className="about-feature">
            <span className="check">✓</span> Business Hub Access
          </div>
          <div className="about-feature">
            <span className="check">✓</span> Heritage Hotel
          </div>
          <div className="about-feature">
            <span className="check">✓</span> Premium Amenities
          </div>
        </div>
        
        <button className="about-read-more">Read More</button>
      </section>

      {/* ====== HIGHLIGHTS SECTION (#d4a373 with Floral) ====== */}
      <section className="highlights-section">
        <h2 className="highlights-title">Our Highlights</h2>
        <p className="highlights-subtitle">Discover what makes The Demo Hotel Place truly special</p>
        
        <div className="highlights-grid">
          <div className="highlight-item">
            <span className="highlight-icon">🏢</span>
            <span className="highlight-label">Located in proximity to the commercial & business hubs</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">🚿</span>
            <span className="highlight-label">24 hrs Hot & Cold Water</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">⚡</span>
            <span className="highlight-label">24 hrs Power Backup</span>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">🧺</span>
            <span className="highlight-label">Laundry Service</span>
          </div>
        </div>
      </section>

      {/* ====== ROOMS SECTION (White) ====== */}
      <section className="rooms-section">
        <h2 className="rooms-title">Best Rooms & Suites in Place</h2>
        <p className="rooms-description">
          The Demo Hotel Place is renowned for offering the best rooms and suites in Place. 
          This Place hotel offers superior comfort in its Executive Rooms, Superior Rooms and Suites. 
          All the rooms come with standard amenities.
        </p>
        
        <div className="rooms-grid">
          <div className="room-card">
            <span className="room-icon">🛏️</span>
            <h3 className="room-name">Executive Room</h3>
            <p className="room-desc">Superior comfort for business travelers</p>
            <button className="room-learn-more">LEARN MORE</button>
          </div>
          <div className="room-card">
            <span className="room-icon">🛋️</span>
            <h3 className="room-name">Superior Room</h3>
            <p className="room-desc">Spacious and elegantly designed</p>
            <button className="room-learn-more">LEARN MORE</button>
          </div>
          <div className="room-card">
            <span className="room-icon">👑</span>
            <h3 className="room-name">Suite</h3>
            <p className="room-desc">Luxurious suites with premium amenities</p>
            <button className="room-learn-more">LEARN MORE</button>
          </div>
        </div>
      </section>

      {/* ====== DINING SECTION (#d4a373 with Floral) ====== */}
      <section className="dining-section">
        <div className="dining-inner">
          <h2 className="dining-title">Best Restaurant & Bar in Bareilly</h2>
          <p className="dining-description">
            The Demo Hotel Place has one of the best multi-cuisine restaurants in Place. 
            A business trip is best complemented with sumptuous food and we treat you with 
            an amazing range of cuisines and spirits.
          </p>
          <button className="dining-learn-more">LEARN MORE</button>
        </div>
      </section>

      {/* ====== CONFERENCE SECTION (White) ====== */}
      <section className="conference-section">
        <h2 className="conference-title">Conference Hall</h2>
        <p className="conference-description">
          We invite you to host business meetings and events in style at The Demo Hotel Place Hotel, 
          which is renowned for its conference hall facilities.
        </p>
        <button className="conference-learn-more">LEARN MORE</button>
      </section>

      {/* ====== ACTIVITIES SECTION (#d4a373 with Floral) ====== */}
      <section className="activities-section">
        <div className="activities-inner">
          <h2 className="activities-title">Activities</h2>
          <p className="activities-description">
            Guests can take advantage of our recreation activities like carrom, chess, cards, etc. 
            Excursions to nearby hill stations and national parks can also be co-ordinated.
          </p>
          <button className="activities-learn-more">LEARN MORE</button>
        </div>
      </section>

      {/* ====== FLOATING CONTACT BUTTON ====== */}
      <button 
        className="floating-contact-btn"
        onClick={() => setShowContactPopup(true)}
      >
        <span className="icon">📞</span> Contact Us
      </button>

      {/* ====== CONTACT POPUP ====== */}
      {showContactPopup && (
        <div className="popup-overlay" onClick={() => setShowContactPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setShowContactPopup(false)}>×</button>
            
            <h2 className="popup-title">Get in Touch</h2>
            <p className="popup-subtitle">We'd love to hear from you</p>
            
            <div className="popup-divider"></div>
            
            <div className="contact-info-item">
              <span className="icon">📍</span>
              <div>
                <div className="label">Address</div>
                <div>abc</div>
              </div>
            </div>
            
            <div className="contact-info-item">
              <span className="icon">📞</span>
              <div>
                <div className="label">Phone</div>
                <div>+91 352352 <span style={{fontSize:'12px', color:'#6b7280'}}>| Reservation</span></div>
                <div style={{ fontSize: '13px', color: '#6b7280' }}>+91 3523523 <span style={{fontSize:'12px'}}>| Hotel</span></div>
                <div style={{ fontSize: '13px', color: '#6b7280' }}>+91 53525 | +91 3523235s</div>
              </div>
            </div>
            
            <div className="contact-info-item">
              <span className="icon">✉️</span>
              <div>
                <div className="label">Email</div>
                <div style={{ color: '#9E8356' }}>booking@leisurehotels.in</div>
              </div>
            </div>
            
            <div className="popup-divider"></div>
            
            <div className="popup-social">
              <a href="#" aria-label="Facebook">📱</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="LinkedIn">in</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;