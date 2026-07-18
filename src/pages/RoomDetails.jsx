import React from 'react';
import { Link, useParams } from 'react-router-dom';

const RoomDetails = () => {
  const { roomId } = useParams();

  const roomsData = [
    {
      id: 0,
      name: 'Executive Room',
      desc: 'Superior comfort for business travelers with modern amenities and workspace.',
      longDesc: 'The Executive Room at The Manor Bareilly offers the perfect blend of comfort and functionality for the discerning business traveler. Featuring a spacious work desk, ergonomic chair, and high-speed Wi-Fi, this room is designed to keep you productive while ensuring a restful stay. The warm color palette and premium furnishings create an ambiance of understated luxury.',
      capacity: '2 Adults',
      size: '25 m²',
      price: '₹3,280',
      img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop'
      ],
      amenities: ['Wi-Fi', 'Air Conditioning', 'LED TV', 'Mini Bar', 'Tea/Coffee Maker', 'Work Desk', 'In-room Safe', 'Ironing Board']
    },
    {
      id: 1,
      name: 'Superior Room',
      desc: 'Spacious and elegantly designed rooms with premium furnishings.',
      longDesc: 'The Superior Room offers a generous living space with elegant decor and premium furnishings. Designed for the discerning guest, this room features a comfortable seating area, large windows with garden views, and a luxurious bathroom with premium toiletries. The perfect choice for those seeking extra space and comfort.',
      capacity: '2 Adults',
      size: '35 m²',
      price: '₹4,500',
      img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop'
      ],
      amenities: ['Wi-Fi', 'Air Conditioning', 'LED TV', 'Mini Bar', 'Tea/Coffee Maker', 'Work Desk', 'In-room Safe', 'Ironing Board', 'Balcony']
    },
    {
      id: 2,
      name: 'Suite',
      desc: 'Luxurious suites with separate living area and premium amenities.',
      longDesc: 'The Suite at The Manor Bareilly is the epitome of luxury and sophistication. Featuring a separate living room, dining area, and a spacious bedroom, this suite offers the ultimate in comfort and privacy. The marble bathroom features a soaking tub and rain shower. Perfect for those who demand the very best.',
      capacity: '4 Adults',
      size: '55 m²',
      price: '₹6,800',
      img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&h=600&fit=crop'
      ],
      amenities: ['Wi-Fi', 'Air Conditioning', 'LED TV', 'Mini Bar', 'Tea/Coffee Maker', 'Work Desk', 'In-room Safe', 'Ironing Board', 'Balcony', 'Jacuzzi', 'Separate Living Room']
    }
  ];

  const room = roomsData.find(r => r.id === parseInt(roomId)) || roomsData[0];

  return (
    <>
      <style>{`
        .room-details-page {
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

        .room-details-content {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px 60px;
        }

        .room-header {
          margin-bottom: 40px;
        }

        .room-header h1 {
          font-size: 36px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 8px;
        }

        @media (min-width: 640px) {
          .room-header h1 {
            font-size: 44px;
          }
        }

        .room-header .room-subtitle {
          font-size: 16px;
          color: #6b7280;
        }

        .room-gallery {
          display: grid;
          grid-template-columns: 2fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 16px;
          margin-bottom: 40px;
          border-radius: 16px;
          overflow: hidden;
        }

        .room-gallery .main-image {
          grid-row: span 2;
          height: 400px;
        }

        .room-gallery .main-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .room-gallery .thumb {
          height: 192px;
        }

        .room-gallery .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 768px) {
          .room-gallery {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
          }

          .room-gallery .main-image {
            grid-row: auto;
            height: 280px;
          }

          .room-gallery .thumb {
            height: 120px;
          }

          .room-gallery .thumb:last-child {
            display: none;
          }
        }

        .room-info-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        @media (min-width: 768px) {
          .room-info-grid {
            grid-template-columns: 2fr 1fr;
          }
        }

        .room-details-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .room-description h2 {
          font-size: 24px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 12px;
        }

        .room-description p {
          color: #4A3F33;
          font-size: 15px;
          line-height: 1.8;
        }

        .room-specs {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .room-spec {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: #4A3F33;
          background: #F8F5EF;
          padding: 6px 16px;
          border-radius: 9999px;
        }

        .room-spec .icon {
          font-size: 16px;
        }

        .room-amenities h3 {
          font-size: 20px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 12px;
        }

        .room-amenities-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .room-amenities-list .amenity {
          font-size: 13px;
          color: #4A3F33;
          background: #f3f4f6;
          padding: 4px 14px;
          border-radius: 9999px;
        }

        .booking-card {
          background: #F8F5EF;
          border-radius: 16px;
          padding: 32px 24px;
          border: 1px solid #e5e7eb;
          position: sticky;
          top: 160px;
        }

        .booking-card .price {
          font-size: 32px;
          font-weight: 700;
          color: #9E8356;
        }

        .booking-card .price span {
          font-size: 16px;
          font-weight: 400;
          color: #6b7280;
        }

        .booking-card .room-type {
          color: #4A3F33;
          font-size: 14px;
          margin-top: 4px;
          margin-bottom: 20px;
        }

        .booking-card .divider {
          border: none;
          border-top: 1px solid #e5e7eb;
          margin: 16px 0;
        }

        .booking-card .feature {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: #4A3F33;
          padding: 6px 0;
        }

        .booking-card .feature .check {
          color: #22c55e;
          font-weight: 700;
        }

        .book-now-btn {
          width: 100%;
          background: #9E8356;
          color: white;
          padding: 14px;
          border-radius: 9999px;
          border: none;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 16px;
        }

        .book-now-btn:hover {
          background: #6B5637;
          transform: scale(1.02);
        }

        @media (max-width: 768px) {
          .booking-card {
            position: static;
          }

          .room-header h1 {
            font-size: 28px;
          }
        }
      `}</style>

      <div className="room-details-page">
        <div className="breadcrumb">
          <nav className="breadcrumb-list">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/">The Manor, Bareilly</Link>
            <span className="breadcrumb-separator">›</span>
            <Link to="/accommodations">Accommodations</Link>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">{room.name}</span>
          </nav>
        </div>

        <div className="room-details-content">
          <div className="room-header">
            <h1>{room.name}</h1>
            <p className="room-subtitle">{room.desc}</p>
          </div>

          <div className="room-gallery">
            <div className="main-image">
              <img src={room.gallery[0]} alt={room.name} />
            </div>
            {room.gallery.slice(1, 3).map((img, index) => (
              <div key={index} className="thumb">
                <img src={img} alt={`${room.name} ${index + 2}`} />
              </div>
            ))}
          </div>

          <div className="room-info-grid">
            <div className="room-details-left">
              <div className="room-description">
                <h2>About This Room</h2>
                <p>{room.longDesc}</p>
              </div>

              <div className="room-specs">
                <span className="room-spec">
                  <span className="icon">👤</span> {room.capacity}
                </span>
                <span className="room-spec">
                  <span className="icon">📐</span> {room.size}
                </span>
                <span className="room-spec">
                  <span className="icon">🛏️</span> King Bed
                </span>
              </div>

              <div className="room-amenities">
                <h3>Room Amenities</h3>
                <div className="room-amenities-list">
                  {room.amenities.map((amenity, index) => (
                    <span key={index} className="amenity">{amenity}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="booking-card">
              <div className="price">
                {room.price} <span>/ night</span>
              </div>
              <p className="room-type">{room.name}</p>
              
              <hr className="divider" />
              
              <div className="feature">
                <span className="check">✓</span> Free Wi-Fi
              </div>
              <div className="feature">
                <span className="check">✓</span> 24/7 Room Service
              </div>
              <div className="feature">
                <span className="check">✓</span> Complimentary Breakfast
              </div>
              <div className="feature">
                <span className="check">✓</span> Free Cancellation
              </div>
              
              <button className="book-now-btn">Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RoomDetails;