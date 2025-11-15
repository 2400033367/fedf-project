import React, { useEffect, useState } from 'react';
import { getAttractions } from '../../services/api';
import { MapPin, Star, Navigation } from 'lucide-react';

const Attractions = () => {
  const [attractions, setAttractions] = useState([]);

  useEffect(() => {
    const fetchAttractions = async () => {
      const data = await getAttractions();
      setAttractions(data);
    };
    fetchAttractions();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="dashboard-title">Nearby Attractions</h1>
      <p className="dashboard-subtitle" style={{ marginBottom: '40px' }}>
        Explore amazing tourist destinations near your homestay
      </p>
      
      <div className="grid grid-3">
        {attractions.map((attraction) => (
          <div key={attraction.id} className="attraction-card">
            <img 
              src={attraction.image} 
              alt={attraction.name}
              className="attraction-image"
            />
            <div className="attraction-content">
              <h3 className="attraction-name">{attraction.name}</h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', color: 'var(--text-light)', fontSize: '14px' }}>
                <MapPin size={16} />
                {attraction.location}
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px', color: 'var(--warning)' }}>
                <Star size={16} fill="currentColor" />
                <span style={{ fontWeight: '600' }}>{attraction.rating}</span>
              </div>
              
              <span className="badge badge-info" style={{ marginBottom: '12px' }}>
                {attraction.type}
              </span>
              
              <p className="attraction-description">
                {attraction.description}
              </p>
              
              <div className="attraction-distance">
                <Navigation size={16} />
                {attraction.distance} away
              </div>
              
              <button className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
                Get Directions
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attractions;
