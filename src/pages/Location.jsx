import React from 'react';
import { Link } from 'react-router-dom';

const Location = () => {
  return (
    <>
      {/* Page Styles */}
      <style>{`
        .location-page {
          padding-top: 140px;
          background: #FFFFFF;
          min-height: 100vh;
        }

        /* Breadcrumb */
        .breadcrumb {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 20px;
        }

        .breadcrumb-list {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #6b7280;
          flex-wrap: wrap;
        }

        .breadcrumb-list a {
          color: #9E8356;
          text-decoration: none;
          transition: color 0.2s;
        }

        .breadcrumb-list a:hover {
          color: #6B5637;
        }

        .breadcrumb-separator {
          color: #d1d5db;
        }

        .breadcrumb-current {
          color: #2E2E2E;
          font-weight: 500;
        }

        /* Page Header */
        .page-header {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 30px;
          text-align: center;
        }

        .page-title {
          font-size: 36px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
        }

        @media (min-width: 640px) {
          .page-title {
            font-size: 44px;
          }
        }

        @media (min-width: 768px) {
          .page-title {
            font-size: 52px;
          }
        }

        /* Location Main Container */
        .location-main {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          background: transparent;
        }

        @media (min-width: 1024px) {
          .location-main {
            grid-template-columns: 1fr 1fr;
            gap: 50px;
          }
        }

        /* Left Column - Map */
        .map-container {
          width: 100%;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          height: 500px;
          position: relative;
          background: #f3f4f6;
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        /* Hotel Name Overlay on Map */
        .map-overlay {
          position: absolute;
          top: 30px;
          left: 30px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(10px);
          padding: 16px 24px;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          max-width: 280px;
        }

        .map-overlay .hotel-name {
          font-size: 22px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          line-height: 1.2;
        }

        .map-overlay .hotel-name span {
          color: #9E8356;
        }

        .map-overlay .hotel-location {
          font-size: 13px;
          color: #6b7280;
          margin-top: 4px;
        }

        /* Map Controls */
        .map-controls {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .map-controls button {
          padding: 8px 16px;
          border: none;
          background: white;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          color: #2E2E2E;
          transition: background 0.2s;
          border-bottom: 1px solid #f3f4f6;
        }

        .map-controls button:last-child {
          border-bottom: none;
        }

        .map-controls button:hover {
          background: #F8F5EF;
        }

        /* Right Column - Location Info */
        .location-info {
          display: flex;
          flex-direction: column;
          gap: 24px;
          background: transparent;
        }

        .info-card {
          background: transparent;
          padding: 0;
        }

        .info-card .hotel-name-large {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 4px;
        }

        .info-card .hotel-name-large span {
          color: #9E8356;
        }

        .info-card .address {
          color: #6b7280;
          font-size: 14px;
          margin-bottom: 16px;
        }

        .info-card .description {
          color: #4A3F33;
          font-size: 15px;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .get-directions-btn {
          background: #9E8356;
          color: white;
          padding: 12px 32px;
          border-radius: 9999px;
          border: none;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 15px rgba(158, 131, 86, 0.3);
        }

        .get-directions-btn:hover {
          background: #6B5637;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(158, 131, 86, 0.4);
        }

        /* Location Details Grid */
        .location-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 8px;
        }

        .detail-item {
          background: #F8F5EF;
          border-radius: 12px;
          padding: 16px;
          transition: all 0.3s;
          border: 1px solid transparent;
        }

        .detail-item:hover {
          border-color: #9E8356;
          transform: translateY(-2px);
        }

        .detail-item .icon {
          font-size: 20px;
          display: block;
          margin-bottom: 4px;
        }

        .detail-item .label {
          font-size: 11px;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .detail-item .value {
          font-size: 14px;
          font-weight: 500;
          color: #2E2E2E;
        }

        /* Brand Section */
        .brand-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
          text-align: center;
        }

        .brand-section .brand-text {
          font-size: 12px;
          letter-spacing: 0.3em;
          color: #9E8356;
          font-weight: 600;
          text-transform: uppercase;
        }

        @media (max-width: 768px) {
          .map-container {
            height: 350px;
          }

          .map-overlay {
            top: 16px;
            left: 16px;
            padding: 12px 16px;
            max-width: 200px;
          }

          .map-overlay .hotel-name {
            font-size: 18px;
          }

          .info-card .hotel-name-large {
            font-size: 24px;
          }

          .location-details-grid {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .detail-item {
            padding: 12px;
          }
        }

        @media (max-width: 480px) {
          .location-details-grid {
            grid-template-columns: 1fr;
          }

          .map-container {
            height: 280px;
          }

          .map-overlay {
            top: 12px;
            left: 12px;
            padding: 10px 14px;
            max-width: 160px;
          }

          .map-overlay .hotel-name {
            font-size: 16px;
          }

          .map-overlay .hotel-location {
            font-size: 11px;
          }

          .info-card .hotel-name-large {
            font-size: 20px;
          }
        }
      `}</style>

      <div className="location-page">
        {/* ====== BREADCRUMB ====== */}
        <div className="breadcrumb">
          <nav className="breadcrumb-list">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/">The Demo Hotel, Place</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">Location</span>
          </nav>
        </div>

        {/* ====== PAGE HEADER ====== */}
        <div className="page-header">
          <h1 className="page-title">Locations</h1>
        </div>

        {/* ====== LOCATION MAIN ====== */}
        <div className="location-main">
          {/* Left Column - Map with Overlay */}
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.876!2d79.4167!3d28.4667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a007f7e8b8b8b9%3A0x4b4b4b4b4b4b4b4b!2sBareilly%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Demo Hotel Place Location"
            ></iframe>
            
            {/* Hotel Name Overlay on Map */}
            <div className="map-overlay">
              <div className="hotel-name">
                <span>The</span> Demo Hotel, Place
              </div>
              <div className="hotel-location">📍 Place</div>
            </div>

            {/* Map Controls */}
            <div className="map-controls">
              <button>Map</button>
              <button>Satellite</button>
            </div>
          </div>

          {/* Right Column - Location Info */}
          <div className="location-info">
            <div className="info-card">
              <div className="hotel-name-large">
                <span>The</span> Demo Hotel, Place
              </div>
              <p className="address">ABC Place</p>
              <p className="description">
                The Demo Hotel Place Hotel is among the business hotels in Bareilly.
              </p>
              <button className="get-directions-btn">
                🗺️ Get Directions
              </button>
            </div>

            {/* Location Details Grid */}
            <div className="location-details-grid">
              <div className="detail-item">
                <span className="icon">🚉</span>
                <div className="label">Railway Station</div>
                <div className="value">Junction - 2 km</div>
              </div>
              <div className="detail-item">
                <span className="icon">✈️</span>
                <div className="label">Airport</div>
                <div className="value">Airport - 8 km</div>
              </div>
              <div className="detail-item">
                <span className="icon">🏙️</span>
                <div className="label">City Centre</div>
                <div className="value">City Center - 1 km</div>
              </div>
              <div className="detail-item">
                <span className="icon">📍</span>
                <div className="label">Nearby</div>
                <div className="value">Mall Road - 3 km</div>
              </div>
            </div>
          </div>
        </div>

        {/* ====== BRAND SECTION ====== */}
        <div className="brand-section">
          <span className="brand-text">The Demo Hotel</span>
        </div>
      </div>
    </>
  );
};

export default Location;