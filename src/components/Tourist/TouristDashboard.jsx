import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Search, MapPin, Calendar, Star } from 'lucide-react';

const TouristDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Welcome, {user.name}! 🌍</h1>
        <p className="dashboard-subtitle">Discover amazing homestays and explore local attractions</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">My Bookings</div>
          <div className="stat-value">5</div>
          <Calendar className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Saved Homestays</div>
          <div className="stat-value">12</div>
          <Star className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Places Visited</div>
          <div className="stat-value">8</div>
          <MapPin className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Reviews Given</div>
          <div className="stat-value">7</div>
          <Star className="stat-icon" size={64} />
        </div>
      </div>
      
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <Search size={24} />
            Quick Actions
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/tourist/search" className="btn btn-primary">
                <Search size={18} />
                Search Homestays
              </Link>
              <Link to="/tourist/attractions" className="btn btn-secondary">
                <MapPin size={18} />
                Explore Attractions
              </Link>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">Upcoming Trips</div>
          <div className="card-body">
            <div style={{ marginBottom: '16px' }}>
              <strong>Cozy Mountain Retreat</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '14px', margin: '4px 0' }}>
                📅 Nov 15 - Nov 18, 2025
              </p>
              <span className="badge badge-success">Confirmed</span>
            </div>
            <div>
              <strong>Beach Villa Paradise</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '14px', margin: '4px 0' }}>
                📅 Nov 20 - Nov 25, 2025
              </p>
              <span className="badge badge-warning">Pending</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="card-header">Recommended for You</div>
        <div className="card-body">
          <p>🏔️ <strong>Himalayan Adventure Package</strong> - Experience mountain life</p>
          <p>🏖️ <strong>Coastal Getaway</strong> - Relax by the beach</p>
          <p>🏰 <strong>Heritage Tour</strong> - Explore historical palaces</p>
        </div>
      </div>
    </div>
  );
};

export default TouristDashboard;
