#!/usr/bin/env node

// Deployment verification script
import fs from 'fs';
import http from 'http';
import path from 'path';

function checkFile(path, description) {
  if (fs.existsSync(path)) {
    console.log(`✅ ${description}`);
    return true;
  } else {
    console.log(`❌ ${description} - Missing: ${path}`);
    return false;
  }
}

async function checkHealthEndpoint(port = 5000) {
  return new Promise((resolve, reject) => {
    const req = http.get(`http://0.0.0.0:${port}/health`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.status === 'healthy') {
            console.log(`✅ Health check passed on port ${port}`);
            resolve(true);
          } else {
            console.log(`❌ Health check failed: ${data}`);
            resolve(false);
          }
        } catch (e) {
          console.log(`❌ Health check invalid response: ${data}`);
          resolve(false);
        }
      });
    });
    
    req.on('error', (err) => {
      console.log(`❌ Health check connection failed: ${err.message}`);
      resolve(false);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      console.log(`❌ Health check timeout on port ${port}`);
      resolve(false);
    });
  });
}

async function main() {
  console.log('🚀 Checking deployment readiness...\n');
  
  const checks = [
    checkFile('server/production.ts', 'Production server file'),
    checkFile('production-start.js', 'Production start script'),
    checkFile('package.json', 'Package.json'),
    checkFile('shared/schema.ts', 'Database schema'),
    checkFile('server/routes.ts', 'API routes')
  ];
  
  const buildChecks = [
    checkFile('dist/index.js', 'Built server bundle'),
    checkFile('dist/public/index.html', 'Built client files')
  ];
  
  console.log('\n📋 Build artifacts:');
  buildChecks.forEach(check => check);
  
  console.log('\n🏥 Testing health endpoint...');
  const healthOk = await checkHealthEndpoint();
  
  const allBasicChecks = checks.every(c => c);
  const allBuildChecks = buildChecks.every(c => c);
  
  console.log('\n📊 Summary:');
  console.log(`Basic files: ${allBasicChecks ? '✅' : '❌'}`);
  console.log(`Build artifacts: ${allBuildChecks ? '✅' : '❌'}`);
  console.log(`Health endpoint: ${healthOk ? '✅' : '❌'}`);
  
  if (allBasicChecks && healthOk) {
    console.log('\n🎉 Deployment ready!');
    console.log('💡 Recommended deployment command: npm run build && npm start');
    if (!allBuildChecks) {
      console.log('⚠️  Note: Run npm run build first to create build artifacts');
    }
  } else {
    console.log('\n❌ Deployment not ready - fix issues above');
    process.exit(1);
  }
}

main().catch(console.error);