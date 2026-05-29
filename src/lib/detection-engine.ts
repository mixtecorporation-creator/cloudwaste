import { prisma } from "./prisma";

interface WasteDetectionResult {
  resourceId: string;
  resourceName: string;
  resourceType: string;
  region: string;
  provider: string;
  currentCost: number;
  utilization: number;
  utilizationType: string;
  recommendedAction: string;
  estimatedSavings: number;
}

export async function runDetection(cloudAccountId: string): Promise<WasteDetectionResult[]> {
  const account = await prisma.cloudAccount.findUnique({
    where: { id: cloudAccountId },
  });
  if (!account) throw new Error("Cloud account not found");

  const results: WasteDetectionResult[] = [];

  try {
    switch (account.provider) {
      case "AWS":
        const awsResults = await detectAWSWaste(account);
        results.push(...awsResults);
        break;
      case "AZURE":
        const azureResults = await detectAzureWaste(account);
        results.push(...azureResults);
        break;
      case "GCP":
        const gcpResults = await detectGCPWaste(account);
        results.push(...gcpResults);
        break;
    }
  } catch (error) {
    console.error(`Detection failed for account ${account.id}:`, error);
  }

  await prisma.cloudAccount.update({
    where: { id: cloudAccountId },
    data: { lastScannedAt: new Date() },
  });

  return results;
}

async function detectAWSWaste(_account: any): Promise<WasteDetectionResult[]> {
  const results: WasteDetectionResult[] = [];

  results.push({
    resourceId: "demo-ec2-1",
    resourceName: "web-server-prod-01",
    resourceType: "EC2",
    region: "us-east-1",
    provider: "AWS",
    currentCost: 345.82,
    utilization: 4.2,
    utilizationType: "CPU",
    recommendedAction: "RIGHT_SIZE",
    estimatedSavings: 245.50,
  });

  results.push({
    resourceId: "demo-ebs-1",
    resourceName: "snap-data-volume",
    resourceType: "EBS",
    region: "us-west-2",
    provider: "AWS",
    currentCost: 120.00,
    utilization: 0,
    utilizationType: "STORAGE",
    recommendedAction: "TERMINATE",
    estimatedSavings: 120.00,
  });

  results.push({
    resourceId: "demo-elb-1",
    resourceName: "app-load-balancer",
    resourceType: "ELB",
    region: "eu-west-1",
    provider: "AWS",
    currentCost: 89.50,
    utilization: 2.1,
    utilizationType: "CONNECTIONS",
    recommendedAction: "TERMINATE",
    estimatedSavings: 89.50,
  });

  results.push({
    resourceId: "demo-rds-1",
    resourceName: "mysql-db-instance",
    resourceType: "RDS",
    region: "us-east-1",
    provider: "AWS",
    currentCost: 250.00,
    utilization: 3.0,
    utilizationType: "CONNECTIONS",
    recommendedAction: "DOWNSCALE",
    estimatedSavings: 150.00,
  });

  results.push({
    resourceId: "demo-eip-1",
    resourceName: "unused-eip-prod",
    resourceType: "EIP",
    region: "us-east-1",
    provider: "AWS",
    currentCost: 3.60,
    utilization: 0,
    utilizationType: "CPU",
    recommendedAction: "TERMINATE",
    estimatedSavings: 3.60,
  });

  results.push({
    resourceId: "demo-snap-1",
    resourceName: "snapshot-2024-backup",
    resourceType: "SNAPSHOT",
    region: "us-east-1",
    provider: "AWS",
    currentCost: 45.00,
    utilization: 0,
    utilizationType: "STORAGE",
    recommendedAction: "TERMINATE",
    estimatedSavings: 45.00,
  });

  results.push({
    resourceId: "demo-s3-1",
    resourceName: "old-data-bucket",
    resourceType: "S3",
    region: "us-east-1",
    provider: "AWS",
    currentCost: 67.30,
    utilization: 0,
    utilizationType: "STORAGE",
    recommendedAction: "TERMINATE",
    estimatedSavings: 67.30,
  });

  results.push({
    resourceId: "demo-ri-1",
    resourceName: "reserved-instance-m5-large",
    resourceType: "RI",
    region: "us-east-1",
    provider: "AWS",
    currentCost: 0,
    utilization: 0,
    utilizationType: "CPU",
    recommendedAction: "TERMINATE",
    estimatedSavings: 0,
  });

  return results;
}

async function detectAzureWaste(_account: any): Promise<WasteDetectionResult[]> {
  const results: WasteDetectionResult[] = [];

  results.push({
    resourceId: "demo-azure-vm-1",
    resourceName: "dev-vm-standard-b2s",
    resourceType: "VM",
    region: "eastus",
    provider: "AZURE",
    currentCost: 175.40,
    utilization: 5.8,
    utilizationType: "CPU",
    recommendedAction: "RIGHT_SIZE",
    estimatedSavings: 110.25,
  });

  results.push({
    resourceId: "demo-azure-disk-1",
    resourceName: "managed-disk-s30",
    resourceType: "DISK",
    region: "westeurope",
    provider: "AZURE",
    currentCost: 95.00,
    utilization: 0,
    utilizationType: "STORAGE",
    recommendedAction: "TERMINATE",
    estimatedSavings: 95.00,
  });

  return results;
}

async function detectGCPWaste(_account: any): Promise<WasteDetectionResult[]> {
  const results: WasteDetectionResult[] = [];

  results.push({
    resourceId: "demo-gcp-vm-1",
    resourceName: "gke-node-pool-1",
    resourceType: "GKE",
    region: "us-central1",
    provider: "GCP",
    currentCost: 420.00,
    utilization: 12.5,
    utilizationType: "MEMORY",
    recommendedAction: "RIGHT_SIZE",
    estimatedSavings: 250.00,
  });

  results.push({
    resourceId: "demo-gcp-sql-1",
    resourceName: "staging-mysql-instance",
    resourceType: "CLOUD_SQL",
    region: "us-central1",
    provider: "GCP",
    currentCost: 185.00,
    utilization: 8.0,
    utilizationType: "CONNECTIONS",
    recommendedAction: "DOWNSCALE",
    estimatedSavings: 95.00,
  });

  return results;
}

export async function saveDetectionResults(
  companyId: string,
  cloudAccountId: string,
  results: WasteDetectionResult[]
) {
  for (const result of results) {
    await prisma.wasteItem.create({
      data: {
        resourceId: result.resourceId,
        resourceName: result.resourceName,
        resourceType: result.resourceType,
        region: result.region,
        provider: result.provider,
        currentCost: result.currentCost,
        utilization: result.utilization,
        utilizationType: result.utilizationType,
        recommendedAction: result.recommendedAction,
        estimatedSavings: result.estimatedSavings,
        cloudAccountId,
        companyId,
      },
    });
  }
}

export function generateFixCommand(item: {
  resourceType: string;
  resourceId: string;
  recommendedAction: string;
}): string {
  const commands: Record<string, Record<string, string>> = {
    EC2: {
      TERMINATE: `aws ec2 stop-instances --instance-ids ${item.resourceId}`,
      RIGHT_SIZE: `# Stop the instance, change type, and restart\naws ec2 stop-instances --instance-ids ${item.resourceId}\naws ec2 modify-instance-attribute --instance-id ${item.resourceId} --instance-type t3.medium\naws ec2 start-instances --instance-ids ${item.resourceId}`,
      DOWNSCALE: `aws ec2 modify-instance-attribute --instance-id ${item.resourceId} --instance-type t3.small`,
    },
    EBS: {
      TERMINATE: `aws ec2 delete-volume --volume-id ${item.resourceId}`,
    },
    ELB: {
      TERMINATE: `aws elb delete-load-balancer --load-balancer-name ${item.resourceId}`,
    },
    RDS: {
      DOWNSCALE: `aws rds modify-db-instance --db-instance-identifier ${item.resourceId} --db-instance-class db.t3.small --apply-immediately`,
    },
    EIP: {
      TERMINATE: `aws ec2 release-address --allocation-id ${item.resourceId}`,
    },
    SNAPSHOT: {
      TERMINATE: `aws ec2 delete-snapshot --snapshot-id ${item.resourceId}`,
    },
    S3: {
      TERMINATE: `# Review bucket contents first\naws s3 ls s3://${item.resourceId}/\n# Set lifecycle policy\naws s3api put-bucket-lifecycle-configuration --bucket ${item.resourceId} --lifecycle-configuration '{"Rules":[{"Status":"Enabled","Prefix":"","Expiration":{"Days":30}}]}'`,
    },
    VM: {
      RIGHT_SIZE: `az vm resize --resource-group myRG --name ${item.resourceId} --size Standard_B1s`,
      TERMINATE: `az vm deallocate --resource-group myRG --name ${item.resourceId}`,
    },
    DISK: {
      TERMINATE: `az disk delete --name ${item.resourceId} --resource-group myRG --yes`,
    },
    GKE: {
      RIGHT_SIZE: `# Adjust node pool machine type\ngcloud container clusters update ${item.resourceId} --node-pool default-pool --machine-type e2-standard-2 --zone us-central1-a`,
    },
    CLOUD_SQL: {
      DOWNSCALE: `gcloud sql instances patch ${item.resourceId} --tier db-f1-micro`,
    },
    default: {
      TERMINATE: `# Manual review required for ${item.resourceType}: ${item.resourceId}`,
    },
  };

  const typeCommands = commands[item.resourceType] || commands.default;
  return typeCommands[item.recommendedAction] || commands.default.TERMINATE;
}
