import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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

    await prisma.wasteItem.update({
      where: { id: params.id },
      data: { status: "IGNORED" },
    });

    return NextResponse.json({ message: "Waste item ignored" });
  } catch (error) {
    console.error("POST /api/waste/[id]/ignore error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
