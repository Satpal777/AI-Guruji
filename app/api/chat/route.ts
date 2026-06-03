import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {

    const body = await req.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json(
        { message: "Message is required.", status: "error" },
        { status: 400 },
      );
    }

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let reply = `Here is a simulated response to: "${message}"\n\n`;

    if (message.toLowerCase().includes("hello") || message.toLowerCase().includes("hi")) {
      reply = "Namaste! I am AI Guruji. How can I guide you on your journey today?";
    } else if (message.toLowerCase().includes("plan")) {
      reply = "Planning is the first step to success. Let's start by defining your core objective and breaking it down into actionable milestones.";
    } else {
      reply += "This is a protected API route functioning correctly. To use a real AI model, you can integrate the OpenAI SDK here.";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[CHAT_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

