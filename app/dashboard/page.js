'use client';

import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetch('/api/dashboard');
      const data = await res.json();
      setProviders(data);
    };

    load();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Provider Dashboard</h1>
      {providers.map((provider) => (
        <div key={provider.id} className="border p-4 rounded mb-4">
          <h2 className="font-bold">{provider.name}</h2>
          <p>Remaining Quota: {provider.monthlyQuota - provider.leadsReceived}</p>
          <p>Leads Received: {provider.leadsReceived}</p>
          <ul className="ml-6 list-disc mt-2">
            {provider.assignments.map((a) => (
              <li key={a.id}>{a.lead.name} - {a.lead.serviceType}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}