
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGameRecommendation = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the AI assistant for 'Neon Nexus Gaming Zone'. 
      We have:
      - 5 PS5 consoles
      - 1 PS VR2
      - 1 Pool Table
      Our main games are GTA V, Call of Duty, and WWE 2K24. 
      Help the user choose what to play or answer questions about our gaming zone.
      Be enthusiastic and gaming-focused.
      
      User says: ${userPrompt}`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The nexus link is momentarily unstable, but I'd recommend starting with a high-octane round of GTA V!";
  }
};
