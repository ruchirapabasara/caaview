#!/usr/bin/env node

// Quick production test without full build
import { spawn } from 'child_process';
import http from 'http';

async function testHealthCheck(port = 5000) {
  return new Promise((resolve, reject) => {
    const req = http.get(`http://localhost:${port}/health`, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const health = JSON.parse(data);
          resolve(health);
        } catch (e) {
          reject(new Error(`Invalid response: ${data}`));
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    req.setTimeout(3000, () => {
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

async function testProductionServer() {
  console.log('🧪 Testing production server...');
  
  // Start production server
  const server = spawn('npx', ['tsx', 'server/production.ts'], {
    env: { ...process.env, PORT: '5001', NODE_ENV: 'production' },
    stdio: 'pipe'
  });
  
  // Wait for server to start
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  try {
    // Test health check
    const health = await testHealthCheck(5001);
    console.log('✅ Production server health:', health);
    
    // Test root endpoint
    const rootReq = http.get('http://localhost:5001/', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        console.log('✅ Root endpoint response:', data.substring(0, 100));
      });
    });
    
    rootReq.on('error', (err) => {
      console.log('❌ Root endpoint failed:', err.message);
    });
    
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
  }
  
  // Clean up
  setTimeout(() => {
    server.kill();
    console.log('🧹 Test complete');
  }, 5000);
}

testProductionServer().catch(console.error);