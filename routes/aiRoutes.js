
import express from 'express';
import { generateAndSaveContent, getAllContents } from '../controllers/aiContentController.js';

const router = express.Router();

// Naya content generate aur save karne ke liye
router.post('/generate', generateAndSaveContent);

// Saara saved content hasil karne ke liye
router.get('/all', getAllContents);

export default router;