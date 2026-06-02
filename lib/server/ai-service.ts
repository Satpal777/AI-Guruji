import "server-only";
import OpenAI from "openai";
import { z } from "zod";
import { env } from "./env";

const aiPromptSchema = z.string().trim().min(1, "Prompt is required.");
const aiMessageSchema = z.string();

class OpenAIService {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
    });
  }

  async assistant(prompt: unknown): Promise<string> {
    const input = aiPromptSchema.parse(prompt);

    const response = await this.client.responses.create({
      model: "gpt-4o-mini",
      input,
    });

    return aiMessageSchema.parse(response.output_text);
  }
}

export const openAIService = new OpenAIService();
