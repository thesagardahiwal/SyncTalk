import { Server as SocketIOServer, Socket } from 'socket.io';
import { Server as HttpServer } from 'http';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Message from '../models/Message';

interface AuthSocket extends Socket {
  user?: {
    id: string;
    username: string;
  };
}

export const initSocket = (server: HttpServer) => {
  const io = new SocketIOServer(server, {
    cors: {
      origin: '*', // For development
      methods: ['GET', 'POST']
    }
  });

  // Socket Authentication Middleware
  io.use((socket: AuthSocket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.query.token;
    
    if (!token) {
      return next(new Error('Authentication error: Token missing'));
    }
    
    try {
      const secret = process.env.JWT_SECRET || 'secret';
      const decoded = jwt.verify(token, secret) as { id: string; username: string };
      socket.user = decoded;
      next();
    } catch (err) {
      return next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', async (socket: AuthSocket) => {
    const userId = socket.user?.id;
    console.log(`Socket connected: ${socket.id}, User: ${socket.user?.username}`);

    if (userId) {
      // Set user online
      await User.findByIdAndUpdate(userId, { isOnline: true, lastSeen: new Date() });
      io.emit('user-online', { userId, username: socket.user?.username });
    }

    // Join a global room by default
    socket.on('join', (room: string) => {
      socket.join(room);
      console.log(`${socket.user?.username} joined room: ${room}`);
    });

    // Handle sending a message
    socket.on('send-message', async (data: { room: string, message: any }) => {
      try {
        if (!userId) return;
        
        // Save message to database
        const newMessage = await Message.create({
          sender: userId,
          text: data.message.content || data.message.text,
          status: 'sent',
        });
        
        // Populate sender details so the client doesn't crash on message.sender._id
        await newMessage.populate('sender', 'username isOnline lastSeen');
        
        // Broadcast the fully populated message to the room
        io.to(data.room).emit('new-message', newMessage);
      } catch (error) {
        console.error('Error saving socket message:', error);
      }
    });

    // Typing indicators
    socket.on('typing', (data: { room: string }) => {
      socket.to(data.room).emit('typing', { userId, username: socket.user?.username });
    });

    socket.on('stop-typing', (data: { room: string }) => {
      socket.to(data.room).emit('stop-typing', { userId });
    });

    // Message read status
    socket.on('message-read', (data: { messageId: string, room: string }) => {
      io.to(data.room).emit('message-status', { messageId: data.messageId, status: 'read', readBy: userId });
    });

    socket.on('disconnect', async () => {
      console.log(`Socket disconnected: ${socket.id}`);
      if (userId) {
        await User.findByIdAndUpdate(userId, { isOnline: false, lastSeen: new Date() });
        io.emit('user-offline', { userId, lastSeen: new Date() });
      }
    });
  });

  return io;
};
