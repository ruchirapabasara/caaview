#!/usr/bin/env node

import { spawn } from 'child_process';
import http from 'http';

console.log('🔍 Testing health check endpoints...');

// Simple health check test
async function testHealthEndpoint(port = 5000) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: port,
      path: '/health',
      method: 'GET',
      timeout: 5000
    };

    const start = Date.now();
    const req = http.request(options, (res) => {
      const duration = Date.now() - start;
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          console.log(`✅ Health check responded in ${duration}ms`);
          console.log(`Response: ${JSON.stringify(response)}`);
          resolve(true);
        } catch (error) {
          console.log(`❌ Invalid JSON response: ${data}`);
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      const duration = Date.now() - start;
      console.log(`❌ Health check failed after ${duration}ms: ${error.message}`);
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('❌ Health check timed out after 5 seconds');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// Test root endpoint
async function testRootEndpoint(port = 5000) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: port,
      path: '/',
      method: 'GET',
      timeout: 5000
    };

    const start = Date.now();
    const req = http.request(options, (res) => {
      const duration = Date.now() - start;
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          console.log(`✅ Root endpoint responded in ${duration}ms`);
          console.log(`Response: ${JSON.stringify(response)}`);
          resolve(true);
        } catch (error) {
          console.log(`❌ Invalid JSON response: ${data}`);
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      const duration = Date.now() - start;
      console.log(`❌ Root endpoint failed after ${duration}ms: ${error.message}`);
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('❌ Root endpoint timed out after 5 seconds');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

async function main() {
  // Wait for server to be ready
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  console.log('\n🏥 Testing health check endpoint...');
  const healthResult = await testHealthEndpoint();
  
  console.log('\n🏠 Testing root endpoint...');
  const rootResult = await testRootEndpoint();
  
  if (healthResult && rootResult) {
    console.log('\n✅ All health check tests passed!');
    console.log('🚀 Server is ready for deployment');
  } else {
    console.log('\n❌ Some health check tests failed');
    console.log('🔧 Server may need fixes before deployment');
  }
}

main();