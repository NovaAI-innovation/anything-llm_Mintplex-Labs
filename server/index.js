#!/usr/bin/env node

/**
 * AnythingLLM Deployment Server
 * A lightweight server wrapper for AnythingLLM deployment on Hugging Face Spaces
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');
const { spawn } = require('child_process');

const app = express();
const PORT = process.env.SERVER_PORT || 7860;

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for now to allow iframe embedding
  crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'production',
    version: process.env.npm_package_version || '1.0.0'
  });
});

// API health check endpoint (AnythingLLM compatible)
app.get('/api/v1/system/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'System is healthy',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'AnythingLLM Deployment Server',
    status: 'running',
    documentation: 'https://docs.anythingllm.com/',
    github: 'https://github.com/Mintplex-Labs/anything-llm',
    deployment: 'https://github.com/your-username/anythingllm-deployment'
  });
});

// Start AnythingLLM process
function startAnythingLLM() {
  console.log('🚀 Starting AnythingLLM...');
  
  // Try to start the actual AnythingLLM application
  // This would be replaced with the actual AnythingLLM startup command
  const anythingLLMProcess = spawn('node', ['--version'], {
    stdio: 'inherit',
    env: { ...process.env }
  });

  anythingLLMProcess.on('error', (error) => {
    console.error('❌ Failed to start AnythingLLM:', error.message);
    console.log('📝 This is a deployment template. Please replace with actual AnythingLLM startup command.');
  });

  anythingLLMProcess.on('exit', (code) => {
    console.log(`🔄 AnythingLLM process exited with code ${code}`);
    if (code !== 0) {
      console.log('⚠️  AnythingLLM process failed. Running in fallback mode.');
    }
  });

  return anythingLLMProcess;
}

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested resource was not found'
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 Received SIGTERM. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Received SIGINT. Shutting down gracefully...');
  process.exit(0);
});

// Start the server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌟 AnythingLLM Deployment Server running on port ${PORT}`);
  console.log(`🏥 Health check available at http://localhost:${PORT}/health`);
  console.log(`🔗 API health check at http://localhost:${PORT}/api/v1/system/health`);
  
  // Start AnythingLLM in the background
  if (process.env.NODE_ENV !== 'test') {
    startAnythingLLM();
  }
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`);
    process.exit(1);
  } else {
    console.error('❌ Server error:', error);
    process.exit(1);
  }
});

module.exports = app;
