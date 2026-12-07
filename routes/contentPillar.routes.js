import express from "express"

import {
    generateContentPillars,
    getContentPillars
} from "../controllers/contentPillar.controller.js"

import { protect } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/generate", protect, generateContentPillars)

router.get("/:id", protect, getContentPillars)

export default router