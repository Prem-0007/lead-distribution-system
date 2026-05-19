export async function POST() {
  const promises = [];

  for (let i = 0; i < 10; i++) {
    promises.push(
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `User ${Date.now()}-${i}`,
          phone: `${Date.now()}${i}`,
          city: 'Hyderabad',
          description: 'Auto generated lead',
          serviceType: ['SERVICE_1', 'SERVICE_2', 'SERVICE_3'][i % 3],
        }),
      })
    );
  }

  await Promise.allSettled(promises);

  return Response.json({ success: true });
}