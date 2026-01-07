import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  if (!user) return null;

  return (
    <nav className="navbar navbar-ankercloud">
      <div className="container-fluid">
        <div className="d-flex align-items-center">
          <i className="fas fa-cloud fa-lg me-2" style={{ color: '#22d1aa' }}></i>
          <Link to="/dashboard" className="brand-logo">
            Ankercloud
          </Link>
          <div className="ms-3">
            <span className="badge bg-teal">
              <i className="fas fa-shield-alt me-1"></i>
              Dashboard
            </span>
          </div>
        </div>
        
        <div className="d-flex align-items-center">
          <div className="text-muted small me-3">
            <i className="fas fa-user-circle me-1"></i>
            <span>{user.username}</span>
            <span className="ms-2">({user.role})</span>
          </div>
          <button 
            className="btn btn-sm btn-outline-teal" 
            onClick={handleLogout}
          >
            <i className="fas fa-sign-out-alt me-1"></i>
            Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="container-fluid mt-2">
        <ul className="nav nav-tabs nav-tabs-custom">
          <li className="nav-item flex-fill text-center">
            <Link 
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
              to="/dashboard"
            >
              <i className="fas fa-tachometer-alt me-2"></i>
              <span>Dashboard</span>
            </Link>
          </li>
          <li className="nav-item flex-fill text-center">
            <Link 
              className={`nav-link ${isActive('/approval') ? 'active' : ''}`}
              to="/approval"
            >
              <i className="fas fa-check-circle me-2"></i>
              <span>Approval Console</span>
            </Link>
          </li>
          <li className="nav-item flex-fill text-center">
            <Link 
              className={`nav-link ${isActive('/alerts') ? 'active' : ''}`}
              to="/alerts"
            >
              <i className="fas fa-bell me-2"></i>
              <span>Alerts</span>
            </Link>
          </li>
          <li className="nav-item flex-fill text-center">
            <Link 
              className={`nav-link ${isActive('/history') ? 'active' : ''}`}
              to="/history"
            >
              <i className="fas fa-history me-2"></i>
              <span>Action History</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;