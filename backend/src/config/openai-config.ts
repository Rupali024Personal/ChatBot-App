import { GoogleGenAI } from "@google/genai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Configuration } from "openai";

export const configureOpenAI = () => {
  if (!process.env.OPEN_AI_SECRET) {
    throw new Error("OPEN_AI_SECRET missing");
  }
  const config = new Configuration({
    apiKey: process.env.OPEN_AI_SECRET ?? "",
  });
  return config;
};

export const configureGemini = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY missing");
  }

  const genAI = new GoogleGenAI({});

  return genAI;
};
