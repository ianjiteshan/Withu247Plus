import 'dotenv/config.js';
import express from 'express';
import cors from 'cors';
import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import emotionRoutes from './routes/emotionRoutes.js';
import symptomRoutes from './routes/symptomAnalysisRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import logger from './utils/logger.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Database connection (non-blocking — server starts even if DB is unavailable)
await connectDB();

// ============================================
// Routes
// ============================================
app.use('/api/auth', authRoutes);             // POST /register, /login, GET /me, POST /logout
app.use('/api/chat', chatRoutes);             // POST /send, GET /history, DELETE /clear
app.use('/api/emotion', emotionRoutes);       // POST /analyze, GET /history, GET /stats, DELETE /clear
app.use('/api/analyze-symptoms', symptomRoutes); // POST /, POST /triage, GET /history
app.use('/api/nearby-doctors', doctorRoutes); // GET /

// Convenience aliases to match the exact endpoint paths the user requested
app.use('/api/triage', (req, res, next) => {
  // Forward POST /api/triage → POST /api/analyze-symptoms/triage
  req.url = '/triage' + req.url;
  symptomRoutes(req, res, next);
});

app.use('/api/chat-history', (req, res, next) => {
  // Forward GET /api/chat-history → GET /api/chat/history
  req.url = '/history' + req.url;
  chatRoutes(req, res, next);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Backend server is running', version: '1.0.0' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err.message);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    details: err.message,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Backend Node.js server running on port ${PORT}`);
});
