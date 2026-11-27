const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
require('dotenv').config(); // fallback
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const server = http.createServer(app);

// Connect Database
connectDB();

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Setup Socket.IO
const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, postman) or matching CLIENT_URL
      if (!origin || origin === CLIENT_URL || origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(null, true); // Permissive in dev/fallback or match
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  },
});

// Attach io to express app so routes/controllers can emit events
app.set('io', io);

// Security & Utility Middleware
app.use(
  helmet({
    contentSecurityPolicy: false, // allow flexible development / fonts
    crossOriginEmbedderPolicy: false,
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === CLIENT_URL || origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Real-time viewer tracking state
let activeViewers = 0;

io.on('connection', (socket) => {
  activeViewers += 1;
  io.emit('viewer_count', activeViewers);

  // Broadcast friendly wave toast to all visitors
  socket.on('send_wave', (data) => {
    io.emit('receive_wave', {
      sender: data?.name || 'A fellow developer',
      timestamp: new Date().toISOString(),
      message: '👋 sent a friendly wave!',
    });
  });

  socket.on('disconnect', () => {
    activeViewers = Math.max(0, activeViewers - 1);
    io.emit('viewer_count', activeViewers);
  });
});

// API Routes
app.use('/api', apiRoutes);

// Root greeting
app.get('/', (req, res) => {
  res.json({
    message: 'Samardi Nageswararao Portfolio API Server',
    status: 'online',
    docs: '/api/health',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Unhandled Error]', err);
  res.status(500).json({
    message: 'An internal server error occurred',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

server.listen(PORT, () => {
  console.log(`[Server] Portfolio backend running on port ${PORT}`);
  console.log(`[Server] Allowed CLIENT_URL: ${CLIENT_URL}`);
});
