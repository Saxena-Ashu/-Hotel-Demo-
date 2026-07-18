import React from 'react';
import { Link } from 'react-router-dom';

const Dining = () => {
  return (
    <>
      {/* Page Styles */}
      <style>{`
        .dining-page {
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

        /* Dining Hero Section */
        .dining-hero {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
        }

        @media (min-width: 768px) {
          .dining-hero {
            grid-template-columns: 1fr 1fr;
            gap: 60px;
          }
        }

        .dining-hero-image {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          position: relative;
        }

        .dining-hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s;
        }

        .dining-hero-image:hover img {
          transform: scale(1.03);
        }

        .dining-hero-image .badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #9E8356;
          color: white;
          padding: 6px 20px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.05em;
        }

        .dining-hero-content {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .dining-hero-content .label {
          color: #9E8356;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .dining-hero-content h2 {
          font-size: 32px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          line-height: 1.2;
        }

        @media (min-width: 640px) {
          .dining-hero-content h2 {
            font-size: 40px;
          }
        }

        .dining-hero-content p {
          color: #4A3F33;
          line-height: 1.8;
          font-size: 15px;
        }

        .dining-hero-content .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 4px;
        }

        .dining-hero-content .tags span {
          background: #F8F5EF;
          padding: 6px 16px;
          border-radius: 9999px;
          font-size: 13px;
          color: #4A3F33;
        }

        .dining-hero-content .learn-more {
          background: transparent;
          color: #9E8356;
          border: 2px solid #9E8356;
          padding: 10px 32px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          align-self: flex-start;
          margin-top: 8px;
        }

        .dining-hero-content .learn-more:hover {
          background: #9E8356;
          color: white;
        }

        /* Bar Section */
        .bar-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
        }

        @media (min-width: 768px) {
          .bar-section {
            grid-template-columns: 1fr 1fr;
            gap: 60px;
          }
        }

        .bar-section .content {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .bar-section .content .label {
          color: #9E8356;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .bar-section .content h2 {
          font-size: 32px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          line-height: 1.2;
        }

        @media (min-width: 640px) {
          .bar-section .content h2 {
            font-size: 40px;
          }
        }

        .bar-section .content .status {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .bar-section .content .status .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }

        .bar-section .content .status span {
          font-size: 14px;
          font-weight: 500;
          color: #22c55e;
        }

        .bar-section .content .timing {
          color: #6b7280;
          font-size: 14px;
        }

        .bar-section .content .brand {
          font-size: 12px;
          letter-spacing: 0.2em;
          color: #9E8356;
          font-weight: 600;
          margin-top: 8px;
        }

        .bar-section .image {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .bar-section .image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s;
        }

        .bar-section .image:hover img {
          transform: scale(1.03);
        }

        /* Restaurant Cards Section */
        .restaurants-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 80px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        @media (min-width: 640px) {
          .restaurants-section {
            grid-template-columns: 1fr 1fr;
          }
        }

        .restaurant-card {
          background: #F8F5EF;
          border-radius: 16px;
          padding: 40px 32px;
          transition: all 0.3s;
          border: 1px solid transparent;
        }

        .restaurant-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
          border-color: #9E8356;
        }

        .restaurant-card .icon {
          font-size: 40px;
          display: block;
          margin-bottom: 12px;
        }

        .restaurant-card h3 {
          font-size: 24px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 8px;
        }

        .restaurant-card p {
          color: #4A3F33;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .restaurant-card .btn {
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

        .restaurant-card .btn:hover {
          background: #9E8356;
          color: white;
        }

        @media (max-width: 640px) {
          .restaurant-card {
            padding: 28px 20px;
          }

          .restaurant-card h3 {
            font-size: 20px;
          }
        }
      `}</style>

      <div className="dining-page">
        {/* ====== BREADCRUMB ====== */}
        <div className="breadcrumb">
          <nav className="breadcrumb-list">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/">The Demo Hotel, Place</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">Dining</span>
          </nav>
        </div>

        {/* ====== PAGE HEADER ====== */}
        <div className="page-header">
          <h1 className="page-title">Dining at The Demo Hotel Place Hotel</h1>
          <p className="page-subtitle">Experience exquisite culinary delights</p>
        </div>

        {/* ====== DIVIDER ====== */}
        <div className="page-divider">
          <hr />
        </div>

        {/* ====== DINING HERO ====== */}
        <div className="dining-hero">
          <div className="dining-hero-image">
            <img 
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop" 
              alt="Cafe Royal Restaurant" 
            />
            <span className="badge">Fine Dining</span>
          </div>
          <div className="dining-hero-content">
            <span className="label">Cafe Royal</span>
            <h2>Best Restaurant & Bar in Place</h2>
            <p>
              The Demo Hotel Place has one of the best multi-cuisine restaurants in Place. 
              A business trip is best complemented with sumptuous food and we treat you with 
              an amazing range of cuisines and spirits.
            </p>
            <div className="tags">
              <span>🍽️ Multi-Cuisine</span>
              <span>🥂 Fine Dining</span>
              <span>🌿 Fresh Ingredients</span>
            </div>
            <button className="learn-more">KNOW MORE</button>
          </div>
        </div>



        
      </div>
    </>
  );
};

export default Dining;