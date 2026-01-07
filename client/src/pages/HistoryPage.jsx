import React, { useState, useEffect } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import './HistoryPage.css';

const HistoryPage = () => {
  const [executions, setExecutions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExecutions();
  }, []);

  const fetchExecutions = () => {
    // Mock data - replace with actual API call
    const mockExecutions = [
      {
        id: 'exec-001',
        action: 'aws_triggers.zabbix_full_approval_flow',
        instanceId: 'i-0a1b2c3d4e5f6g7h8',
        hostIp: '10.0.0.101',
        status: 'succeeded',
        startTime: '2024-01-05T10:30:00Z',
        elapsedSeconds: 45.2,
        steps: 4,
        user: 'st2admin'
      },
      {
        id: 'exec-002',
        action: 'aws_triggers.ssm_restart_service',
        instanceId: 'i-1a2b3c4d5e6f7g8h9',
        hostIp: '10.0.0.102',
        status: 'failed',
        startTime: '2024-01-05T09:15:00Z',
        elapsedSeconds: 12.5,
        steps: 2,
        user: 'st2admin'
      },
      {
        id: 'exec-003',
        action: 'aws_triggers.approve_ec2_upgrade',
        instanceId: 'i-2b3c4d5e6f7g8h9i0',
        hostIp: '10.0.0.103',
        status: 'succeeded',
        startTime: '2024-01-04T14:20:00Z',
        elapsedSeconds: 28.7,
        steps: 3,
        user: 'admin'
      }
    ];
    
    setTimeout(() => {
      setExecutions(mockExecutions);
      setLoading(false);
    }, 1000);
  };

  const getFilteredExecutions = () => {
    let filtered = executions;
    
    if (filter !== 'all') {
      filtered = filtered.filter(exec => exec.status === filter);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(exec => 
        exec.instanceId.toLowerCase().includes(searchLower) ||
        exec.hostIp.toLowerCase().includes(searchLower) ||
        exec.action.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'succeeded': return 'success';
      case 'failed': return 'danger';
      case 'running': return 'primary';
      default: return 'secondary';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'succeeded': return 'Successful';
      case 'failed': return 'Failed';
      case 'running': return 'Running';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };

  const getActionType = (action) => {
    if (action.includes('ec2')) return 'EC2';
    if (action.includes('mongo')) return 'MongoDB';
    if (action.includes('apache')) return 'Apache';
    if (action.includes('ssm')) return 'SSM';
    return 'Workflow';
  };

  const getActionIcon = (action) => {
    if (action.includes('ec2')) return 'server';
    if (action.includes('mongo')) return 'database';
    if (action.includes('apache')) return 'server';
    if (action.includes('ssm')) return 'terminal';
    return 'cogs';
  };

  return (
    <div className="history-container">
      <Navbar />
      
      <div className="container py-4">
        {/* Page Header */}
        <div className="mb-4">
          <h1 className="h2 fw-bold mb-2 gradient-text">
            Complete Execution History
          </h1>
          <p className="text-muted mb-0">Unified view of all actions and their dependencies</p>
        </div>

        {/* Stats Summary */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <h3 className="h1 mb-1 text-primary">{executions.length}</h3>
                <p className="text-muted mb-0">Total Executions</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <h3 className="h1 mb-1 text-success">
                  {executions.filter(e => e.status === 'succeeded').length}
                </h3>
                <p className="text-muted mb-0">Fully Successful</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <h3 className="h1 mb-1 text-warning">
                  {executions.filter(e => e.status === 'running').length}
                </h3>
                <p className="text-muted mb-0">Running</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card card-custom h-100">
              <div className="card-body text-center">
                <h3 className="h1 mb-1 text-danger">
                  {executions.filter(e => e.status === 'failed').length}
                </h3>
                <p className="text-muted mb-0">Failed</p>
              </div>
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="card card-custom">
          <div className="card-header card-header-custom d-flex justify-content-between align-items-center">
            <h5 className="mb-0">
              <i className="fas fa-table me-2"></i>
              Execution History
            </h5>
            <div className="d-flex gap-2">
              <input 
                type="text" 
                className="form-control form-control-sm" 
                style={{ width: '200px' }}
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select 
                className="form-select form-select-sm" 
                style={{ width: '150px' }}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="succeeded">Successful</option>
                <option value="running">Running</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr className="text-dark">
                    <th>Timestamp</th>
                    <th>Workflow</th>
                    <th>Instance / Host</th>
                    <th>Status</th>
                    <th>Steps</th>
                    <th>Duration</th>
                    <th>Initiator</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-2 text-muted">Loading execution history...</p>
                      </td>
                    </tr>
                  ) : getFilteredExecutions().length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-4 text-muted">
                        <i className="fas fa-search fa-2x mb-3"></i>
                        <h5>No executions found</h5>
                        <p>Try adjusting your search or filters</p>
                      </td>
                    </tr>
                  ) : (
                    getFilteredExecutions().map(exec => (
                      <tr key={exec.id}>
                        <td>
                          <div className="fw-semibold">{formatDate(exec.startTime)}</div>
                          <small className="text-muted">{formatTime(exec.startTime)}</small>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <i className={`fas fa-${getActionIcon(exec.action)} me-2 text-${getActionType(exec.action) === 'EC2' ? 'success' : 'info'}`}></i>
                            <div>
                              <div className="fw-medium">{getActionType(exec.action)}</div>
                              <small className="text-muted">{exec.action}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div><small className="text-dark">Instance:</small> {exec.instanceId}</div>
                          <div><small className="text-dark">Host:</small> {exec.hostIp}</div>
                        </td>
                        <td>
                          <span className={`badge bg-${getStatusColor(exec.status)}`}>
                            {getStatusText(exec.status)}
                          </span>
                        </td>
                        <td>{exec.steps}</td>
                        <td>{exec.elapsedSeconds ? `${exec.elapsedSeconds.toFixed(2)}s` : 'N/A'}</td>
                        <td>{exec.user}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default HistoryPage;