import app from './server.js';

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

// Wait a bit for MongoDB to attempt connection
setTimeout(() => {
  const server = app.listen(PORT, HOST, () => {
    console.log(`✓ Server running on http://${HOST}:${PORT}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV}`);
    console.log(`✓ API Health: http://localhost:${PORT}/api/health`);
  });

  process.on('unhandledRejection', (err) => {
    console.log(`✗ Error: ${err.message}`);
    server.close(() => process.exit(1));
  });
}, 1000);
