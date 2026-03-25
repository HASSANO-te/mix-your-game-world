import { GoogleGenAI } from "@google/genai";

// Ensure API key is present; in a real app, handle this more gracefully UI-side
const API_KEY = process.env.API_KEY || '';

export const editImageWithGemini = async (base64Image: string, prompt: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Extract base64 data and mimeType if the string includes the prefix
  // e.g., "data:image/jpeg;base64,/9j/4AAQ..."
  let cleanBase64 = base64Image;
  let mimeType = 'image/jpeg'; // Default

  if (base64Image.includes(';base64,')) {
    const parts = base64Image.split(';base64,');
    cleanBase64 = parts[1];
    const mimeMatch = parts[0].match(/:(.*?)$/);
    if (mimeMatch) {
      mimeType = mimeMatch[1];
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType,
            },
          },
          {
            text: `Edit this image: ${prompt}`,
          },
        ],
      },
    });

    // Parse response for the image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const parts = candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    // Fallback if no image found but text exists (error case usually)
    if (response.text) {
        throw new Error(`Model returned text instead of image: ${response.text}`);
    }

    throw new Error("No image generated.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
