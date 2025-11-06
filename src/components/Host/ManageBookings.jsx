import React, { useEffect, useState } from 'react';
import { getBookings } from '../../services/api';
import { Calendar, User, DollarSign, CheckCircle, XCircle, Clock } from 'lucide-react';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const data = await getBookings();
      setBookings(data);
    };
    fetchBookings();
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      confirmed: { class: 'badge-success', icon: <CheckCircle size={14} /> },
      pending: { class: 'badge-warning', icon: <Clock size={14} /> },
      cancelled: { class: 'badge-danger', icon: <XCircle size={14} /> }
    };
    return badges[status] || badges.pending;
  };

  const handleStatusChange = (id, newStatus) => {
    setBookings(bookings.map(b => 
      b.id === id ? { ...b, status: newStatus } : b
    ));
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="dashboard-title">Manage Bookings</h1>
      <p className="dashboard-subtitle" style={{ marginBottom: '40px' }}>
        View and manage all booking requests for your homestays
      </p>
      
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Homestay</th>
              <th>Guest</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => {
              const badge = getStatusBadge(booking.status);
              return (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.homestayTitle}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <User size={16} />
                      {booking.guest}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={16} />
                      {booking.checkIn}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={16} />
                      {booking.checkOut}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <DollarSign size={16} />
                      ₹{booking.totalPrice}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${badge.class}`}>
                      {badge.icon}
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    {booking.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          className="btn btn-sm btn-secondary"
                          onClick={() => handleStatusChange(booking.id, 'confirmed')}
                        >
                          <CheckCircle size={14} />
                          Confirm
                        </button>
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={() => handleStatusChange(booking.id, 'cancelled')}
                        >
                          <XCircle size={14} />
                          Reject
                        </button>
                      </div>
                    )}
                    {booking.status !== 'pending' && (
                      <span style={{ color: 'var(--text-light)', fontSize: '13px' }}>
                        No actions
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;
