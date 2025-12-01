import { GoogleGenAI } from "@google/genai";

// NOTE: This is a placeholder for where you would integrate the Gemini API
// to generate flashcards or summarize notes.

export const generateSummary = async (text: string): Promise<string> => {
  // Check if API key is available
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing. Returning mock response.");
    return `[AI Summary Mock]: This is a simulated summary of "${text.substring(0, 20)}...". To enable real AI, configure process.env.API_KEY.`;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Summarize the following study notes in a concise bulleted list:\n\n${text}`,
    });
    
    return response.text || "No summary generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating summary.";
  }
};

export const generateFlashcards = async (topic: string): Promise<{front: string, back: string}[]> => {
    // Check if API key is available
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing. Returning mock response.");
     return [
      { front: "What is the capital of France? (Mock)", back: "Paris" },
      { front: "What is H2O? (Mock)", back: "Water" }
    ];
  }

  try {
     // Implementation for real API call would go here
     // You would likely use responseSchema to enforce JSON output for the cards array
     return [];
  } catch (e) {
      console.error(e);
      return [];
  }
}