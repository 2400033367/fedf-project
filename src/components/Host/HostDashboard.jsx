import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, Calendar, DollarSign, Star, PlusCircle } from 'lucide-react';

const HostDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Host Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back, {user.name}! Manage your homestays</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">My Listings</div>
          <div className="stat-value">3</div>
          <Home className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Total Bookings</div>
          <div className="stat-value">24</div>
          <Calendar className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Total Earnings</div>
          <div className="stat-value">₹48,000</div>
          <DollarSign className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Average Rating</div>
          <div className="stat-value">4.8</div>
          <Star className="stat-icon" size={64} />
        </div>
      </div>
      
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <PlusCircle size={24} />
            Quick Actions
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/host/list" className="btn btn-primary">
                <PlusCircle size={18} />
                Add New Homestay
              </Link>
              <Link to="/host/bookings" className="btn btn-secondary">
                <Calendar size={18} />
                View All Bookings
              </Link>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">Recent Activity</div>
          <div className="card-body">
            <p>✅ New booking from Amit Patel</p>
            <p>⭐ Received 5-star review</p>
            <p>💬 New message from guest</p>
            <p>📝 Listing "Mountain Retreat" updated</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostDashboard;
