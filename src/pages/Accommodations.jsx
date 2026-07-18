import React from 'react';
import { Link } from 'react-router-dom';
import AccommodationsSection from '../components/sections/AccommodationsSection';

const Accommodations = () => {
  return (
    <>
      <style>{`
        .accommodations-page {
          padding-top: 140px;
          background: #FFFFFF;
          min-height: 100vh;
        }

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

        .page-header {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 40px;
          text-align: center;
        }

        .page-title {
          font-size: 36px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 8px;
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

        .page-subtitle {
          font-size: 16px;
          color: #6b7280;
          font-weight: 300;
        }

        .page-divider {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 40px;
        }

        .page-divider hr {
          border: none;
          border-top: 1px solid #f3f4f6;
        }

        .content-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
        }
      `}</style>

      <div className="accommodations-page">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <nav className="breadcrumb-list">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/">The Demo Hotel, Place</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">Accommodations</span>
          </nav>
        </div>

        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Rooms & Suites at The Demo Hotel Place Hotel</h1>
          <p className="page-subtitle">Experience unparalleled comfort and luxury</p>
        </div>

        {/* Divider */}
        <div className="page-divider">
          <hr />
        </div>

        {/* Content */}
        <div className="content-section">
          <AccommodationsSection />
        </div>
      </div>
    </>
  );
};

export default Accommodations;