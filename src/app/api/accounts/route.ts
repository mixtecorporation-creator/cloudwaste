import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { encrypt } from "@/lib/encryption";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const accounts = await prisma.cloudAccount.findMany({
      where: { companyId: session.user.companyId },
      include: { _count: { select: { wasteItems: true } } },
    });
    return NextResponse.json(accounts);
  } catch (error) {
    console.error("GET /api/accounts error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, provider, accountId, credentials } = await req.json();

    if (!name || !provider || !accountId || !credentials) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const encrypted = encrypt(JSON.stringify(credentials));

    const account = await prisma.cloudAccount.create({
      data: {
        name,
        provider,
        accountId,
        credentials: encrypted,
        companyId: session.user.companyId,
      },
    });

    return NextResponse.json(account);
  } catch (error) {
    console.error("POST /api/accounts error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
