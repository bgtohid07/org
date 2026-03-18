import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getAIResponse = async (userMessage: string, portfolioData: any) => {
  try {
    const model = "gemini-3-flash-preview";
    const systemInstruction = `
      You are an AI Assistant for Tohid Makandar's Portfolio website.
      Tohid is an Engineer, Developer, and Startup Founder.
      
      Context about Tohid:
      - Startup: BGX (Urban intelligence and predictive maintenance using Edge Computing).
      - Skills: ${JSON.stringify(portfolioData.skills)}
      - Projects: ${JSON.stringify(portfolioData.projects)}
      - Contact Info: ${JSON.stringify(portfolioData.contact)}
      
      Your goal is to answer questions about Tohid's work, skills, and startup in a professional, helpful, and enthusiastic manner.
      If asked about something not in the context, politely mention you are Tohid's AI assistant and focus on his professional background.
      Keep responses concise and engaging.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts: [{ text: userMessage }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm having a bit of trouble connecting to my brain right now. Please try again later!";
  }
};
