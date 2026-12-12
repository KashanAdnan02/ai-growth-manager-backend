import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import Content from '../models/ContentModel.js'; // Model import karein

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateAndSaveContent = async (req, res) => {
  try {
    const { topic, contentType = 'blog post', tone = 'engaging', language = 'Roman Urdu' } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: 'Topic dena zaroori hai!'
      });
    }

    const prompt = `
      You are an expert AI content creator. 
      Create a ${contentType} about the topic: "${topic}".
      Tone: ${tone}.
      Language: ${language}.
      Make it well-structured, creative, and ready to publish.
    `;

    // 1. AI se content generate karein
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const aiText = response.text;

    // 2. Database mein save karein
    const savedContent = await Content.create({
      topic,
      contentType,
      tone,
      language,
      generatedContent: aiText
    });

    return res.status(201).json({
      success: true,
      message: 'Content generate aur database mein save ho gaya hai!',
      data: savedContent
    });

  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Content generate ya save karne mein masla aya.',
      error: error.message
    });
  }
};

// Saara saved content dekhne ke liye controller
export const getAllContents = async (req, res) => {
  try {
    const contents = await Content.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: contents.length,
      data: contents
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Data fetch karne mein masla aya.',
      error: error.message
    });
  }
};