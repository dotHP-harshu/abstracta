import OpenAI from "openai";

// Helper to lazily initialize the Groq client (OpenAI-compatible) safely
let groqClient: OpenAI | null = null;

export function getGroqClient(): OpenAI | null {
  if (!groqClient) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey || apiKey === "MY_GROQ_API_KEY" || apiKey.trim() === "") {
      console.warn("GROQ_API_KEY is missing or contains placeholder. Skipping Groq.");
      return null;
    }
    groqClient = new OpenAI({
      apiKey,
      baseURL: "https://api.groq.com/openai/v1",
    });
  }
  return groqClient;
}

export const GROQ_MODEL = "llama-3.3-70b-versatile";
