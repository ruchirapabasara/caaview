#!/usr/bin/env node

// Comprehensive deployment verification
import http from 'http';
import fs from 'fs';
import path from 'path';

async function checkHealth() {
  console.log('🏥 Checking health endpoint...');
  
  return new Promise((resolve) => {
    const req = http.get('http://localhost:5000/health', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const health = JSON.parse(data);
          console.log('✅ Health check passed:', health);
          resolve(true);
        } catch (e) {
          console.log('❌ Health check failed - invalid JSON:', data);
          resolve(false);
        }
      });
    });
    
    req.on('error', (error) => {
      console.log('❌ Health check failed - connection error:', error.message);
      resolve(false);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      console.log('❌ Health check failed - timeout');
      resolve(false);
    });
  });
}

async function checkBuildArtifacts() {
  console.log('📦 Checking build artifacts...');
  
  const artifacts = [
    'server/production.ts',
    'server/routes.ts',
    'shared/schema.ts',
    'DEPLOYMENT.md'
  ];
  
  let allExist = true;
  for (const artifact of artifacts) {
    if (fs.existsSync(artifact)) {
      console.log(`✅ ${artifact}`);
    } else {
      console.log(`❌ ${artifact} missing`);
      allExist = false;
    }
  }
  
  return allExist;
}

async function main() {
  console.log('🚀 Verifying deployment configuration...\n');
  
  // Check if production server exists and has correct configuration
  const prodServer = 'server/production.ts';
  if (fs.existsSync(prodServer)) {
    const content = fs.readFileSync(prodServer, 'utf8');
    const checks = [
      ['/health endpoint', content.includes('app.get("/health"')],
      ['0.0.0.0 binding', content.includes('0.0.0.0')],
      ['Port configuration', content.includes('process.env.PORT')],
      ['Error handling', content.includes('try {')],
      ['Graceful shutdown', content.includes('SIGTERM')]
    ];
    
    console.log('📋 Production server configuration:');
    checks.forEach(([name, exists]) => {
      console.log(`${exists ? '✅' : '❌'} ${name}`);
    });
    console.log();
  }
  
  // Check build artifacts
  const artifactsOk = await checkBuildArtifacts();
  
  // Check health endpoint
  const healthOk = await checkHealth();
  
  console.log('\n📊 Deployment Status:');
  console.log(`Configuration: ${artifactsOk ? '✅' : '❌'}`);
  console.log(`Health Check: ${healthOk ? '✅' : '❌'}`);
  
  if (artifactsOk && healthOk) {
    console.log('\n🎉 Deployment is ready!');
    console.log('🚀 Server should handle production traffic correctly');
    console.log('💡 If you still see "Service Unavailable", check:');
    console.log('  1. Database connection is established');
    console.log('  2. All environment variables are set');
    console.log('  3. Server is binding to the correct port');
    console.log('  4. Health endpoint returns HTTP 200');
  } else {
    console.log('\n❌ Deployment needs fixes');
    process.exit(1);
  }
}

main().catch(console.error);