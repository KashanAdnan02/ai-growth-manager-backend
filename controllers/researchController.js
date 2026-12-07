
import ContentPillar from "../models/ContentPillar.js";
import ContentResearch from "../models/ContentResearch.js";
import generateResearchWithAI from "../services/researchService.js";

export const generateResearch = async (req, res) => {
  try {
    const contentPillar = await ContentPillar.findOne({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    if (!contentPillar) {
      return res.status(404).json({
        success: false,
        message: "Please generate your content pillars first",
      });
    }

    const userInfo = contentPillar.userInfo;

    const contentPillars = {
      categories: contentPillar.contentCategories,
      topics: contentPillar.topics,
      themes: contentPillar.themes,
      strategy: contentPillar.contentStrategy,
    };

    const generatedResearch = await generateResearchWithAI({
      userInfo,
      contentPillars,
    });

    const savedResearch = await ContentResearch.create({
      userId: req.user._id,
      profileSnapshot: userInfo,
      contentPillars: {
        categories: contentPillar.contentCategories,
        topics: contentPillar.topics,
        themes: contentPillar.themes,
      },
      industryTopics: generatedResearch.industryTopics,
      audienceQuestions: generatedResearch.audienceQuestions,
      contentOpportunities: generatedResearch.contentOpportunities,
      ideas: generatedResearch.ideas,
      weeklyPlan: generatedResearch.weeklyPlan,
      sources: generatedResearch.sources,
      researchStatus: "completed",
      generatedAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "AI content research generated successfully",
      data: savedResearch,
    });
  } catch (error) {
    console.error("Content Research Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate content research",
      error: error.message,
    });
  }
};

export const getResearchHistory = async (req, res) => {
  try {
    const research = await ContentResearch.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: research.length,
      data: research,
    });
  } catch (error) {
    console.error("Research History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch research history",
      error: error.message,
    });
  }
};

export const getResearchById = async (req, res) => {
  try {
    const research = await ContentResearch.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!research) {
      return res.status(404).json({
        success: false,
        message: "Research not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: research,
    });
  } catch (error) {
    console.error("Get Research Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch research",
      error: error.message,
    });
  }
};
