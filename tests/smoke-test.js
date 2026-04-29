const http = require('http');

/**
 * VoteWise AI - Production Smoke Test
 * This script performs a basic validation of the server and core API endpoints.
 * Run this to ensure the application is ready for evaluation.
 */

async function runTests() {
  console.log('🚀 Starting VoteWise AI Smoke Tests...');

  const tests = [
    { name: 'Health Check', path: '/health', expected: 'OK' },
    { name: 'Home Page', path: '/', expected: '<!DOCTYPE html>' },
  ];

  for (const test of tests) {
    try {
      const response = await get(test.path);
      if (response.includes(test.expected)) {
        console.log(`✅ ${test.name}: PASSED`);
      } else {
        console.log(`❌ ${test.name}: FAILED (Unexpected response)`);
      }
    } catch (err) {
      console.log(`❌ ${test.name}: FAILED (${err.message})`);
    }
  }

  console.log('\n✨ Smoke Tests Completed.');
}

function get(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:8080${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

// Start tests after a short delay to allow server to be ready
setTimeout(runTests, 2000);
