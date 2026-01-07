const express = require('express');
const router = express.Router();
const axios = require('axios');
const { authorize } = require('../middleware/auth');

const ST2_API_KEY = 'OTIyMTQ3YjE2Yjc1MDNmODY2MTJmOGY0MDM5MjU1Y2JjMWEzM2RlYTQwYjI4MWJlMTQxNjhkNGFhNzA0ZGY4Yw';
const ST2_API_BASE = 'https://3.216.124.144/api/v1';
const LAMBDA_URL = "https://vkxq67u3n3bc4iodg73u26akci0rcqle.lambda-url.us-east-1.on.aws/";

// StackStorm API proxy
router.get('/st2/*', authorize(['admin', 'operator', 'viewer']), async (req, res) => {
  try {
    const path = req.params[0];
    const queryString = req.url.includes('?') ? req.url.substring(req.url.indexOf('?')) : '';
    const url = `${ST2_API_BASE}/${path}${queryString}`;
    
    console.log('ST2 API Request:', url);
    
    const response = await axios.get(url, {
      headers: {
        'St2-Api-Key': ST2_API_KEY,
        'Accept': 'application/json'
      },
      timeout: 10000
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('ST2 API error:', error.message);
    res.status(error.response?.status || 500).json({ 
      error: 'ST2 API request failed',
      message: error.message 
    });
  }
});

// Lambda API proxy
router.get('/lambda', authorize(['admin', 'operator']), async (req, res) => {
  try {
    const { action, instance_id, host, service } = req.query;
    let url = `${LAMBDA_URL}?action=${action}`;
    
    if (instance_id) url += `&instance_id=${instance_id}`;
    if (host) url += `&host=${host}`;
    if (service) url += `&service=${service}`;
    
    console.log('Lambda Request:', url);
    
    const response = await axios.get(url, {
      timeout: 15000
    });
    
    res.json({ 
      result: response.data, 
      success: true,
      status: response.status 
    });
  } catch (error) {
    console.error('Lambda error:', error.message);
    res.status(500).json({ 
      error: 'Lambda request failed',
      message: error.message 
    });
  }
});

// Dashboard stats
router.get('/dashboard/stats', authorize(['admin', 'operator', 'viewer']), async (req, res) => {
  try {
    const response = await axios.get(`${ST2_API_BASE}/executions?limit=100`, {
      headers: {
        'St2-Api-Key': ST2_API_KEY,
        'Accept': 'application/json'
      },
      timeout: 10000
    });
    
    const data = response.data || [];
    
    // Calculate statistics
    const stats = {
      total: data.length,
      succeeded: data.filter(e => e.status === 'succeeded').length,
      failed: data.filter(e => e.status === 'failed').length,
      running: data.filter(e => e.status === 'running').length,
      today: data.filter(e => {
        if (!e.start_timestamp) return false;
        const execDate = new Date(e.start_timestamp);
        const today = new Date();
        return execDate.toDateString() === today.toDateString();
      }).length
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Stats error:', error.message);
    res.json({
      total: 0,
      succeeded: 0,
      failed: 0,
      running: 0,
      today: 0,
      error: 'Could not fetch stats'
    });
  }
});

module.exports = router;