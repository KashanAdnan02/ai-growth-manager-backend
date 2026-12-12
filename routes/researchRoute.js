
import express from "express";

import {
  generateResearch,
  getResearchHistory,
  getResearchById,
} from "../controllers/researchController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected Content Research APIs
router.post("/discover", protect, generateResearch);
router.get("/ideas", protect, getResearchHistory);
router.get("/ideas/:id", protect, getResearchById);

export default router;
