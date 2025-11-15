import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHomestays } from '../../services/api';
import { Calendar, User, CreditCard, CheckCircle } from 'lucide-react';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [homestay, setHomestay] = useState(null);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  useEffect(() => {
    const fetchHomestay = async () => {
      const homestays = await getHomestays();
      const found = homestays.find(h => h.id === Number(id));
      setHomestay(found);
    };
    fetchHomestay();
  }, [id]);

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const calculateTotal = () => {
    if (!bookingData.checkIn || !bookingData.checkOut || !homestay) return 0;
    
    const start = new Date(bookingData.checkIn);
    const end = new Date(bookingData.checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    
    return nights > 0 ? nights * homestay.price : 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking confirmed! Check your email for details.');
    navigate('/tourist');
  };

  if (!homestay) {
    return <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
      <h2>Loading...</h2>
    </div>;
  }

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="dashboard-title">Book Your Stay</h1>
      <p className="dashboard-subtitle" style={{ marginBottom: '40px' }}>
        Complete your booking for {homestay.title}
      </p>
      
      <div className="grid grid-2">
        <div className="card">
          <img 
            src={homestay.image} 
            alt={homestay.title}
            style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }}
          />
          <h2 style={{ marginBottom: '12px' }}>{homestay.title}</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '16px' }}>
            📍 {homestay.location}
          </p>
          <p style={{ marginBottom: '16px' }}>{homestay.description}</p>
          
          <h3 style={{ marginBottom: '12px' }}>Amenities</h3>
          <div className="homestay-features">
            {homestay.amenities.map((amenity, index) => (
              <span key={index} className="feature-tag">{amenity}</span>
            ))}
          </div>
          
          <div style={{ marginTop: '20px', padding: '16px', backgroundColor: 'var(--light)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '18px', fontWeight: '600' }}>Price per night</span>
              <span style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary)' }}>
                ₹{homestay.price}
              </span>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h2 style={{ marginBottom: '24px' }}>Booking Details</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                <Calendar size={16} /> Check-in Date
              </label>
              <input
                type="date"
                name="checkIn"
                className="form-input"
                value={bookingData.checkIn}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">
                <Calendar size={16} /> Check-out Date
              </label>
              <input
                type="date"
                name="checkOut"
                className="form-input"
                value={bookingData.checkOut}
                onChange={handleChange}
                min={bookingData.checkIn}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">
                <User size={16} /> Number of Guests
              </label>
              <input
                type="number"
                name="guests"
                className="form-input"
                value={bookingData.guests}
                onChange={handleChange}
                min="1"
                max="10"
                required
              />
            </div>
            
            <div style={{ 
              padding: '20px', 
              backgroundColor: 'var(--light)', 
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <h3 style={{ marginBottom: '12px' }}>Price Breakdown</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>₹{homestay.price} × {
                  bookingData.checkIn && bookingData.checkOut ? 
                  Math.ceil((new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / (1000 * 60 * 60 * 24)) :
                  0
                } nights</span>
                <span>₹{calculateTotal()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Service fee</span>
                <span>₹{Math.round(calculateTotal() * 0.1)}</span>
              </div>
              <hr style={{ margin: '12px 0', border: 'none', borderTop: '1px solid var(--border)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '18px' }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>
                  ₹{calculateTotal() + Math.round(calculateTotal() * 0.1)}
                </span>
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary btn-full-width btn-lg">
              <CheckCircle size={20} />
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
