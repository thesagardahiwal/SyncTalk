import { Response } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware';
import Message from '../models/Message';

export const getMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const skip = (page - 1) * limit;

    const messages = await Message.find()
      .populate('sender', 'username isOnline lastSeen')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Reverse to send oldest first on the client, or keep as is.
    // Usually for a chat app, we want the most recent messages, but client displays them bottom-up.
    // We send newest first, and client can reverse them.
    res.status(200).json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ message: 'Server error while fetching messages' });
  }
};

export const createMessage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { text } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    if (!text || text.trim() === '') {
      res.status(400).json({ message: 'Message text is required' });
      return;
    }

    const newMessage = await Message.create({
      sender: userId,
      text: text.trim(),
      status: 'sent',
    });

    // Populate sender details before returning
    await newMessage.populate('sender', 'username isOnline lastSeen');

    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Error creating message:', error);
    res.status(500).json({ message: 'Server error while creating message' });
  }
};
