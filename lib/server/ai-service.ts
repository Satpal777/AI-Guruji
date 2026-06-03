import "server-only";
import OpenAI from "openai";
import { z } from "zod";
import { env } from "./env";
import { AI_GURUJI_INSTRUCTIONS } from "./instructions";

const aiPromptSchema = z.string().trim().min(1, "Prompt is required.");
const aiPreviousResponseIdSchema = z.string().trim().min(1).optional();
const aiInstructionsSchema = z
  .string()
  .trim()
  .min(1, "AI instructions are required.");
const aiMessageSchema = z.string();
const aiResponseIdSchema = z.string().trim().min(1);
const aiInstructions = aiInstructionsSchema.parse(AI_GURUJI_INSTRUCTIONS);

type AssistantInput = {
  previousResponseId?: string;
  prompt: unknown;
};

type AssistantOutput = {
  message: string;
  responseId: string;
};

class OpenAIService {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
    });
  }

  async assistant({
    previousResponseId,
    prompt,
  }: AssistantInput): Promise<AssistantOutput> {
    const input = aiPromptSchema.parse(prompt);
    const previousResponse = aiPreviousResponseIdSchema.parse(previousResponseId);

    const response = await this.client.responses.create({
      model: "gpt-4o-mini",
      instructions: aiInstructions,
      input,
      previous_response_id: previousResponse,
    });

    return {
      message: aiMessageSchema.parse(response.output_text),
      responseId: aiResponseIdSchema.parse(response.id),
    };
  }
}

export const openAIService = new OpenAIService();
