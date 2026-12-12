
import mongoose from "mongoose"

const contentPillarSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        userInfo: {
            type: mongoose.Schema.Types.Mixed,
            required: true
        },

        contentCategories: {
            type: [String],
            default: []
        },

        topics: {
            type: [String],
            default: []
        },

        themes: {
            type: [String],
            default: []
        },

        contentStrategy: {
            type: mongoose.Schema.Types.Mixed,
            required: true
        }
    },
    { timestamps: true }
)

const ContentPillar = mongoose.model(
    "ContentPillar",
    contentPillarSchema
)

export default ContentPillar
