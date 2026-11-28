
import express from "express"

import {
    generateContentPillars,
    getContentPillars
} from "../controllers/contentPillar.controller.js"

const router = express.Router()

router.post("/generate", generateContentPillars)

router.get("/:id", getContentPillars)

export default router
