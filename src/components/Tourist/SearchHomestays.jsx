import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHomestays } from '../../services/api';
import { Search, MapPin, Star, DollarSign } from 'lucide-react';

const SearchHomestays = () => {
  const [homestays, setHomestays] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    const fetchHomestays = async () => {
      const data = await getHomestays();
      setHomestays(data);
    };
    fetchHomestays();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const filteredHomestays = homestays.filter(homestay => {
    const matchesLocation = !filters.location || 
      homestay.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesMinPrice = !filters.minPrice || homestay.price >= Number(filters.minPrice);
    const matchesMaxPrice = !filters.maxPrice || homestay.price <= Number(filters.maxPrice);
    
    return matchesLocation && matchesMinPrice && matchesMaxPrice;
  });

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="dashboard-title">Search Homestays</h1>
      <p className="dashboard-subtitle" style={{ marginBottom: '40px' }}>
        Find your perfect home away from home
      </p>
      
      <div className="search-bar">
        <form className="search-form">
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">
              <MapPin size={16} /> Location
            </label>
            <input
              type="text"
              name="location"
              className="form-input"
              value={filters.location}
              onChange={handleFilterChange}
              placeholder="Enter city or state"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">
              <DollarSign size={16} /> Min Price
            </label>
            <input
              type="number"
              name="minPrice"
              className="form-input"
              value={filters.minPrice}
              onChange={handleFilterChange}
              placeholder="₹ 0"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">
              <DollarSign size={16} /> Max Price
            </label>
            <input
              type="number"
              name="maxPrice"
              className="form-input"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              placeholder="₹ 10000"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ opacity: 0 }}>Search</label>
            <button type="button" className="btn btn-primary" style={{ width: '100%' }}>
              <Search size={18} />
              Search
            </button>
          </div>
        </form>
      </div>
      
      <div style={{ marginBottom: '20px', color: 'var(--text-light)' }}>
        Found {filteredHomestays.length} homestays
      </div>
      
      <div className="grid grid-3">
        {filteredHomestays.map((homestay) => (
          <div key={homestay.id} className="homestay-card">
            <img 
              src={homestay.image} 
              alt={homestay.title}
              className="homestay-image"
            />
            <div className="homestay-content">
              <h3 className="homestay-title">{homestay.title}</h3>
              <div className="homestay-location">
                <MapPin size={16} />
                {homestay.location}
              </div>
              <div className="homestay-rating">
                <Star size={16} fill="currentColor" />
                {homestay.rating}
              </div>
              <div className="homestay-price">
                ₹{homestay.price} <span>/ night</span>
              </div>
              <div className="homestay-features">
                {homestay.amenities.slice(0, 3).map((amenity, index) => (
                  <span key={index} className="feature-tag">{amenity}</span>
                ))}
              </div>
              <div className="homestay-actions">
                <Link 
                  to={`/tourist/book/${homestay.id}`} 
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchHomestays;
