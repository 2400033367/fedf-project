import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Shared/Navbar';
import Footer from './components/Shared/Footer';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Admin Components
import AdminDashboard from './components/Admin/AdminDashboard';
import ManageListings from './components/Admin/ManageListings';
import ManageUsers from './components/Admin/ManageUsers';

// Host Components
import HostDashboard from './components/Host/HostDashboard';
import ListHomestay from './components/Host/ListHomestay';
import ManageBookings from './components/Host/ManageBookings';

// Tourist Components
import TouristDashboard from './components/Tourist/TouristDashboard';
import SearchHomestays from './components/Tourist/SearchHomestays';
import BookingPage from './components/Tourist/BookingPage';
import Attractions from './components/Tourist/Attractions';

// Guide Components
import GuideDashboard from './components/Guide/GuideDashboard';
import ManageRecommendations from './components/Guide/ManageRecommendations';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}`} />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/listings" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageListings />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageUsers />
                </ProtectedRoute>
              } />
              
              {/* Host Routes */}
              <Route path="/host" element={
                <ProtectedRoute allowedRoles={['host']}>
                  <HostDashboard />
                </ProtectedRoute>
              } />
              <Route path="/host/list" element={
                <ProtectedRoute allowedRoles={['host']}>
                  <ListHomestay />
                </ProtectedRoute>
              } />
              <Route path="/host/bookings" element={
                <ProtectedRoute allowedRoles={['host']}>
                  <ManageBookings />
                </ProtectedRoute>
              } />
              
              {/* Tourist Routes */}
              <Route path="/tourist" element={
                <ProtectedRoute allowedRoles={['tourist']}>
                  <TouristDashboard />
                </ProtectedRoute>
              } />
              <Route path="/tourist/search" element={
                <ProtectedRoute allowedRoles={['tourist']}>
                  <SearchHomestays />
                </ProtectedRoute>
              } />
              <Route path="/tourist/book/:id" element={
                <ProtectedRoute allowedRoles={['tourist']}>
                  <BookingPage />
                </ProtectedRoute>
              } />
              <Route path="/tourist/attractions" element={
                <ProtectedRoute allowedRoles={['tourist']}>
                  <Attractions />
                </ProtectedRoute>
              } />
              
              {/* Guide Routes */}
              <Route path="/guide" element={
                <ProtectedRoute allowedRoles={['guide']}>
                  <GuideDashboard />
                </ProtectedRoute>
              } />
              <Route path="/guide/recommendations" element={
                <ProtectedRoute allowedRoles={['guide']}>
                  <ManageRecommendations />
                </ProtectedRoute>
              } />
              
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
