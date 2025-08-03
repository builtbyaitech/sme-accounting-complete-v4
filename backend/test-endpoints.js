
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Test data
const testUser = {
  email: 'test@example.com',
  password: 'Test1234!',
  name: 'Test User'
};

const testAccount = {
  name: 'Test Account',
  code: 'ACC001',
  type: 'Asset',
  balance: 1000
};

const testBusiness = {
  name: 'Test Business',
  address: '123 Test St',
  phone: '555-0123'
};

const testBranch = {
  name: 'Main Branch',
  address: '456 Branch St',
  phone: '555-0456'
};

const testJournal = {
  description: 'Test Journal Entry',
  date: new Date(),
  entries: [
    { account: null, type: 'debit', amount: 500 },
    { account: null, type: 'credit', amount: 500 }
  ]
};

let authToken = '';

async function testEndpoint(method, url, data = null, needsAuth = false) {
  try {
    const config = {
      method,
      url: `${BASE_URL}${url}`,
      headers: needsAuth ? { Authorization: `Bearer ${authToken}` } : {}
    };
    
    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    console.log(`✅ ${method} ${url} - Status: ${response.status}`);
    return response.data;
  } catch (error) {
    console.log(`❌ ${method} ${url} - Error: ${error.response?.status || error.message}`);
    return null;
  }
}

async function testAllEndpoints() {
  console.log('🚀 Testing API Endpoints...\n');

  // Test root endpoint
  await testEndpoint('GET', '/');

  // Test auth endpoints
  console.log('\n📝 Testing Authentication Endpoints:');
  const registerResult = await testEndpoint('POST', '/api/auth/register', testUser);
  const loginResult = await testEndpoint('POST', '/api/auth/login', {
    email: testUser.email,
    password: testUser.password
  });

  if (loginResult && loginResult.token) {
    authToken = loginResult.token;
    console.log('🔑 Auth token obtained');
  }

  // Test protected endpoints
  console.log('\n🏢 Testing Business Endpoints:');
  await testEndpoint('POST', '/api/business', testBusiness, true);
  await testEndpoint('GET', '/api/business', null, true);

  console.log('\n🏪 Testing Branch Endpoints:');
  await testEndpoint('POST', '/api/branch', testBranch, true);
  await testEndpoint('GET', '/api/branch', null, true);

  console.log('\n💰 Testing Account Endpoints:');
  const account1 = await testEndpoint('POST', '/api/accounts', testAccount, true);
  const account2 = await testEndpoint('POST', '/api/accounts', {
    name: 'Test Account 2',
    code: 'ACC002',
    type: 'Liability',
    balance: 500
  }, true);
  await testEndpoint('GET', '/api/accounts', null, true);

  console.log('\n📊 Testing Journal Endpoints:');
  if (account1 && account2) {
    // Update journal entries with actual account IDs
    testJournal.entries[0].account = account1._id || account1.id;
    testJournal.entries[1].account = account2._id || account2.id;
    await testEndpoint('POST', '/api/journals', testJournal, true);
  }
  await testEndpoint('GET', '/api/journals', null, true);

  console.log('\n📈 Testing Report Endpoints:');
  await testEndpoint('GET', '/api/reports/profit-loss', null, true);

  console.log('\n🏁 API Testing Complete!');
}

// Add missing dependencies check
async function checkDependencies() {
  try {
    require('axios');
    console.log('✅ axios is available');
  } catch (e) {
    console.log('❌ axios not found - installing...');
    const { exec } = require('child_process');
    exec('npm install axios', (error, stdout, stderr) => {
      if (error) {
        console.error('Error installing axios:', error);
        return;
      }
      console.log('✅ axios installed');
      testAllEndpoints();
    });
    return false;
  }
  return true;
}

// Run tests
if (require.main === module) {
  checkDependencies().then(ready => {
    if (ready) {
      testAllEndpoints();
    }
  });
}

module.exports = { testAllEndpoints };
