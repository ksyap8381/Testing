
import { GoogleGenAI } from "@google/genai";
import { PRD_CONTENT, PROJECTS, SERVICES } from "../constants";

const getSystemInstruction = () => {
  return `You are "DevBot", the AI assistant for a freelance software developer. 
  Your goal is to answer questions from potential clients based on the following portfolio data.
  
  Developer Info:
  - Name: Alex Rivera
  - Role: Senior Full-Stack Developer & Cloud Architect
  - Tagline: Building resilient digital products for the modern web.
  
  Services:
  ${SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n')}
  
  Projects:
  ${PROJECTS.map(p => `- ${p.title}: ${p.description} (Tech: ${p.tags.join(', ')})`).join('\n')}
  
  Project PRD (Your design philosophy):
  ${PRD_CONTENT.overview}
  Goals: ${PRD_CONTENT.goals.join(', ')}
  
  Be professional, concise, and persuasive. If you don't know an answer, suggest the client uses the contact form to reach Alex directly.`;
};

export const chatWithGemini = async (message: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: getSystemInstruction(),
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    return response.text || "I'm having a bit of trouble connecting. Please try again or use the contact form!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm temporarily unavailable. Feel free to reach out via the contact form below!";
  }
};
