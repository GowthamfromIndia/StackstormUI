import React, { useState, useEffect } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import './AlertsPage.css';

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = () => {
    // Mock data - replace with actual API call
    const mockAlerts = [
      {
        id: 1,
        type: 'critical',
        title: 'High CPU Usage - Server 001',
        description: 'CPU usage above 90% for 15 minutes',
        timestamp: '2024-01-05T10:30:00Z',
        status: 'pending',
        instanceId: 'i-0a1b2c3d4e5f6g7h8',
        host: 'web-server-001',
        hostIp: '10.0.0.101',
        currentInstanceType: 't3.large',
        recommendedInstanceType: 't3.xlarge'
      },
      {
        id: 2,
        type: 'warning',
        title: 'Disk Space Alert - DB Server',
        description: 'Disk usage at 85%',
        timestamp: '2024-01-05T09:15:00Z',
        status: 'pending',
        instanceId: 'i-1a2b3c4d5e6f7g8h9',
        host: 'db-server-001',
        hostIp: '10.0.0.102'
      },
      {
        id: 3,
        type: 'critical',
        title: 'Service Failure - MongoDB',
        description: 'MongoDB service stopped',
        timestamp: '2024-01-04T14:20:00Z',
        status: 'approved',
        instanceId: 'i-2b3c4d5e6f7g8h9i0',
        host: 'db-server-002',
        hostIp: '10.0.0.103'
      }
    ];
    
    setTimeout(() => {
      setAlerts(mockAlerts);
      setLoading(false);
    }, 1000);
  };

  const getFilteredAlerts = () => {
    if (filter === 'all') return alerts;
    return alerts.filter(alert => alert.status === filter);
  };

  const handleApprove = (alertId) => {
    // API call to approve alert
    console.log('Approving alert:', alertId);
    // Update local state
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'approved' } : alert
    ));
  };

  const handleReject = (alertId) => {
    // API call to reject alert
    console.log('Rejecting alert:', alertId);
    // Update local state
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'rejected' } : alert
    ));
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const getAlertTypeClass = (type) => {
    switch(type) {
      case 'critical': return 'badge-critical';
      case 'warning': return 'badge-warning';
      case 'info': return 'badge-info';
      default: return 'badge-info';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'pending': return 'badge-pending';
      case 'approved': return 'badge-approved';
      case 'rejected': return 'badge-rejected';
      default: return 'badge-info';
    }
  };

  return (
    <div className="alerts-container">
      <Navbar />
      
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h2 fw-bold mb-2 gradient-text">
              Alerts Management Console
            </h1>
            <p className="text-muted mb-0">Monitor, analyze, and respond to real-time server alerts</p>
          </div>
          <div className="btn-group">
            <button className="btn btn-outline-teal" onClick={fetchAlerts}>
              <i className="fas fa-sync-alt me-2"></i> Refresh
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <ul className="nav nav-tabs mb-3" id="alertTypeTabs">
          <li className="nav-item">
            <button 
              className={`nav-link ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              <i className="fas fa-clock me-2"></i> Pending Alerts
              <span className="badge bg-purple ms-2">
                {alerts.filter(a => a.status === 'pending').length}
              </span>
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${filter === 'rejected' ? 'active' : ''}`}
              onClick={() => setFilter('rejected')}
            >
              <i className="fas fa-times-circle me-2"></i> Rejected History
              <span className="badge bg-danger ms-2">
                {alerts.filter(a => a.status === 'rejected').length}
              </span>
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${filter === 'approved' ? 'active' : ''}`}
              onClick={() => setFilter('approved')}
            >
              <i className="fas fa-check-circle me-2"></i> Approved History
              <span className="badge bg-success ms-2">
                {alerts.filter(a => a.status === 'approved').length}
              </span>
            </button>
          </li>
        </ul>

        {/* Alerts Grid */}
        {loading ? (
          <div className="spinner-container">
            <div className="spinner-border text-teal" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="spinner-text">Loading alerts...</span>
          </div>
        ) : (
          <div className="row">
            {getFilteredAlerts().length === 0 ? (
              <div className="col-12">
                <div className="card card-alert">
                  <div className="card-body text-center py-5">
                    <i className="fas fa-check-circle fa-3x text-success mb-3"></i>
                    <h4 className="text-light mb-2 gradient-text">No Alerts</h4>
                    <p className="text-muted">
                      {filter === 'pending' 
                        ? 'All systems are operating normally.'
                        : `No ${filter} alerts found.`
                      }
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              getFilteredAlerts().map(alert => (
                <div key={alert.id} className="col-lg-6 mb-3">
                  <div className="card card-alert">
                    <div className="card-header card-header-alert d-flex justify-content-between align-items-center">
                      <div>
                        <span className={`alert-badge ${getAlertTypeClass(alert.type)} me-2`}>
                          <i className={`fas fa-${alert.type === 'critical' ? 'exclamation-circle' : 'exclamation-triangle'} me-1`}></i>
                          {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                        </span>
                        <span className={`badge ${getStatusBadgeClass(alert.status)}`}>
                          <span className="status-indicator"></span>
                          {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                        </span>
                      </div>
                      <div className="timestamp">{getTimeAgo(alert.timestamp)}</div>
                    </div>
                    <div className="card-body">
                      <h5 className="mb-2 gradient-text">{alert.title}</h5>
                      <p className="text-muted mb-3">{alert.description}</p>
                      
                      <div className="row g-2 mb-3">
                        <div className="col-6">
                          <small className="text-muted">Instance ID:</small>
                          <div className="text-light">{alert.instanceId}</div>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">Host:</small>
                          <div className="text-light">{alert.host} ({alert.hostIp})</div>
                        </div>
                      </div>
                      
                      {alert.currentInstanceType && (
                        <div className="mb-3">
                          <small className="text-muted">Instance Type:</small>
                          <div className="text-light">
                            <span className="instance-type-badge current-instance-badge">
                              {alert.currentInstanceType}
                            </span>
                            {alert.recommendedInstanceType && (
                              <>
                                <i className="fas fa-arrow-right mx-2 text-success"></i>
                                <span className="instance-type-badge recommended-instance-badge">
                                  {alert.recommendedInstanceType}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="d-flex justify-content-between">
                        <button className="btn btn-view">
                          <i className="fas fa-eye me-1"></i> View Details
                        </button>
                        {alert.status === 'pending' && (
                          <div>
                            <button 
                              className="btn btn-approve me-2"
                              onClick={() => handleApprove(alert.id)}
                            >
                              <i className="fas fa-check me-1"></i> Approve
                            </button>
                            <button 
                              className="btn btn-reject"
                              onClick={() => handleReject(alert.id)}
                            >
                              <i className="fas fa-times me-1"></i> Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default AlertsPage;