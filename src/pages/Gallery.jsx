import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('ALL PHOTOS');

  // Gallery images data
  const galleryImages = {
    'ALL PHOTOS': [
      { id: 1, src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop', alt: 'Hotel Exterior' },
      { id: 2, src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop', alt: 'Room' },
      { id: 3, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop', alt: 'Dining' },
      { id: 4, src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop', alt: 'Banquet' },
      { id: 5, src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop', alt: 'Recreation' },
      { id: 6, src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop', alt: 'Room Interior' },
      { id: 7, src: 'https://images.unsplash.com/photo-1584132967338-7eeb4f5d6e2e?w=600&h=400&fit=crop', alt: 'Hotel View' },
      { id: 8, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop', alt: 'Dining Table' },
    ],
    'EXTERIOR': [
      { id: 1, src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop', alt: 'Hotel Exterior' },
      { id: 2, src: 'https://images.unsplash.com/photo-1584132967338-7eeb4f5d6e2e?w=600&h=400&fit=crop', alt: 'Hotel View' },
      { id: 3, src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop', alt: 'Hotel Building' },
    ],
    'ROOMS': [
      { id: 1, src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop', alt: 'Room' },
      { id: 2, src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop', alt: 'Room Interior' },
    ],
    'DINING': [
      { id: 1, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop', alt: 'Dining' },
      { id: 2, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop', alt: 'Dining Table' },
    ],
    'BANQUET & CONFERENCES': [
      { id: 1, src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop', alt: 'Banquet' },
    ],
    'RECREATION': [
      { id: 1, src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop', alt: 'Recreation' },
    ],
  };

  const categories = ['ALL PHOTOS', 'EXTERIOR', 'ROOMS', 'DINING', 'BANQUET & CONFERENCES', 'RECREATION'];
  const currentImages = galleryImages[activeCategory] || [];

  return (
    <>
      {/* Page Styles */}
      <style>{`
        .gallery-page {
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

        /* Category Filters */
        .category-filters {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 40px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
        }

        .category-btn {
          padding: 8px 20px;
          border: 1px solid #e5e7eb;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .category-btn:hover {
          border-color: #9E8356;
          color: #9E8356;
        }

        .category-btn.active {
          background: #9E8356;
          color: white;
          border-color: #9E8356;
        }

        @media (min-width: 640px) {
          .category-btn {
            padding: 10px 28px;
            font-size: 13px;
          }
        }

        /* Gallery Grid */
        .gallery-grid {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        @media (min-width: 1024px) {
          .gallery-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
          }
        }

        .gallery-item {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          aspect-ratio: 4/3;
          background: #f3f4f6;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .gallery-item:hover img {
          transform: scale(1.08);
        }

        .gallery-item .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.3);
          opacity: 0;
          transition: opacity 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gallery-item:hover .overlay {
          opacity: 1;
        }

        .gallery-item .overlay span {
          color: white;
          font-size: 14px;
          font-weight: 500;
          background: rgba(0, 0, 0, 0.5);
          padding: 6px 16px;
          border-radius: 9999px;
          backdrop-filter: blur(4px);
        }

        /* THE MANOR Brand */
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

        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .category-btn {
            padding: 6px 14px;
            font-size: 10px;
          }

          .gallery-item {
            aspect-ratio: 4/3;
          }
        }
      `}</style>

      <div className="gallery-page">
        {/* ====== BREADCRUMB ====== */}
        <div className="breadcrumb">
          <nav className="breadcrumb-list">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/">The Manor, Bareilly</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">Gallery</span>
          </nav>
        </div>

        {/* ====== PAGE HEADER ====== */}
        <div className="page-header">
          <h1 className="page-title">Gallery</h1>
        </div>

        {/* ====== CATEGORY FILTERS ====== */}
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* ====== GALLERY GRID ====== */}
        <div className="gallery-grid">
          {currentImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className="overlay">
                <span>View</span>
              </div>
            </div>
          ))}
        </div>

        {/* ====== BRAND SECTION ====== */}
        <div className="brand-section">
          <span className="brand-text">THE MANOR</span>
        </div>
      </div>
    </>
  );
};

export default Gallery;