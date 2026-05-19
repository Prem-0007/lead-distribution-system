import { prisma } from '../../../lib/prisma';

export async function GET() {
  const providers = await prisma.provider.findMany({
    include: {
      assignments: {
        include: {
          lead: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
    orderBy: {
      id: 'asc',
    },
  });

  return Response.json(providers);
}