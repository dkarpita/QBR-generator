# 🧠 Airr 3.0 – Autonomous Onboarding Orchestrator (POC)

## Account Brief + Exec QBR Generator (Evidence-Backed)

## Overview

This POC demonstrates an evidence-backed Account Brief and Executive QBR generator.

The system ingests account signals (usage trends, support issues, product updates), stores them centrally, and generates a structured Quarterly Business Review (QBR) where every insight is traceable back to evidence.

The goal of this POC is to show how AI-assisted summaries can remain explainable, auditable, and actionable.

---

## What This POC Shows

- Evidence ingestion and storage
- Automated QBR generation
- Explainable renewal risk assessment
- Action plans linked to underlying evidence
- End-to-end workflow with UI, automation, and database

---

## High-Level Architecture

UI (React)  
→ Backend API (Node / Express)  
→ n8n Workflow  
→ Supabase (Postgres)

- The UI triggers QBR generation and displays results
- The backend mediates execution and hides workflows from the browser
- n8n orchestrates evidence retrieval, summarization, and persistence
- Supabase stores accounts, evidence, QBR outputs, and actions

---

## Tech Stack

- Frontend: React (Vite)
- Backend: Node.js (Express)
- Workflow Orchestration: n8n
- Database: Supabase (Postgres)

---

## Database Model (Supabase)

The POC uses the following tables:

- accounts – customer accounts
- evidence – stored signals (usage, support, product updates)
- qbr_runs – generated QBR outputs
- actions – recommended next steps linked to QBRs

All records use UUIDs to support traceability.

---

## Setup Instructions

### 1. Supabase Setup

1. Create a Supabase project
2. Open the SQL Editor
3. Run the provided `supabase_setup.sql` file

This will:

- Create all required tables
- Disable RLS (for POC simplicity)
- Seed a single account (Umbrella Corp) with full evidence

---

### 2. n8n Setup

- Run n8n locally using Docker
- Configure or import the QBR generation workflow

The workflow performs:

1. Receive account_id
2. Fetch evidence from Supabase
3. Generate a structured QBR (AI-assisted)
4. Insert QBR output into qbr_runs
5. Persist action items into actions

---

### 3. Backend Setup

```bash
cd backend
npm install
node index.js
```

---

### 3. frontend Setup

```bash
cd landing
npm install
npm run dev
```

## Deployment Notes (Coolify / NAS)

This POC is designed to be deployable on a NAS or VM using Coolify. The focus is on clear deployability rather than live production hosting.

---

### Services Overview

The application consists of the following services:

- Frontend (React UI)
- Backend API (Node.js / Express)
- n8n workflow service
- Supabase (managed external Postgres)

---

### Deployment (React UI)

**Build Steps**

```bash
npm install
npm run build
```

---

### Environment variables

VITE_SUPABASE_URL – Supabase project URL

VITE_SUPABASE_ANON_KEY – Supabase anon public key

VITE_BACKEND_API_URL – Backend API base URL

---

### n8n Deployment

Run n8n as a Docker service using Coolify

Import the QBR generation workflow into n8n

- Ports

  5678

---

### Supabase

- Supabase is used as a managed external database

- Tables and seed data are created via supabase_setup.sql

- Row Level Security (RLS) is disabled for POC simplicity

---

### General Notes

No authentication is implemented in this POC

All data used is mock but stored persistently
