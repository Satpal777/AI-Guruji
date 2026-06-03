import { openAIService } from "@/lib/server/ai-service";
import {
  getPreviousResponseId,
  saveThreadResponse,
} from "@/lib/server/ai-thread-store";
import { aiRequestSchema, aiResponseSchema } from "@/lib/ai-contract";
import { auth } from "@clerk/nextjs/server";
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId } = await auth.protect();

  const body = await req.json().catch(() => null);
  const parsedBody = aiRequestSchema.safeParse(body);

  if (!parsedBody.success) {
    return NextResponse.json(
      {
        message: parsedBody.error.issues[0]?.message ?? "Invalid request.",
        status: "error",
      },
      { status: 400 },
    );
  }

  const threadId = parsedBody.data.threadId ?? randomUUID();
  const previousResponseId = getPreviousResponseId(userId, threadId);
  const { message, responseId } = await openAIService.assistant({
    previousResponseId,
    prompt: parsedBody.data.question,
  });

  saveThreadResponse({
    previousResponseId: responseId,
    threadId,
    userId,
  });

  const responseBody = aiResponseSchema.parse({
    message,
    status: "success",
    threadId,
  });

  return NextResponse.json(responseBody);
}
