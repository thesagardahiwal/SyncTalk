import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username } = req.body;

    if (!username || username.trim() === '') {
      res.status(400).json({ message: 'Username is required' });
      return;
    }

    const normalizedUsername = username.trim().toLowerCase();

    let user = await User.findOne({ username: normalizedUsername });

    if (!user) {
      // Create new user if they don't exist
      user = await User.create({
        username: normalizedUsername,
        isOnline: true,
        lastSeen: new Date(),
      });
    } else {
      // Update existing user status
      user.isOnline = true;
      user.lastSeen = new Date();
      await user.save();
    }

    // Generate JWT
    const secret = process.env.JWT_SECRET || 'secret';
    const token = jwt.sign({ id: user._id, username: user.username }, secret, {
      expiresIn: '7d',
    });

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        isOnline: user.isOnline,
        lastSeen: user.lastSeen,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};
