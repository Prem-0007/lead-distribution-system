import { prisma } from '../../../../lib/prisma';

export async function POST(req) {
  const { eventId } = await req.json();

  try {
    await prisma.webhookEvent.create({ data: { eventId } });
  } catch {
    return Response.json({ success: true, message: 'Already processed' });
  }

  await prisma.provider.updateMany({
    data: {
      monthlyQuota: 10,
      leadsReceived: 0,
    },
  });

  return Response.json({ success: true, message: 'Quota reset' });
}