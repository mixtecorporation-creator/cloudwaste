import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateFixCommand } from "@/lib/detection-engine";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const item = await prisma.wasteItem.findFirst({
      where: { id: params.id, companyId: session.user.companyId },
    });

    if (!item) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const command = generateFixCommand({
      resourceType: item.resourceType,
      resourceId: item.resourceId,
      recommendedAction: item.recommendedAction,
    });

    await prisma.wasteItem.update({
      where: { id: params.id },
      data: { status: "FIXED", fixedAt: new Date() },
    });

    return NextResponse.json({ command, message: "Fix command generated" });
  } catch (error) {
    console.error("POST /api/waste/[id]/fix error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
