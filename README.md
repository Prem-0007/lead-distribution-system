
# Prowider Mini Lead Distribution System

A full-stack lead distribution platform built with Next.js, Prisma, and PostgreSQL.  
The system automatically stores customer service enquiries and allocates each lead to exactly 3 providers based on mandatory business rules, fair round-robin distribution, and provider quota limits.

## 🌐 Live Demo

https://lead-distribution-system-tau.vercel.app/

## 📂 GitHub Repository

https://github.com/Prem-0007/lead-distribution-system



## 🚀 Tech Stack

- Next.js 15 (App Router)
- React
- Prisma ORM
- PostgreSQL (Neon)
- Vercel Deployment

---

## ✨ Features

### Public Customer Form
- Route: `/request-service`
- Submit customer service enquiries
- Fields:
  - Name
  - Phone Number
  - City
  - Service Type
  - Description

### Duplicate Prevention
- Same phone number cannot create another lead for the same service
- Enforced using a database-level unique constraint

### Lead Allocation Logic
- Each lead is assigned to exactly 3 providers
- Mandatory provider assignment rules are always applied (if quota allows)
- Remaining slots are allocated using persistent round-robin
- Monthly quota per provider: 10 leads
- Same provider cannot receive the same lead twice

### Provider Dashboard
- Route: `/dashboard`
- Displays:
  - Leads received
  - Remaining quota
  - Assigned leads

### Real-Time Updates
- Dashboard refreshes automatically every 3 seconds using polling

### Webhook Simulation
- Route: `/test-tools`
- Includes:
  - Reset provider quota
  - Call webhook multiple times (idempotency test)
  - Generate 10 leads instantly (concurrency test)

---

## 📌 Business Rules

### Services
- Service 1
- Service 2
- Service 3

### Mandatory Assignments
- Service 1 → Provider 1
- Service 2 → Provider 5
- Service 3 → Provider 1 and Provider 4

### Fair Allocation Pools
- Service 1 → Providers 2, 3, 4
- Service 2 → Providers 6, 7, 8
- Service 3 → Providers 2, 3, 5, 6, 7, 8

### Quota Rules
- Each provider can receive up to 10 leads per month

---

## 🧠 Allocation Algorithm

1. Create a lead in the database.
2. Add mandatory providers (if quota is available).
3. Retrieve the round-robin pointer for the selected service.
4. Rotate through the eligible provider pool.
5. Skip:
   - Providers already assigned
   - Providers with no remaining quota
6. Assign providers until exactly 3 are selected.
7. Save assignments.
8. Increment `leadsReceived`.
9. Update the round-robin pointer in the database.

This ensures fair, persistent, deterministic lead distribution.

---

## 🔒 Concurrency Handling

Lead creation and assignment are executed inside a Prisma database transaction.

This guarantees:
- No duplicate assignments
- Accurate quota updates
- Safe handling of simultaneous requests

---

## 🔁 Webhook Idempotency

The quota reset webhook accepts an `eventId`.

- Each event ID is stored in the `WebhookEvent` table
- Duplicate event IDs are ignored
- Quota reset is applied only once per unique event

---

## 🗃️ Database Models

- Provider
- Lead
- LeadAssignment
- AllocationState
- WebhookEvent

---

## 📁 Project Structure

```text
Lead_Distribution_System/
├── app/
│   ├── api/
│   │   ├── dashboard/
│   │   ├── leads/
│   │   ├── test/
│   │   └── webhook/
│   ├── dashboard/
│   ├── request-service/
│   ├── test-tools/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── lib/
│   ├── prisma.js
│   └── allocateLead.js
├── prisma/
│   ├── schema.prisma
│   └── seed.js
├── .env
├── .gitignore
├── package.json
└── README.md
````

---

## ⚙️ Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/Lead_Distribution_System.git
cd Lead_Distribution_System
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create `.env`:

```env
DATABASE_URL="your_postgresql_connection_string"
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Migrations

```bash
npx prisma migrate dev --name init
```

### 6. Seed Initial Data

```bash
npm run seed
```

### 7. Start Development Server

```bash
npm run dev
```

### 8. Open in Browser

* [http://localhost:3000](http://localhost:3000)
* [http://localhost:3000/request-service](http://localhost:3000/request-service)
* [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
* [http://localhost:3000/test-tools](http://localhost:3000/test-tools)

---

## ☁️ Deployment

The project is deployed on [Vercel](https://vercel.com?utm_source=chatgpt.com) with a Neon PostgreSQL database.

### Deployment Steps

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add `DATABASE_URL` as an environment variable.
4. Deploy.
5. Run `npm run seed` locally to populate the production database.

---

## 🧪 Testing Checklist

* Submit valid lead
* Submit duplicate lead (same phone + service)
* Verify exactly 3 providers are assigned
* Check provider quotas
* Open dashboard and confirm automatic updates
* Reset quota through webhook
* Call webhook multiple times
* Generate 10 leads instantly

---

## 👨‍💻 Author

Prem Kumar

* Live Demo: https://lead-distribution-system-tau.vercel.app/
* GitHub: https://github.com/Prem-0007/lead-distribution-system

```
```
