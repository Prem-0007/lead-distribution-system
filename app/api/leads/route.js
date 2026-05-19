import { prisma } from '../../../lib/prisma';
import { allocateLead } from '../../../lib/allocateLead';

export async function POST(req) {
  try {
    const body = await req.json();

    const lead = await prisma.$transaction(async (tx) => {
      const created = await tx.lead.create({
        data: {
          name: body.name,
          phone: body.phone,
          city: body.city,
          description: body.description,
          serviceType: body.serviceType,
        },
      });

      await allocateLead(tx, created);
      return created;
    });

    return Response.json({ success: true, lead });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}