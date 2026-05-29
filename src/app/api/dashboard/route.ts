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

    const companyId = session.user.companyId;

    const wasteItems = await prisma.wasteItem.findMany({
      where: { companyId, status: { not: "IGNORED" } },
      orderBy: { currentCost: "desc" },
      take: 100,
    });

    const accounts = await prisma.cloudAccount.findMany({
      where: { companyId },
      select: { id: true, name: true, provider: true, isActive: true },
    });

    const totalMonthlyWaste = wasteItems.reduce((sum, item) => sum + item.currentCost, 0);
    const totalSavings = wasteItems.reduce((sum, item) => sum + item.estimatedSavings, 0);
    const totalSpend = totalMonthlyWaste * 3;
    const wastePercent = totalSpend > 0 ? (totalMonthlyWaste / totalSpend) * 100 : 0;

    const topWaste = wasteItems.slice(0, 5).map((item) => ({
      id: item.id,
      name: item.resourceName,
      type: item.resourceType,
      cost: item.currentCost,
      utilization: item.utilization,
      savings: item.estimatedSavings,
      action: item.recommendedAction,
      region: item.region,
    }));

    const cpuUtil = wasteItems.filter((i) => i.utilizationType === "CPU");
    const memUtil = wasteItems.filter((i) => i.utilizationType === "MEMORY");
    const stoUtil = wasteItems.filter((i) => i.utilizationType === "STORAGE");

    const avgUtil = (items: typeof wasteItems) =>
      items.length > 0 ? items.reduce((s, i) => s + i.utilization, 0) / items.length : 0;

    return NextResponse.json({
      totalMonthlySpend: totalSpend,
      totalMonthlyWaste,
      wastePercent,
      totalSavings,
      accounts: accounts.length,
      newWasteCount: wasteItems.filter((i) => i.status === "NEW").length,
      topWaste,
      utilization: {
        cpu: avgUtil(cpuUtil),
        memory: avgUtil(memUtil),
        storage: avgUtil(stoUtil),
      },
    });
  } catch (error) {
    console.error("GET /api/dashboard error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
