import express from 'express';
import { forgotPassword, resetPassword, registerUser, loginUser, logoutUser } from '../controllers/authController.js';

const router = express.Router();

router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:resetToken', resetPassword);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
export default router;