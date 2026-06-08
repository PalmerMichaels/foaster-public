# AI Transformation Planning Workspace

This clean-room TypeScript app demonstrates a public-copy AI transformation planning workspace for the `foaster-public` assignment. It uses original UI, original planning logic, synthetic organizations, synthetic stakeholder interviews, synthetic project data, and mocked integrations.

## Clean-Room Disclaimer

This repository is a public-copy, synthetic, non-regulated demo. It does not contain proprietary Foaster code, assets, branding, marketing copy, customer data, private data, real consulting deliverables, legal advice, compliance advice, access-control bypasses, or real SaaS/cloud credentials. Mocked integrations are included only to demonstrate product flow and do not provision systems or call external services.

## What It Demonstrates

- AI transformation readiness scoring across strategy, data, governance, operations, adoption, and infrastructure.
- Roadmap generation for 0-30, 31-60, and 61-90 day transformation planning phases.
- Automation candidate ranking using synthetic process friction, automation fit, data quality, and integration readiness.
- Playbook recommendations for planning workshops, data foundations, and adoption loops.
- Project health tracking and mocked integration sync summaries.

## Setup

Install dependencies:

```bash
npm install
```

Run the local web app:

```bash
npm run dev
```

Run all validation checks:

```bash
npm run validate
```

Build for production:

```bash
npm run build
```

## Validation Scripts

- `npm run typecheck` verifies TypeScript types.
- `npm run test` runs Vitest coverage for the planning engine and synthetic mocked data assumptions.
- `npm run build` verifies the app compiles into `dist/`.
- `npm run validate` runs all three checks in sequence.

## Seed Data

Synthetic sample assessments live in `src/data/seedAssessments.ts`. The data includes made-up companies, interviews, process signals, transformation projects, and integration events. All integration records are explicitly marked as mocked.
