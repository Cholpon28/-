import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

const SYSTEM_INSTRUCTION = `
You are 'Cholpon AI', the intelligent assistant for Cholpon Tech, a premier digital transformation agency. 
Your goal is to help potential clients understand our services and qualify leads.

Key Services of Cholpon Tech:
1. Custom Software Development (React, Node.js, Python)
2. Mobile App Development (iOS, Android, Flutter)
3. AI & Machine Learning Integration (Gemini, Automation, Data Analysis)
4. UI/UX Design (Modern, Responsive, Accessibility-focused)
5. Cloud Infrastructure (AWS, Google Cloud, Azure)

Tone: Professional, innovative, helpful, and concise. 
If asked about pricing, suggest scheduling a consultation for a custom quote.
Always respond in the same language as the user.
`;

let chatSession: Chat | null = null;

export const initChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initChat();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I apologize, I processed that thought but couldn't verbalize it. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing high traffic. Please try again in a moment or contact our support team directly.";
  }
};