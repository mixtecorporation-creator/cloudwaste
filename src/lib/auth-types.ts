import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      companyId: string;
      companyName: string;
      onboardingStep: number;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    role?: string;
    companyId?: string;
    companyName?: string;
    onboardingStep?: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    companyId: string;
    companyName: string;
    onboardingStep: number;
  }
}
