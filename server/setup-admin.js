#!/usr/bin/env node
const axios = require('axios');

async function setupAdmin() {
  try {
    console.log('Setting up admin user...');
    
    const response = await axios.post('http://localhost:5000/api/setup');
    
    console.log('\n✅ Setup successful!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    
    if (response.data.credentials) {
      console.log('\n📋 Login credentials:');
      console.log(`Username: ${response.data.credentials.username}`);
      console.log(`Password: ${response.data.credentials.password}`);
      console.log('\n⚠️  IMPORTANT: Change the password immediately!');
    }
    
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    if (error.response) {
      console.error('Server response:', error.response.data);
    }
    process.exit(1);
  }
}

// Wait a moment for server to start
setTimeout(setupAdmin, 3000);