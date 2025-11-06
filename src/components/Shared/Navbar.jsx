import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={user ? `/${user.role}` : '/login'} className="navbar-brand">
          <Home size={28} />
          Trip Mate
        </Link>
        
        {user && (
          <ul className="navbar-menu">
            <li>
              <Link to={`/${user.role}`} className="navbar-link">
                <Home size={18} />
                Dashboard
              </Link>
            </li>
            
            {user.role === 'admin' && (
              <>
                <li><Link to="/admin/listings" className="navbar-link">Listings</Link></li>
                <li><Link to="/admin/users" className="navbar-link">Users</Link></li>
              </>
            )}
            
            {user.role === 'host' && (
              <>
                <li><Link to="/host/list" className="navbar-link">List Homestay</Link></li>
                <li><Link to="/host/bookings" className="navbar-link">Bookings</Link></li>
              </>
            )}
            
            {user.role === 'tourist' && (
              <>
                <li><Link to="/tourist/search" className="navbar-link">Search</Link></li>
                <li><Link to="/tourist/attractions" className="navbar-link">Attractions</Link></li>
              </>
            )}
            
            {user.role === 'guide' && (
              <li><Link to="/guide/recommendations" className="navbar-link">Recommendations</Link></li>
            )}
            
            <li className="navbar-user">
              <User size={18} />
              {user.name}
            </li>
            
            <li>
              <button onClick={handleLogout} className="btn btn-danger btn-sm">
                <LogOut size={16} />
                Logout
              </button>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
