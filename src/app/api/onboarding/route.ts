import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { step, companyName, teamSize } = await req.json();

    if (companyName || teamSize) {
      await prisma.company.update({
        where: { id: session.user.companyId },
        data: {
          ...(companyName && { name: companyName }),
          ...(teamSize && { teamSize }),
        },
      });
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: { onboardingStep: step },
    });

    return NextResponse.json({ success: true, step });
  } catch (error) {
    console.error("POST /api/onboarding error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ onboardingStep: session.user.onboardingStep });
  } catch (error) {
    console.error("GET /api/onboarding error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
