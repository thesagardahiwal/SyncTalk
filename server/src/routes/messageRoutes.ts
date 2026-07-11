import { Router } from 'express';
import { getMessages, createMessage } from '../controllers/messageController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

// Protect all message routes
router.use(protect);

router.route('/')
  .get(getMessages)
  .post(createMessage);

export default router;
