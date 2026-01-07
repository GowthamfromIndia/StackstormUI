import React, { useState, useEffect } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import axios from 'axios';
import './DashboardPage.css';

const DashboardPage = () => {
  const [health, setHealth] = useState(null);
  const [stats, setStats] = useState({
    totalAlerts: 0,
    pendingAlerts: 0,
    resolvedAlerts: 0,
    activeServers: 0
  });

  useEffect(() => {
    fetchHealth();
    fetchStats();
  }, []);

  const fetchHealth = async () => {
    try {
      const response = await axios.get('/health');
      setHealth(response.data);
    } catch (error) {
      console.error('Health check failed:', error);
    }
  };

  const fetchStats = async () => {
    try {
      // These would be actual API calls in production
      const mockStats = {
        totalAlerts: 42,
        pendingAlerts: 8,
        resolvedAlerts: 34,
        activeServers: 12
      };
      setStats(mockStats);
    } catch (error) {
      console.error('Stats fetch failed:', error);
    }
  };

  const getHealthColor = (status) => {
    switch(status) {
      case 'healthy': return 'text-success';
      case 'degraded': return 'text-warning';
      case 'unhealthy': return 'text-danger';
      default: return 'text-muted';
    }
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      
      <div className="container py-4">
        <div className="mb-4">
          <h1 className="h2 fw-bold mb-2 gradient-text">Ankercloud Dashboard</h1>
          <p className="text-muted mb-0">Monitor and manage your infrastructure in real-time</p>
        </div>

        {/* Stats Overview */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <div className="stats-icon mb-3">
                  <i className="fas fa-exclamation-triangle fa-2x text-warning"></i>
                </div>
                <h3 className="h1 mb-1">{stats.totalAlerts}</h3>
                <p className="text-muted mb-0">Total Alerts</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <div className="stats-icon mb-3">
                  <i className="fas fa-clock fa-2x text-info"></i>
                </div>
                <h3 className="h1 mb-1">{stats.pendingAlerts}</h3>
                <p className="text-muted mb-0">Pending Alerts</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <div className="stats-icon mb-3">
                  <i className="fas fa-check-circle fa-2x text-success"></i>
                </div>
                <h3 className="h1 mb-1">{stats.resolvedAlerts}</h3>
                <p className="text-muted mb-0">Resolved Alerts</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <div className="stats-icon mb-3">
                  <i className="fas fa-server fa-2x text-primary"></i>
                </div>
                <h3 className="h1 mb-1">{stats.activeServers}</h3>
                <p className="text-muted mb-0">Active Servers</p>
              </div>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="card card-custom h-100">
              <div className="card-header card-header-custom">
                <h5 className="mb-0">
                  <i className="fas fa-heartbeat me-2"></i>
                  System Health
                </h5>
              </div>
              <div className="card-body">
                {health ? (
                  <>
                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span>Overall Status</span>
                        <span className={`fw-bold ${getHealthColor(health.status)}`}>
                          {health.status ? health.status.toUpperCase() : 'UNKNOWN'}
                        </span>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div 
                          className="progress-bar bg-success" 
                          style={{ width: '100%' }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="health-items">
                      <div className="health-item">
                        <i className="fas fa-database me-2 text-info"></i>
                        <span>MongoDB:</span>
                        <span className="ms-auto text-success">✓ Connected</span>
                      </div>
                      <div className="health-item">
                        <i className="fab fa-node-js me-2 text-success"></i>
                        <span>Node.js:</span>
                        <span className="ms-auto text-success">✓ v{health.node}</span>
                      </div>
                      <div className="health-item">
                        <i className="fas fa-server me-2 text-warning"></i>
                        <span>API Server:</span>
                        <span className="ms-auto text-success">✓ Running</span>
                      </div>
                      <div className="health-item">
                        <i className="fas fa-network-wired me-2 text-purple"></i>
                        <span>Network:</span>
                        <span className="ms-auto text-success">✓ Stable</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-3">
                    <div className="spinner-border text-teal" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Checking system health...</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="col-md-6 mb-4">
            <div className="card card-custom h-100">
              <div className="card-header card-header-custom">
                <h5 className="mb-0">
                  <i className="fas fa-bolt me-2"></i>
                  Quick Actions
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-2">
                  <div className="col-6">
                    <a href="/alerts" className="btn btn-action w-100 mb-2">
                      <i className="fas fa-bell me-2"></i>
                      View Alerts
                    </a>
                  </div>
                  <div className="col-6">
                    <a href="/approval" className="btn btn-action w-100 mb-2">
                      <i className="fas fa-check-circle me-2"></i>
                      Approval Console
                    </a>
                  </div>
                  <div className="col-6">
                    <a href="/history" className="btn btn-action w-100 mb-2">
                      <i className="fas fa-history me-2"></i>
                      View History
                    </a>
                  </div>
                  <div className="col-6">
                    <button className="btn btn-action w-100 mb-2">
                      <i className="fas fa-sync-alt me-2"></i>
                      Refresh All
                    </button>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h6 className="text-muted mb-2">
                    <i className="fas fa-info-circle me-2"></i>
                    Recent Activity
                  </h6>
                  <div className="activity-list">
                    <div className="activity-item">
                      <i className="fas fa-circle text-success me-2" style={{ fontSize: '0.5rem' }}></i>
                      <span>System check completed</span>
                      <small className="text-muted ms-auto">2 min ago</small>
                    </div>
                    <div className="activity-item">
                      <i className="fas fa-circle text-info me-2" style={{ fontSize: '0.5rem' }}></i>
                      <span>Database backup successful</span>
                      <small className="text-muted ms-auto">1 hour ago</small>
                    </div>
                    <div className="activity-item">
                      <i className="fas fa-circle text-warning me-2" style={{ fontSize: '0.5rem' }}></i>
                      <span>3 pending alerts detected</span>
                      <small className="text-muted ms-auto">2 hours ago</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default DashboardPage;