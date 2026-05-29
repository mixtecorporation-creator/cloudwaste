import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Redirect authenticated users away from auth pages
    if (token && (path.startsWith("/login") || path.startsWith("/signup"))) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // Redirect to onboarding if not completed (skip if already on onboarding)
    if (token && token.onboardingStep === 0 && !path.startsWith("/onboarding") && !path.startsWith("/api/")) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;

        // Public routes
        if (
          path === "/" ||
          path === "/pricing" ||
          path.startsWith("/login") ||
          path.startsWith("/signup") ||
          path.startsWith("/onboarding") ||
          path.startsWith("/api/auth") ||
          path.startsWith("/api/onboarding") ||
          path.startsWith("/api/billing/webhook") ||
          path.startsWith("/_next")
        ) {
          return true;
        }

        // Protected routes
        if (
          path.startsWith("/dashboard") ||
          path.startsWith("/accounts") ||
          path.startsWith("/waste") ||
          path.startsWith("/reports") ||
          path.startsWith("/alerts") ||
          path.startsWith("/team") ||
          path.startsWith("/billing") ||
          path.startsWith("/settings") ||
          path.startsWith("/api/")
        ) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
