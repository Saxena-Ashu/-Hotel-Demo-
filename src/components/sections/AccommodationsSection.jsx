import React from 'react';
import { Link } from 'react-router-dom';

const AccommodationsSection = () => {
  const rooms = [
    {
      id: 0,
      name: 'Executive Room',
      description: 'Superior comfort for business travelers with modern amenities and workspace.',
      capacity: '2 Adults',
      size: '25 m²',
      price: '₹3,280',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
      amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar']
    },
    {
      id: 1,
      name: 'Superior Room',
      description: 'Spacious and elegantly designed rooms with premium furnishings and garden views.',
      capacity: '2 Adults',
      size: '35 m²',
      price: '₹4,500',
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop',
      amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Balcony']
    },
    {
      id: 2,
      name: 'Suite',
      description: 'Luxurious suites with separate living area, premium amenities, and breathtaking views.',
      capacity: '4 Adults',
      size: '55 m²',
      price: '₹6,800',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
      amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Jacuzzi']
    }
  ];

  return (
    <>
      <style>{`
        .accommodations-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        @media (min-width: 768px) {
          .accommodations-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (min-width: 1024px) {
          .accommodations-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }

        .accommodation-card {
          background: #FFFFFF;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
          border: 1px solid #f3f4f6;
        }

        .accommodation-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .accommodation-image {
          position: relative;
          height: 240px;
          overflow: hidden;
        }

        .accommodation-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .accommodation-card:hover .accommodation-image img {
          transform: scale(1.05);
        }

        .accommodation-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #9E8356;
          color: white;
          padding: 4px 16px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.05em;
        }

        .accommodation-details {
          padding: 24px;
        }

        .accommodation-name {
          font-size: 22px;
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          color: #2E2E2E;
          margin-bottom: 8px;
        }

        .accommodation-description {
          font-size: 14px;
          color: #4A3F33;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .accommodation-specs {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 16px;
        }

        .accommodation-spec {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: #6b7280;
          background: #F8F5EF;
          padding: 4px 12px;
          border-radius: 9999px;
        }

        .accommodation-spec .icon {
          font-size: 14px;
        }

        .accommodation-amenities {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }

        .accommodation-amenity {
          font-size: 12px;
          color: #4A3F33;
          background: #f3f4f6;
          padding: 2px 12px;
          border-radius: 9999px;
        }

        .accommodation-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px solid #f3f4f6;
        }

        .accommodation-price {
          font-size: 20px;
          font-weight: 700;
          color: #9E8356;
        }

        .accommodation-price span {
          font-size: 14px;
          font-weight: 400;
          color: #6b7280;
        }

        .accommodation-btn {
          background: #9E8356;
          color: white;
          padding: 8px 24px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
          display: inline-block;
        }

        .accommodation-btn:hover {
          background: #6B5637;
          transform: scale(1.02);
        }

        @media (max-width: 640px) {
          .accommodation-image {
            height: 200px;
          }

          .accommodation-name {
            font-size: 20px;
          }

          .accommodation-footer {
            flex-direction: column;
            gap: 12px;
            align-items: stretch;
          }

          .accommodation-btn {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>

      <div className="accommodations-grid">
        {rooms.map((room) => (
          <div key={room.id} className="accommodation-card">
            <div className="accommodation-image">
              <img src={room.image} alt={room.name} />
              <span className="accommodation-badge">Popular</span>
            </div>
            <div className="accommodation-details">
              <h3 className="accommodation-name">{room.name}</h3>
              <p className="accommodation-description">{room.description}</p>
              
              <div className="accommodation-specs">
                <span className="accommodation-spec">
                  <span className="icon">👤</span> {room.capacity}
                </span>
                <span className="accommodation-spec">
                  <span className="icon">📐</span> {room.size}
                </span>
              </div>

              <div className="accommodation-amenities">
                {room.amenities.map((amenity, i) => (
                  <span key={i} className="accommodation-amenity">{amenity}</span>
                ))}
              </div>

              <div className="accommodation-footer">
                <span className="accommodation-price">
                  {room.price} <span>/ night</span>
                </span>
                <Link to={`/room/${room.id}`} className="accommodation-btn">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AccommodationsSection;