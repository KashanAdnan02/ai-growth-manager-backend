
const generateContentWithAI = async (userInfo) => {
    const apiKey = process.env.GEMINI_API_KEY
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash"

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing in .env")
    }

    const prompt = `
You are an expert AI Content Strategist.

Analyze the following user information and generate a personalized content strategy.

USER INFORMATION:
${JSON.stringify(userInfo, null, 2)}

Generate the following:

1. contentCategories: 4-6 relevant content categories.
2. topics: 10-15 specific content topics.
3. themes: 4-6 content themes.
4. contentStrategy:
   - targetAudience
   - contentGoals
   - recommendedPlatforms
   - contentFormats
   - postingFrequency
   - toneOfVoice
   - strategySummary
   - recommendations

Rules:
- Base everything on the provided user information.
- Do not invent user details.
- Make the strategy practical and relevant.
- Return valid JSON only.

Required JSON structure:
{
  "contentCategories": ["Category 1"],
  "topics": ["Topic 1"],
  "themes": ["Theme 1"],
  "contentStrategy": {
    "targetAudience": "",
    "contentGoals": [],
    "recommendedPlatforms": [],
    "contentFormats": [],
    "postingFrequency": "",
    "toneOfVoice": "",
    "strategySummary": "",
    "recommendations": []
  }
}
`

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ],
                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        }
    )

    const result = await response.json()

    if (!response.ok) {
        throw new Error(
            result.error?.message || "AI generation failed"
        )
    }

    const generatedText =
        result.candidates?.[0]?.content?.parts?.[0]?.text

    if (!generatedText) {
        throw new Error("AI returned an empty response")
    }

    const parsedResult = JSON.parse(generatedText)

    if (
        !Array.isArray(parsedResult.contentCategories) ||
        !Array.isArray(parsedResult.topics) ||
        !Array.isArray(parsedResult.themes) ||
        !parsedResult.contentStrategy
    ) {
        throw new Error("AI returned an invalid content strategy")
    }

    return parsedResult
}

export default generateContentWithAI
