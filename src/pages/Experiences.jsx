import React from 'react';
import { Link } from 'react-router-dom';

const Experiences = () => {
  return (
    <>
      {/* Page Styles */}
      <style>{`
        .experiences-page {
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

        /* Divider */
        .page-divider {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 40px;
        }

        .page-divider hr {
          border: none;
          border-top: 1px solid #f3f4f6;
        }

        /* Experiences Content */
        .experiences-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 24px 60px;
        }

        .experiences-title {
          font-size: 28px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          text-align: center;
          margin-bottom: 16px;
        }

        @media (min-width: 640px) {
          .experiences-title {
            font-size: 34px;
          }
        }

        .experiences-description {
          text-align: center;
          color: #4A3F33;
          font-size: 15px;
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto 32px;
        }

        /* Activities Table */
        .activities-table {
          max-width: 500px;
          margin: 0 auto 40px;
          border-collapse: collapse;
          width: 100%;
        }

        .activities-table td {
          padding: 14px 24px;
          text-align: center;
          font-size: 15px;
          font-weight: 500;
          color: #2E2E2E;
          border: 1px solid #e5e7eb;
          background: #FAFAFA;
          transition: all 0.3s;
        }

        .activities-table td:hover {
          background: #F8F5EF;
          color: #9E8356;
        }

        .activities-table .highlight {
          background: #F8F5EF;
          font-weight: 600;
        }

        /* Excursion Section */
        .excursion-text {
          text-align: center;
          color: #4A3F33;
          font-size: 15px;
          line-height: 1.8;
          max-width: 700px;
          margin: 0 auto;
        }

        .excursion-text .highlight {
          color: #9E8356;
          font-weight: 600;
        }

        @media (max-width: 640px) {
          .activities-table td {
            padding: 10px 16px;
            font-size: 14px;
          }

          .experiences-title {
            font-size: 24px;
          }

          .experiences-description {
            font-size: 14px;
          }

          .excursion-text {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="experiences-page">
        {/* ====== BREADCRUMB ====== */}
        <div className="breadcrumb">
          <nav className="breadcrumb-list">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/">The Demo Hotel, Place</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/experiences">Experiences</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">Experiences</span>
          </nav>
        </div>

        {/* ====== PAGE HEADER ====== */}
        <div className="page-header">
          <h1 className="page-title">Experiences at The Demo Hotel Place Hotel</h1>
          <p className="page-subtitle">Create lasting memories with our curated experiences</p>
        </div>

        {/* ====== DIVIDER ====== */}
        <div className="page-divider">
          <hr />
        </div>

        {/* ====== EXPERIENCES CONTENT ====== */}
        <div className="experiences-content">
          <h2 className="experiences-title">Experiences at The Demo Hotel Place Hotel</h2>
          
          <p className="experiences-description">
            Guests can take advantage of our experiences for irresistible fun and relaxation. 
            The activities are the following:
          </p>

          {/* Activities Table */}
          <table className="activities-table">
            <tbody>
              <tr>
                <td>Carom</td>
                <td>Chess</td>
              </tr>
              <tr>
                <td>Ludo</td>
                <td>Cards</td>
              </tr>
            </tbody>
          </table>

          {/* Excursion Text */}
          <p className="excursion-text">
            Besides excursion to <span className="highlight">Corbett National park</span> for 
            Jeep or Elephant Safari and excursion to <span className="highlight">Nainital</span> 
            can easily be coordinated.
          </p>
        </div>
      </div>
    </>
  );
};

export default Experiences;