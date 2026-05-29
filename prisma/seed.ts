import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create a demo company
  const company = await prisma.company.upsert({
    where: { stripeCustomerId: "demo-company" },
    update: {},
    create: {
      id: "demo-company-id",
      name: "Demo Company",
      stripeCustomerId: "demo-company",
      subscriptionStatus: "ACTIVE",
    },
  });

  // Create a demo user
  const user = await prisma.user.upsert({
    where: { email: "demo@cloudwaste.app" },
    update: {},
    create: {
      email: "demo@cloudwaste.app",
      name: "Demo User",
      companyId: company.id,
      role: "ADMIN",
      onboardingStep: 4,
    },
  });

  // Create demo cloud accounts
  const awsAccount = await prisma.cloudAccount.upsert({
    where: { id: "demo-aws-account" },
    update: {},
    create: {
      id: "demo-aws-account",
      name: "Production AWS",
      provider: "AWS",
      accountId: "1234-5678-9012",
      credentials: "encrypted-demo-credentials",
      companyId: company.id,
      isActive: true,
      lastScannedAt: new Date(),
    },
  });

  const azureAccount = await prisma.cloudAccount.upsert({
    where: { id: "demo-azure-account" },
    update: {},
    create: {
      id: "demo-azure-account",
      name: "Azure Dev",
      provider: "AZURE",
      accountId: "sub-abc-123",
      credentials: "encrypted-demo-credentials",
      companyId: company.id,
      isActive: true,
      lastScannedAt: new Date(Date.now() - 86400000 * 2),
    },
  });

  // Clear existing demo waste items
  await prisma.wasteItem.deleteMany({ where: { companyId: company.id } });

  // Create demo waste items
  const wasteItems = [
    { resourceId: "i-0abc123def456", resourceName: "web-server-prod-01", resourceType: "EC2", region: "us-east-1", provider: "AWS", currentCost: 345.82, utilization: 4.2, utilizationType: "CPU", recommendedAction: "RIGHT_SIZE", estimatedSavings: 245.50 },
    { resourceId: "vol-0xyz789abc", resourceName: "snap-data-volume", resourceType: "EBS", region: "us-west-2", provider: "AWS", currentCost: 120.00, utilization: 0, utilizationType: "STORAGE", recommendedAction: "TERMINATE", estimatedSavings: 120.00 },
    { resourceId: "db-0rds1234", resourceName: "mysql-db-instance", resourceType: "RDS", region: "us-east-1", provider: "AWS", currentCost: 250.00, utilization: 3.0, utilizationType: "CONNECTIONS", recommendedAction: "DOWNSCALE", estimatedSavings: 150.00, status: "REVIEWED" },
    { resourceId: "app-lb-001", resourceName: "app-load-balancer", resourceType: "ELB", region: "eu-west-1", provider: "AWS", currentCost: 89.50, utilization: 2.1, utilizationType: "CONNECTIONS", recommendedAction: "TERMINATE", estimatedSavings: 89.50 },
    { resourceId: "eipalloc-001", resourceName: "unused-eip-prod", resourceType: "EIP", region: "us-east-1", provider: "AWS", currentCost: 3.60, utilization: 0, utilizationType: "CPU", recommendedAction: "TERMINATE", estimatedSavings: 3.60, status: "IGNORED" },
    { resourceId: "snap-2024-001", resourceName: "snapshot-2024-backup", resourceType: "SNAPSHOT", region: "us-east-1", provider: "AWS", currentCost: 45.00, utilization: 0, utilizationType: "STORAGE", recommendedAction: "TERMINATE", estimatedSavings: 45.00 },
    { resourceId: "old-data-bucket", resourceName: "old-data-bucket", resourceType: "S3", region: "us-east-1", provider: "AWS", currentCost: 67.30, utilization: 0, utilizationType: "STORAGE", recommendedAction: "TERMINATE", estimatedSavings: 67.30 },
    { resourceId: "ri-m5-large", resourceName: "reserved-instance-m5-large", resourceType: "RI", region: "us-east-1", provider: "AWS", currentCost: 0, utilization: 0, utilizationType: "CPU", recommendedAction: "TERMINATE", estimatedSavings: 0 },
    { resourceId: "vm-dev-b2s", resourceName: "dev-vm-standard-b2s", resourceType: "VM", region: "eastus", provider: "AZURE", currentCost: 175.40, utilization: 5.8, utilizationType: "CPU", recommendedAction: "RIGHT_SIZE", estimatedSavings: 110.25 },
    { resourceId: "disk-s30", resourceName: "managed-disk-s30", resourceType: "DISK", region: "westeurope", provider: "AZURE", currentCost: 95.00, utilization: 0, utilizationType: "STORAGE", recommendedAction: "TERMINATE", estimatedSavings: 95.00 },
    { resourceId: "gke-node-pool", resourceName: "gke-node-pool-1", resourceType: "GKE", region: "us-central1", provider: "GCP", currentCost: 420.00, utilization: 12.5, utilizationType: "MEMORY", recommendedAction: "RIGHT_SIZE", estimatedSavings: 250.00 },
    { resourceId: "sql-staging", resourceName: "staging-mysql-instance", resourceType: "CLOUD_SQL", region: "us-central1", provider: "GCP", currentCost: 185.00, utilization: 8.0, utilizationType: "CONNECTIONS", recommendedAction: "DOWNSCALE", estimatedSavings: 95.00 },
  ];

  for (const item of wasteItems) {
    await prisma.wasteItem.create({
      data: {
        ...item,
        cloudAccountId: item.provider === "AZURE" ? azureAccount.id : awsAccount.id,
        companyId: company.id,
      },
    });
  }

  // Create a demo report
  await prisma.report.create({
    data: {
      title: "Monthly Cost Optimization Report - March 2024",
      periodStart: new Date("2024-03-01"),
      periodEnd: new Date("2024-03-31"),
      totalSpend: 45230.00,
      totalWaste: 12450.00,
      wastePercent: 27.5,
      savings: 8715.00,
      companyId: company.id,
    },
  });

  // Create alert configs
  await prisma.alert.createMany({
    data: [
      { type: "WEEKLY_EMAIL", enabled: true, channel: "EMAIL", companyId: company.id },
      { type: "SPEND_THRESHOLD", enabled: true, threshold: 50000, channel: "EMAIL", companyId: company.id },
    ],
  });

  console.log("✅ Seed complete!");
  console.log(`  Company: ${company.name}`);
  console.log(`  User: ${user.email}`);
  console.log(`  Accounts: ${[awsAccount.name, azureAccount.name].join(", ")}`);
  console.log(`  Waste items: ${wasteItems.length}`);
  console.log();
  console.log("Login with: demo@cloudwaste.app (email/password auth needs to be set up first)");
  console.log("Or sign up at /signup and the seed data will appear after you connect accounts.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
