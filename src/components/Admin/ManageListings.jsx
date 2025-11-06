import React, { useEffect, useState } from 'react';
import { getHomestays } from '../../services/api';
import { Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';

const ManageListings = () => {
  const [homestays, setHomestays] = useState([]);

  useEffect(() => {
    const fetchHomestays = async () => {
      const data = await getHomestays();
      setHomestays(data);
    };
    fetchHomestays();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      setHomestays(homestays.filter(h => h.id !== id));
    }
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <h1 className="dashboard-title">Manage Homestay Listings</h1>
      <p className="dashboard-subtitle" style={{ marginBottom: '40px' }}>
        Review and manage all homestay listings on the platform
      </p>
      
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Location</th>
              <th>Host</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {homestays.map((homestay) => (
              <tr key={homestay.id}>
                <td>{homestay.id}</td>
                <td>{homestay.title}</td>
                <td>{homestay.location}</td>
                <td>{homestay.host}</td>
                <td>₹{homestay.price}/night</td>
                <td>⭐ {homestay.rating}</td>
                <td>
                  <span className="badge badge-success">
                    <CheckCircle size={14} />
                    Active
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-sm btn-outline">
                      <Edit size={14} />
                      Edit
                    </button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(homestay.id)}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageListings;
