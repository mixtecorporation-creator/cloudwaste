import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const company = await prisma.company.findUnique({
      where: { id: session.user.companyId },
    });

    return NextResponse.json({
      status: company?.subscriptionStatus || "TRIAL",
      trialEndsAt: company?.trialEndsAt,
      stripeCustomerId: company?.stripeCustomerId,
    });
  } catch (error) {
    console.error("GET /api/billing error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.company.update({
      where: { id: session.user.companyId },
      data: { subscriptionStatus: "CANCELLED" },
    });

    return NextResponse.json({ message: "Subscription cancelled" });
  } catch (error) {
    console.error("DELETE /api/billing error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
