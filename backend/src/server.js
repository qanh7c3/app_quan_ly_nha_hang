require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const app = require('./app');

const server = http.createServer(app);

connectDB().catch((err) => {
  console.error('MongoDB startup error:', err.message);
});

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.set('socketio', io);

io.on('connection', (socket) => {
  console.log(`⚡ Client kết nối Socket.IO: ${socket.id}`);

  socket.on('join:kitchen', () => {
    socket.join('kitchen_room');
    console.log(`👨‍🍳 Socket ${socket.id} đã vào kênh Kitchen Display`);
  });

  socket.on('join:cashier', () => {
    socket.join('cashier_room');
    console.log(`💵 Socket ${socket.id} đã vào kênh Thu ngân`);
  });

  socket.on('disconnect', () => {
    console.log(`🔌 Client ngắt kết nối: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Máy chủ Backend đang chạy tại http://localhost:${PORT}`);
});
