const { PrismaClient, ServiceType } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.leadAssignment.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.provider.deleteMany();
  await prisma.allocationState.deleteMany();

  for (let i = 1; i <= 8; i++) {
    await prisma.provider.create({
      data: {
        name: `Provider ${i}`,
        monthlyQuota: 10,
        leadsReceived: 0,
      },
    });
  }

  const services = [
    ServiceType.SERVICE_1,
    ServiceType.SERVICE_2,
    ServiceType.SERVICE_3,
  ];

  for (const serviceType of services) {
    await prisma.allocationState.create({
      data: {
        serviceType,
        currentIndex: 0,
      },
    });
  }

  console.log('Seed completed');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());