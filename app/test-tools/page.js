'use client';

export default function TestTools() {
  const resetQuota = async () => {
    const res = await fetch('/api/webhook/reset-quota', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventId: `payment-success-${Date.now()}`,
      }),
    });

    const data = await res.json();
    alert(data.message);
  };

  const callWebhookMultiple = async () => {
    const eventId = `payment-success-${Date.now()}`;

    for (let i = 0; i < 3; i++) {
      await fetch('/api/webhook/reset-quota', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId }),
      });
    }

    alert('Webhook called 3 times with same event ID.');
  };

  const generateLeads = async () => {
    await fetch('/api/test/generate-leads', {
      method: 'POST',
    });

    alert('10 leads generated successfully.');
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="card wide-card">
          <h2>Test Tools</h2>
          <p>
            Test webhook idempotency, quota reset, and concurrent lead creation.
          </p>

          <div className="button-group">
            <button onClick={resetQuota}>Reset Provider Quota</button>
            <button onClick={callWebhookMultiple}>
              Call Webhook Multiple Times
            </button>
            <button onClick={generateLeads}>Generate 10 Leads</button>
          </div>
        </div>
      </div>
    </div>
  );
}