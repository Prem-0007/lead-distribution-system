import { ServiceType } from '@prisma/client';

const mandatoryProviders = {
  [ServiceType.SERVICE_1]: [1],
  [ServiceType.SERVICE_2]: [5],
  [ServiceType.SERVICE_3]: [1, 4],
};

const providerPools = {
  [ServiceType.SERVICE_1]: [2, 3, 4],
  [ServiceType.SERVICE_2]: [6, 7, 8],
  [ServiceType.SERVICE_3]: [2, 3, 5, 6, 7, 8],
};

export async function allocateLead(tx, lead) {
  const assigned = [];

  for (const providerId of mandatoryProviders[lead.serviceType] || []) {
    const provider = await tx.provider.findUnique({ where: { id: providerId } });
    if (provider && provider.leadsReceived < provider.monthlyQuota) {
      assigned.push(providerId);
    }
  }

  const state = await tx.allocationState.findUnique({
    where: { serviceType: lead.serviceType },
  });

  const pool = providerPools[lead.serviceType] || [];
  let currentIndex = state.currentIndex;
  let attempts = 0;

  while (assigned.length < 3 && attempts < pool.length * 3) {
    const providerId = pool[currentIndex % pool.length];

    if (!assigned.includes(providerId)) {
      const provider = await tx.provider.findUnique({ where: { id: providerId } });

      if (provider && provider.leadsReceived < provider.monthlyQuota) {
        assigned.push(providerId);
      }
    }

    currentIndex++;
    attempts++;
  }

  if (assigned.length !== 3) {
    throw new Error('Unable to assign exactly 3 providers');
  }

  for (const providerId of assigned) {
    await tx.leadAssignment.create({
      data: {
        leadId: lead.id,
        providerId,
      },
    });

    await tx.provider.update({
      where: { id: providerId },
      data: {
        leadsReceived: {
          increment: 1,
        },
      },
    });
  }

  await tx.allocationState.update({
    where: { serviceType: lead.serviceType },
    data: { currentIndex },
  });
}