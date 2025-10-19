import express, { Response } from 'express';
import cors from 'cors';
import bookingsRouter from './routes/bookings';
import { checkConnection } from './services/notion';

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', async (req, res: Response) => {
  try {
    const notionStatus = await checkConnection();

    res.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      notion: notionStatus.connected ? '✅ Connected' : `❌ ${notionStatus.error}`,
    });
  } catch (error) {
    console.error('Health check error:', error);
    res.status(500).json({
      status: 'error',
      timestamp: new Date().toISOString(),
      notion: '❌ Error',
    });
  }
});

// API Routes
app.use('/api', bookingsRouter);

// Serve static files from client build (for production)
const path = require('path');
const clientBuildPath = path.join(__dirname, '../../client/dist');
app.use(express.static(clientBuildPath));

// SPA fallback - serve index.html for any unmatched routes
app.get('*', (req, res) => {
  res.sendFile(path.join(clientBuildPath, 'index.html'), (err) => {
    if (err) {
      res.status(404).json({ error: 'Not found' });
    }
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
  console.log(`📝 API: http://localhost:${port}/api/bookings`);
  console.log(`❤️ Health check: http://localhost:${port}/health`);
});
