import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MapPin, Star, Users, TrendingUp } from 'lucide-react';

const GuideDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Guide Dashboard</h1>
        <p className="dashboard-subtitle">Welcome, {user.name}! Share your local insights</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Recommendations</div>
          <div className="stat-value">18</div>
          <MapPin className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Helpful Votes</div>
          <div className="stat-value">245</div>
          <TrendingUp className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Followers</div>
          <div className="stat-value">89</div>
          <Users className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Average Rating</div>
          <div className="stat-value">4.9</div>
          <Star className="stat-icon" size={64} />
        </div>
      </div>
      
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">Quick Actions</div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/guide/recommendations" className="btn btn-primary">
                <MapPin size={18} />
                Manage Recommendations
              </Link>
              <button className="btn btn-secondary">
                <Star size={18} />
                Add New Place
              </button>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">Top Recommendations</div>
          <div className="card-body">
            <p>🏔️ <strong>Himalayan Viewpoint</strong> - 45 helpful votes</p>
            <p>🍽️ <strong>Local Food Street</strong> - 38 helpful votes</p>
            <p>🏛️ <strong>Ancient Temple</strong> - 32 helpful votes</p>
            <p>🌄 <strong>Sunrise Point</strong> - 28 helpful votes</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="card-header">Recent Activity</div>
        <div className="card-body">
          <p>✅ Added new recommendation: "Hidden Waterfall Trail"</p>
          <p>⭐ Received 5-star rating from tourist</p>
          <p>💬 Replied to 3 questions about local attractions</p>
          <p>📸 Updated photos for "Mountain Peak Cafe"</p>
        </div>
      </div>
    </div>
  );
};

export default GuideDashboard;
