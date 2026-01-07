// Simple test script for the API
const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing Ankercloud API...\n');
  
  try {
    // 1. Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthRes = await axios.get('http://localhost:5000/health');
    console.log('   ✅ Health:', healthRes.data.status);
    console.log('   MongoDB:', healthRes.data.mongo);
    
    // 2. Test login
    console.log('\n2. Testing login...');
    const loginRes = await axios.post(`${API_BASE}/auth/login`, {
      username: 'admin',
      password: 'admin123'
    }, {
      withCredentials: true
    });
    console.log('   ✅ Login successful');
    console.log('   User:', loginRes.data.user.username);
    console.log('   Role:', loginRes.data.user.role);
    
    // 3. Test session
    console.log('\n3. Testing session...');
    const sessionRes = await axios.get(`${API_BASE}/auth/session`, {
      withCredentials: true
    });
    console.log('   ✅ Session active:', sessionRes.data.authenticated);
    
    // 4. Test protected route
    console.log('\n4. Testing protected route...');
    const protectedRes = await axios.get(`${API_BASE}/test`, {
      withCredentials: true
    });
    console.log('   ✅ Protected route accessed');
    console.log('   Message:', protectedRes.data.message);
    
    // 5. Test logout
    console.log('\n5. Testing logout...');
    const logoutRes = await axios.post(`${API_BASE}/auth/logout`, {}, {
      withCredentials: true
    });
    console.log('   ✅', logoutRes.data.message);
    
    console.log('\n🎉 All tests passed!');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Response:', error.response.data);
    }
  }
}

// Wait for server to start
setTimeout(testAPI, 5000);
