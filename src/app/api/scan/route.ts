import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { runDetection, saveDetectionResults } from "@/lib/detection-engine";

export async function POST() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const accounts = await prisma.cloudAccount.findMany({
      where: { companyId: session.user.companyId, isActive: true },
    });

    if (accounts.length === 0) {
      return NextResponse.json({ error: "No active cloud accounts found" }, { status: 400 });
    }

    const results = [];

    for (const account of accounts) {
      const wasteItems = await runDetection(account.id);
      await saveDetectionResults(session.user.companyId, account.id, wasteItems);
      results.push({ accountId: account.id, itemsFound: wasteItems.length });
    }

    return NextResponse.json({ results, message: "Scan completed" });
  } catch (error) {
    console.error("POST /api/scan error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
