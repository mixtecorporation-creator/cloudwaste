import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "CloudWaste - Cloud Cost Waste Tracker",
  description: "Stop burning 30% of your cloud budget. CloudWaste automatically finds idle AWS, Azure, and GCP resources in real-time.",
  keywords: ["cloud cost", "AWS waste", "cloud optimization", "cost savings", "DevOps"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
