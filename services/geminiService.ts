import { GoogleGenAI, Modality } from "@google/genai";

// Fix: Initialize GoogleGenAI directly with process.env.API_KEY and remove redundant checks, per coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateItemDescription = async (itemName: string): Promise<string> => {
  try {
    const prompt = `Generate a friendly and appealing description for an item on a community sharing app. The item is a "${itemName}". Keep it under 40 words. Focus on its potential use, condition, and the spirit of sharing.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating description with Gemini:", error);
    return "Could not generate an AI description at this time.";
  }
};

export const generateItemImage = async (itemName: string): Promise<string> => {
  try {
    const prompt = `A clean, high-quality product photo of a "${itemName}" on a neutral, light-colored background. The item should be the main focus. Realistic, well-lit.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });
    
    const candidate = response.candidates?.[0];
    if (candidate && candidate.content && candidate.content.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData && part.inlineData.data) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType || 'image/png';
          return `data:${mimeType};base64,${base64ImageBytes}`;
        }
      }
    }

    console.warn("Gemini image generation returned no image data or an unexpected response structure.");
    return `https://images.unsplash.com/photo-1585250003359-2b5683a931a2?w=400&q=80`;

  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    return `https://images.unsplash.com/photo-1585250003359-2b5683a931a2?w=400&q=80`;
  }
};