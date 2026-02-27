const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Basic in-memory list of connected users (by socket id)
const users = new Map();

io.on('connection', socket => {
  console.log(`Socket connected: ${socket.id}`);

  // When a user joins, store their name
  socket.on('join', username => {
    const safeName = (username && String(username).trim()) || 'Anonymous';
    users.set(socket.id, safeName);

    socket.emit('system-message', `You joined as ${safeName}. Open another tab to chat with yourself.`);
    socket.broadcast.emit('system-message', `${safeName} joined the chat.`);
  });

  // Chat message event
  socket.on('chat-message', msg => {
    const username = users.get(socket.id) || 'Anonymous';
    const payload = {
      username,
      message: String(msg || '').slice(0, 500), // basic guard
      timestamp: Date.now()
    };

    // Broadcast to all clients, including sender
    io.emit('chat-message', payload);
  });

  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      io.emit('system-message', `${username} left the chat.`);
      users.delete(socket.id);
    }
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Real-time chat server running at http://localhost:${PORT}`);
});

