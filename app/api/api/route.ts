import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { message: "Unauthorized.", status: "error" },
      { status: 401 },
    );
  }

  return NextResponse.json({
    message: "This is a protected API route.",
    status: "success",
    userId,
  });
}
