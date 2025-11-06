import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MapPin, DollarSign, Image, FileText } from 'lucide-react';

const ListHomestay = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    description: '',
    amenities: '',
    imageUrl: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Homestay listing created successfully!');
    navigate('/host');
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="dashboard-title">List Your Homestay</h1>
      <p className="dashboard-subtitle" style={{ marginBottom: '40px' }}>
        Add a new homestay listing to attract guests
      </p>
      
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              <Home size={16} /> Homestay Title
            </label>
            <input
              type="text"
              name="title"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Cozy Mountain Retreat"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <MapPin size={16} /> Location
            </label>
            <input
              type="text"
              name="location"
              className="form-input"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Manali, Himachal Pradesh"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <DollarSign size={16} /> Price per Night (₹)
            </label>
            <input
              type="number"
              name="price"
              className="form-input"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., 2500"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <FileText size={16} /> Description
            </label>
            <textarea
              name="description"
              className="form-textarea"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your homestay, what makes it special..."
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <Home size={16} /> Amenities (comma separated)
            </label>
            <input
              type="text"
              name="amenities"
              className="form-input"
              value={formData.amenities}
              onChange={handleChange}
              placeholder="e.g., WiFi, Kitchen, Parking, Mountain View"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">
              <Image size={16} /> Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              className="form-input"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button type="submit" className="btn btn-primary">
              Create Listing
            </button>
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={() => navigate('/host')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ListHomestay;
