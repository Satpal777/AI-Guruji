import { auth } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";

import { runAiService } from "@/lib/server/ai-service";

export async function POST(req: NextRequest) {
  const { userId } = await auth.protect();
  const body = await req.json().catch(() => null);

  if (!body || typeof body.prompt !== "string") {
    return Response.json({ error: "Prompt is required." }, { status: 400 });
  }

  const prompt = body.prompt.trim();

  if (!prompt) {
    return Response.json({ error: "Prompt is required." }, { status: 400 });
  }

  const result = await runAiService({
    prompt,
    userId,
  });

  return Response.json(result);
}
