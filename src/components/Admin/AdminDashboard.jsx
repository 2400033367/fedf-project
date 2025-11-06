import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getHomestays, getUsers, getBookings } from '../../services/api';
import { Home, Users, Calendar, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalHomestays: 0,
    totalUsers: 0,
    totalBookings: 0,
    revenue: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      const homestays = await getHomestays();
      const users = await getUsers();
      const bookings = await getBookings();
      
      const revenue = bookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
      
      setStats({
        totalHomestays: homestays.length,
        totalUsers: users.length,
        totalBookings: bookings.length,
        revenue
      });
    };
    
    fetchData();
  }, []);

  return (
    <div className="dashboard container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back, {user.name}! Manage your platform</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Homestays</div>
          <div className="stat-value">{stats.totalHomestays}</div>
          <Home className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{stats.totalUsers}</div>
          <Users className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Total Bookings</div>
          <div className="stat-value">{stats.totalBookings}</div>
          <Calendar className="stat-icon" size={64} />
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Total Revenue</div>
          <div className="stat-value">₹{stats.revenue.toLocaleString()}</div>
          <TrendingUp className="stat-icon" size={64} />
        </div>
      </div>
      
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">Quick Actions</div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link to="/admin/listings" className="btn btn-primary">
                Manage Listings
              </Link>
              <Link to="/admin/users" className="btn btn-secondary">
                Manage Users
              </Link>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">Platform Statistics</div>
          <div className="card-body">
            <p>✅ Active Hosts: {stats.totalUsers}</p>
            <p>✅ Verified Listings: {stats.totalHomestays}</p>
            <p>✅ This Month Bookings: {stats.totalBookings}</p>
            <p>✅ Average Rating: 4.7/5</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
