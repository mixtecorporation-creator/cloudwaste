import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const provider = searchParams.get("provider");
    const status = searchParams.get("status");
    const resourceType = searchParams.get("resourceType");

    const where: Record<string, unknown> = { companyId: session.user.companyId };
    if (provider && provider !== "all") where.provider = provider;
    if (status && status !== "all") where.status = status;
    if (resourceType && resourceType !== "all") where.resourceType = resourceType;

    const wasteItems = await prisma.wasteItem.findMany({
      where,
      orderBy: { currentCost: "desc" },
      include: { cloudAccount: { select: { name: true, provider: true } } },
    });

    return NextResponse.json(wasteItems);
  } catch (error) {
    console.error("GET /api/waste error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
