import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isDashboardRoute = createRouteMatcher(["/dashboard(.*)"]);
const isProtectedApiRoute = createRouteMatcher(["/api/api(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (isDashboardRoute(request)) {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  }

  if (isProtectedApiRoute(request)) {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized.", status: "error" },
        { status: 401 },
      );
    }
  }
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/:path*",
    "/sign-in/:path*",
    "/sign-up/:path*",
  ],
};
