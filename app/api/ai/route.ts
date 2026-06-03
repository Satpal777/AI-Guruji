import { openAIService } from "@/lib/server/ai-service";
import { aiRequestSchema, aiResponseSchema } from "@/lib/ai-contract";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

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

  const message = await openAIService.assistant(parsedBody.data.question);
  const responseBody = aiResponseSchema.parse({
    message,
    status: "success",
  });

  return NextResponse.json(responseBody);
}
