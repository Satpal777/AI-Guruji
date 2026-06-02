import "server-only";

export type AiServiceInput = {
  prompt: string;
  userId: string;
};

export type AiServiceResult = {
  message: string;
};

export async function runAiService(input: AiServiceInput): Promise<AiServiceResult> {
  const prompt = input.prompt.trim();

  if (!prompt) {
    throw new Error("Prompt is required.");
  }

  // Add provider calls, database access, and private AI logic here.
  return {
    message: `AI service base is ready for user ${input.userId}.`,
  };
}
