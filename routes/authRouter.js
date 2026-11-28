import express from 'express';
import {
  registerUser,
  loginUser,
  logoutUser,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();



router.get('/me', protect, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

export default router;