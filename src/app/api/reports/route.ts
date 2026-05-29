import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { WasteItem } from "@prisma/client";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const reports = await prisma.report.findMany({
      where: { companyId: session.user.companyId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(reports);
  } catch (error) {
    console.error("GET /api/reports error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const wasteItems = await prisma.wasteItem.findMany({
      where: { companyId: session.user.companyId },
    });

    const totalWaste = wasteItems.reduce((sum: number, item: WasteItem) => sum + item.currentCost, 0);
    const totalSavings = wasteItems.reduce((sum: number, item: WasteItem) => sum + item.estimatedSavings, 0);

    const report = await prisma.report.create({
      data: {
        title: `Monthly Report - ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
        periodStart: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        periodEnd: new Date(),
        totalSpend: totalWaste * 3,
        totalWaste,
        wastePercent: 33.3,
        savings: totalSavings,
        companyId: session.user.companyId,
      },
    });

    return NextResponse.json(report);
  } catch (error) {
    console.error("POST /api/reports error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
