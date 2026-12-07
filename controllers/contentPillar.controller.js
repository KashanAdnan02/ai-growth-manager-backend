
import ContentPillar from "../models/ContentPillar.js"
import generateContentWithAI from "../services/aiContent.service.js"

export const generateContentPillars = async (req, res) => {
    try {
        const { userInfo } = req.body

        if (
            !userInfo ||
            typeof userInfo !== "object" ||
            Array.isArray(userInfo) ||
            Object.keys(userInfo).length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid user information is required"
            })
        }

        const generatedContent =
            await generateContentWithAI(userInfo)
        const savedContent = await ContentPillar.create({
            userId: req.user._id,
            userInfo,
            ...generatedContent
        })

        return res.status(201).json({
            success: true,
            message: "Content pillars generated successfully",
            data: savedContent
        })

    } catch (error) {
        console.error("Content Pillar Error:", error.message)

        return res.status(500).json({
            success: false,
            message: "Failed to generate content pillars",
            error: error.message
        })
    }
}

export const getContentPillars = async (req, res) => {
    try {
        const content = await ContentPillar.findOne({
            _id: req.params.id,
            userId: req.user._id
        })

        if (!content) {
            return res.status(404).json({
                success: false,
                message: "Content strategy not found"
            })
        }

        return res.status(200).json({
            success: true,
            data: content
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
