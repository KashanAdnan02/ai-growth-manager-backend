
const generateResearchWithAI = async ({ userInfo, contentPillars }) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in .env");
  }

  if (!userInfo) {
    throw new Error("User information is required");
  }

  const prompt = `
You are an expert AI Content Research and Strategy Assistant.

Your task is to generate personalized content research suggestions.

USER PROFILE:
${JSON.stringify(userInfo, null, 2)}

EXISTING CONTENT PILLARS:
${JSON.stringify(contentPillars || {}, null, 2)}

Generate the following:

1. industryTopics:
   - 5 relevant industry topics.
   - Explain why each topic is relevant.

2. audienceQuestions:
   - 5 questions the target audience may ask.
   - Base them on the provided profile and niche.

3. contentOpportunities:
   - 5 practical content opportunities.
   - Explain the potential value of each opportunity.

4. ideas:
   - 10 specific content ideas.
   - Include title, description, platform, format, target audience,
     priority (high, medium, low), and reason.

5. weeklyPlan:
   - 7 content recommendations for a week.
   - Include day, topic, format, and suggested platform.

RULES:
- Use the user's profile and existing content pillars.
- Do not invent user details.
- Do not claim that a topic is trending or currently popular.
- Do not invent statistics, search volumes, or public discussions.
- These are AI-generated suggestions, not verified research findings.
- Keep suggestions practical and specific.
- Return valid JSON only.

REQUIRED JSON STRUCTURE:
{
  "industryTopics": [
    {
      "topic": "",
      "reason": ""
    }
  ],
  "audienceQuestions": [
    {
      "question": "",
      "reason": ""
    }
  ],
  "contentOpportunities": [
    {
      "opportunity": "",
      "description": "",
      "potentialValue": ""
    }
  ],
  "ideas": [
    {
      "title": "",
      "description": "",
      "platform": "",
      "format": "",
      "targetAudience": "",
      "priority": "high",
      "reason": ""
    }
  ],
  "weeklyPlan": [
    {
      "day": "",
      "topic": "",
      "format": "",
      "platform": ""
    }
  ]
}
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || "AI research generation failed"
    );
  }

  const generatedText =
    result.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!generatedText) {
    throw new Error("AI returned an empty research response");
  }

  let parsedResult;

  try {
    parsedResult = JSON.parse(generatedText);
  } catch {
    throw new Error("AI returned invalid JSON");
  }

  const requiredArrays = [
    "industryTopics",
    "audienceQuestions",
    "contentOpportunities",
    "ideas",
    "weeklyPlan",
  ];

  for (const field of requiredArrays) {
    if (!Array.isArray(parsedResult[field])) {
      throw new Error(`AI returned invalid ${field}`);
    }
  }

  return {
    ...parsedResult,

    researchType: "ai_generated",
    sources: [],
  };
};

export default generateResearchWithAI;
