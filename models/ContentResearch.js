
import mongoose from "mongoose";

const contentResearchSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    profileSnapshot: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    contentPillars: {
      categories: {
        type: [String],
        default: [],
      },
      topics: {
        type: [String],
        default: [],
      },
      themes: {
        type: [String],
        default: [],
      },
    },

    industryTopics: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    audienceQuestions: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    contentOpportunities: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    ideas: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    weeklyPlan: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    sources: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    researchStatus: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },

    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const ContentResearch = mongoose.model(
  "ContentResearch",
  contentResearchSchema
);

export default ContentResearch;
