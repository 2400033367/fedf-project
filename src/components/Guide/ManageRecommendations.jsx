import React, { useEffect, useState } from 'react';
import { getAttractions } from '../../services/api';
import { MapPin, Star, Edit, Trash2, PlusCircle } from 'lucide-react';

const ManageRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    type: '',
    description: ''
  });

  useEffect(() => {
    const fetchRecommendations = async () => {
      const data = await getAttractions();
      setRecommendations(data);
    };
    fetchRecommendations();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRec = {
      id: Date.now(),
      ...formData,
      rating: 0,
      distance: 'Unknown'
    };
    setRecommendations([...recommendations, newRec]);
    setFormData({ name: '', location: '', type: '', description: '' });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this recommendation?')) {
      setRecommendations(recommendations.filter(r => r.id !== id));
    }
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 className="dashboard-title" style={{ marginBottom: '8px' }}>Manage Recommendations</h1>
          <p className="dashboard-subtitle">Share your local knowledge with travelers</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          <PlusCircle size={18} />
          Add Recommendation
        </button>
      </div>
      
      {showForm && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <div className="card-header">New Recommendation</div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Place Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-input"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">Type</label>
                <select
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select type...</option>
                  <option value="Historical Monument">Historical Monument</option>
                  <option value="Natural Wonder">Natural Wonder</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Cultural">Cultural</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn btn-primary">
                  Add Recommendation
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="grid grid-3">
        {recommendations.map((rec) => (
          <div key={rec.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>{rec.name}</h3>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button className="btn btn-sm btn-outline">
                  <Edit size={14} />
                </button>
                <button 
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(rec.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', color: 'var(--text-light)', fontSize: '14px' }}>
              <MapPin size={14} />
              {rec.location}
            </div>
            
            <span className="badge badge-info" style={{ marginBottom: '12px' }}>
              {rec.type}
            </span>
            
            <p style={{ color: 'var(--text-light)', fontSize: '14px', lineHeight: '1.6', marginBottom: '12px' }}>
              {rec.description}
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--warning)', fontSize: '14px', fontWeight: '600' }}>
              <Star size={14} fill="currentColor" />
              {rec.rating || 'No ratings yet'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageRecommendations;
