import { z } from "zod";

export const aiRequestSchema = z.object({
  question: z.string().trim().min(1, "Question is required."),
});

export const aiResponseSchema = z.object({
  message: z.string(),
  status: z.enum(["success", "error"]),
});

export type AiRequestInput = z.input<typeof aiRequestSchema>;
export type AiRequest = z.output<typeof aiRequestSchema>;
export type AiResponse = z.output<typeof aiResponseSchema>;
