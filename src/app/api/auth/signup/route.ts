import { NextRequest } from "next/server";
import { hash } from "bcrypt";
import { prisma } from "@/lib/prisma";
import { ok, badRequest, handleError } from "@/lib/api-utils";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, companyName } = await req.json();

    if (!email || !password || !companyName) {
      return badRequest("Missing required fields");
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return badRequest("Email already registered");
    }

    const hashedPassword = await hash(password, 10);

    const company = await prisma.company.create({
      data: {
        name: companyName,
        subscriptionStatus: "TRIAL",
        trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
    });

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        companyId: company.id,
        role: "ADMIN",
      },
    });

    return ok({ user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    return handleError(error);
  }
}
