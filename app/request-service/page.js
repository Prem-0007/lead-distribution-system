'use client';

import { useState } from 'react';

export default function RequestService() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    description: '',
    serviceType: 'SERVICE_1',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message || 'Lead created successfully');
  };

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Request Service</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="border p-2 w-full" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="border p-2 w-full" placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="border p-2 w-full" placeholder="City" onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <textarea className="border p-2 w-full" placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <select className="border p-2 w-full" onChange={(e) => setForm({ ...form, serviceType: e.target.value })}>
          <option value="SERVICE_1">Service 1</option>
          <option value="SERVICE_2">Service 2</option>
          <option value="SERVICE_3">Service 3</option>
        </select>
        <button className="bg-black text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
}