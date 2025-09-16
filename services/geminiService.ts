import { GoogleGenAI, Type } from "@google/genai";
import type { VerificationResult, Activity, ChatMessage, AIAnalysis } from '../types';
import { calculateActivityStats } from "../utils/activityHelper";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove 'data:mime/type;base64,' part
      resolve(result.split(',')[1]);
    };
    reader.onerror = error => reject(error);
  });
};

export async function verifyActivityWithImage(
  activityType: string,
  imageFile: File
): Promise<VerificationResult> {
  if (!process.env.API_KEY) {
    console.warn("API_KEY not set for image verification. Returning mock data.");
    await new Promise(resolve => setTimeout(resolve, 1500)); 
    return {
        activity: activityType,
        verified: true,
        confidence: 0.95,
        reason: "Mock success: This is a simulated verification as the API key is not configured."
    };
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const base64Data = await fileToBase64(imageFile);

    const imagePart = { inlineData: { mimeType: imageFile.type, data: base64Data } };
    const textPart = { text: `You are an AI assistant for the EcoTrek app. Your task is to verify if the provided image shows the user performing the eco-friendly activity: '${activityType}'. Analyze the image and determine if it's a genuine representation of the activity. Be critical but fair. Respond with a JSON object that strictly follows the provided schema. The 'reason' should be a brief, one-sentence explanation for your decision.` };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            activity: { type: Type.STRING },
            verified: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING },
          },
          required: ["activity", "verified", "confidence", "reason"],
        },
      },
    });

    return JSON.parse(response.text.trim()) as VerificationResult;

  } catch (error) {
    console.error("Error verifying activity with Gemini:", error);
    throw new Error("Failed to verify activity. The AI service may be unavailable.");
  }
}

export async function getAIAnalysisAndReply(activities: Activity[], chatHistory: ChatMessage[]): Promise<{ analysis: AIAnalysis, reply: string }> {
    if (!process.env.API_KEY) {
        console.warn("API_KEY not set for AI analysis. Returning mock data.");
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockAnalysis: AIAnalysis = {
            weeklyTrend: "Your activity is consistent this week.",
            mostFrequentActivity: "Recycling",
            streak: 4,
            co2SavedKg: 12.5,
            personalizedSuggestion: "You're great at recycling! Have you considered starting a compost bin for food scraps?"
        };
        const mockReply = chatHistory.length > 0 
            ? "This is a mock response, but I see you're asking about your progress. Keep up the great work!"
            : mockAnalysis.personalizedSuggestion;
        return { analysis: mockAnalysis, reply: mockReply };
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const stats = calculateActivityStats(activities);
        const activityLogString = activities.slice(0, 5).map(a => `- ${a.type} on ${a.timestamp.toLocaleDateString()}`).join('\n');
        const chatHistoryString = chatHistory.map(m => `${m.sender}: ${m.text}`).join('\n');

        const prompt = `
            You are 'Leafy', a friendly, encouraging, and slightly playful AI assistant for the EcoTrek app. Your goal is to help users on their journey to a greener lifestyle.
            The user's name is Alex.

            USER'S CURRENT STATS:
            - Most Frequent Activity: ${stats.mostFrequentActivity}
            - Current Daily Streak: ${stats.streak} days
            - Total CO2 Saved (Estimated): ${stats.co2SavedKg} kg

            RECENT ACTIVITY LOG (most recent first):
            ${activityLogString || 'No recent activities.'}

            CONVERSATION HISTORY:
            ${chatHistoryString || 'No conversation yet.'}

            INSTRUCTIONS:
            Based on all the information above, perform two tasks:
            1. Write a short, friendly, and encouraging conversational reply to Alex. If the chat history is empty, provide a proactive tip or an interesting fact based on their activity data.
            2. Provide a detailed analysis of their activity in the 'analysis' field of the JSON output.
            Your entire response MUST be a single, valid JSON object that strictly follows the provided schema.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        reply: { type: Type.STRING },
                        analysis: {
                            type: Type.OBJECT,
                            properties: {
                                weeklyTrend: { type: Type.STRING },
                                mostFrequentActivity: { type: Type.STRING },
                                streak: { type: Type.INTEGER },
                                co2SavedKg: { type: Type.NUMBER },
                                personalizedSuggestion: { type: Type.STRING }
                            },
                             required: ["weeklyTrend", "mostFrequentActivity", "streak", "co2SavedKg", "personalizedSuggestion"]
                        }
                    },
                    required: ["reply", "analysis"]
                }
            }
        });

        const result = JSON.parse(response.text.trim());
        return result as { analysis: AIAnalysis, reply: string };

    } catch (error) {
        console.error("Error getting AI analysis from Gemini:", error);
        throw new Error("Failed to get AI analysis. The service may be unavailable.");
    }
}
