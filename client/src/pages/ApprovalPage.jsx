import React, { useState } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import './ApprovalPage.css';

const ApprovalPage = () => {
  const [instanceId, setInstanceId] = useState('');
  const [hostIp, setHostIp] = useState('');
  const [status, setStatus] = useState({
    type: 'info',
    message: 'System ready. Fill in instance details and select an action.'
  });
  const [loading, setLoading] = useState(false);

  const LAMBDA_URL = "https://vkxq67u3n3bc4iodg73u26akci0rcqle.lambda-url.us-east-1.on.aws/";

  const triggerAction = async (action, service = "") => {
    if (action !== "reject" && (!instanceId.trim() || !hostIp.trim())) {
      setStatus({
        type: 'error',
        message: 'Please enter both Instance ID and Host IP'
      });
      return;
    }

    setLoading(true);
    setStatus({
      type: 'loading',
      message: `Processing ${getActionName(action)} request...`
    });

    try {
      let url = `${LAMBDA_URL}?action=${action}&instance_id=${instanceId}&host=${hostIp}`;
      if (service) {
        url += `&service=${service}`;
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: {
          'Accept': 'application/json'
        }
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseText = await response.text();
      
      if (responseText && responseText.toLowerCase().includes('error')) {
        setStatus({
          type: 'warning',
          message: `${getActionName(action)} triggered but backend reported: ${responseText.substring(0, 100)}`
        });
      } else {
        setStatus({
          type: 'success',
          message: `${getActionName(action)} execution started successfully. Check History for complete details.`
        });
        
        // Reset form for new action
        if (action !== 'reject') {
          setTimeout(() => {
            setInstanceId('');
            setHostIp('');
          }, 2000);
        }
      }
    } catch (error) {
      let errorMessage = 'Failed to trigger action. Please try again.';
      
      if (error.name === 'AbortError') {
        errorMessage = 'Request timeout. Please check your connection and try again.';
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Network error. Please check your connection.';
      } else if (error.message.includes('HTTP error')) {
        errorMessage = `Server error: ${error.message}`;
      }

      setStatus({
        type: 'error',
        message: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  const getActionName = (action) => {
    const actions = {
      'approve_ec2': 'EC2 Upgrade',
      'approve_mongo': 'MongoDB Restart',
      'approve_service': 'Apache Restart',
      'reject': 'Request Rejection'
    };
    return actions[action] || 'Action';
  };

  const getStatusIcon = (type) => {
    switch(type) {
      case 'success': return 'check-circle';
      case 'error': return 'exclamation-triangle';
      case 'warning': return 'exclamation-circle';
      case 'loading': return 'spinner fa-spin';
      default: return 'info-circle';
    }
  };

  const getStatusClass = (type) => {
    switch(type) {
      case 'success': return 'alert-success-custom';
      case 'error': return 'alert-error-custom';
      case 'warning': return 'alert-warning-custom';
      case 'loading': return 'alert-info-custom';
      default: return 'alert-info-custom';
    }
  };

  return (
    <div className="approval-container">
      <Navbar />
      
      <div className="container py-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className="h2 fw-bold mb-2 gradient-text">
            Approval Console
          </h1>
          <p className="text-muted mb-0">Review and approve infrastructure actions with confidence</p>
        </div>

        {/* Main Card */}
        <div className="card card-custom mb-4">
          <div className="card-header card-header-custom">
            <h3 className="h5 mb-0">
              <i className="fas fa-shield-alt me-2"></i>
              Request Approval
            </h3>
          </div>
          <div className="card-body p-4">
            {/* Input Form */}
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label for="instanceId" className="form-label fw-semibold">
                  <i className="fas fa-server me-2" style={{ color: '#22d1aa' }}></i>
                  Instance ID
                </label>
                <input 
                  type="text" 
                  className="form-control form-control-custom" 
                  id="instanceId"
                  value={instanceId}
                  onChange={(e) => setInstanceId(e.target.value)}
                  placeholder="e.g., i-0a1b2c3d4e5f6g7h8"
                  disabled={loading}
                />
                <div className="form-text">EC2 Instance ID to perform action on</div>
              </div>
              <div className="col-md-6">
                <label for="hostIp" className="form-label fw-semibold">
                  <i className="fas fa-network-wired me-2" style={{ color: '#22d1aa' }}></i>
                  Host IP Address
                </label>
                <input 
                  type="text" 
                  className="form-control form-control-custom" 
                  id="hostIp"
                  value={hostIp}
                  onChange={(e) => setHostIp(e.target.value)}
                  placeholder="e.g., 10.0.0.76"
                  disabled={loading}
                />
                <div className="form-text">Private IP address of the host</div>
              </div>
            </div>

            {/* Available Actions */}
            <h4 className="h5 mb-3" style={{ color: '#444' }}>Available Actions</h4>
            <div className="row g-3 mb-4">
              {/* EC2 Upgrade */}
              <div className="col-lg-3 col-md-6">
                <div className="card action-card ec2 h-100">
                  <div className="card-body text-center p-4">
                    <div className="action-icon ec2 mx-auto">
                      <i className="fas fa-arrow-up text-white"></i>
                    </div>
                    <h5 className="card-title mb-2">Upgrade EC2 Instance</h5>
                    <p className="card-text text-muted small mb-3">
                      Scale compute resources vertically to handle increased load
                    </p>
                    <button 
                      className="btn w-100" 
                      style={{ background: '#1abc9c', color: 'white' }}
                      onClick={() => triggerAction('approve_ec2')}
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : 'Approve Upgrade'}
                    </button>
                  </div>
                </div>
              </div>

              {/* MongoDB Restart */}
              <div className="col-lg-3 col-md-6">
                <div className="card action-card mongo h-100">
                  <div className="card-body text-center p-4">
                    <div className="action-icon mongo mx-auto">
                      <i className="fas fa-database text-white"></i>
                    </div>
                    <h5 className="card-title mb-2">Restart MongoDB</h5>
                    <p className="card-text text-muted small mb-3">
                      Restart database service with zero-downtime strategy
                    </p>
                    <button 
                      className="btn w-100" 
                      style={{ background: '#3498db', color: 'white' }}
                      onClick={() => triggerAction('approve_mongo')}
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : 'Approve Restart'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Apache Restart */}
              <div className="col-lg-3 col-md-6">
                <div className="card action-card apache h-100">
                  <div className="card-body text-center p-4">
                    <div className="action-icon apache mx-auto">
                      <i className="fas fa-server text-white"></i>
                    </div>
                    <h5 className="card-title mb-2">Restart Apache</h5>
                    <p className="card-text text-muted small mb-3">
                      Restart web server with graceful connection handling
                    </p>
                    <button 
                      className="btn w-100" 
                      style={{ background: '#9b59b6', color: 'white' }}
                      onClick={() => triggerAction('approve_service', 'apache2')}
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : 'Approve Restart'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Reject All */}
              <div className="col-lg-3 col-md-6">
                <div className="card action-card reject h-100">
                  <div className="card-body text-center p-4">
                    <div className="action-icon reject mx-auto">
                      <i className="fas fa-times-circle text-white"></i>
                    </div>
                    <h5 className="card-title mb-2">Reject Request</h5>
                    <p className="card-text text-muted small mb-3">
                      Deny all pending actions for this instance
                    </p>
                    <button 
                      className="btn w-100" 
                      style={{ background: '#e74c3c', color: 'white' }}
                      onClick={() => triggerAction('reject')}
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : 'Reject All Actions'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Panel */}
            <div className="status-panel">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0" style={{ color: '#444' }}>
                  <i className="fas fa-info-circle me-2"></i>
                  System Status
                </h5>
                <span className="text-muted small">
                  {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
              <div className={`alert ${getStatusClass(status.type)} alert-custom`}>
                <i className={`fas fa-${getStatusIcon(status.type)} me-2`}></i>
                <span>{status.message}</span>
                {status.type === 'error' && (
                  <div className="mt-3">
                    <button 
                      className="btn btn-sm btn-primary me-2" 
                      onClick={() => window.location.reload()}
                    >
                      <i className="fas fa-redo me-1"></i> Retry Action
                    </button>
                    <button 
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => setStatus({
                        type: 'info',
                        message: 'Ready for next action. Fill in the details above.'
                      })}
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ApprovalPage;