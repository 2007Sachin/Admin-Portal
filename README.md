# Pathwisse Principal Module: Prototype

A clickable V1 prototype of the institution-head view for Pathwisse: one place for a principal to see academic health, student risk, faculty load and placement readiness, and act on it.

All data is fictional sample data for a made-up institute (`src/data.ts`).

```mermaid
flowchart LR
    L[Login] --> D[Dashboard<br/>institution health score]
    D --> DP[Departments<br/>drill-down]
    D --> SR[Students at risk]
    D --> FW[Faculty workload]
    D --> AO[Academic ops]
    D --> CR[Career readiness]
    D --> AB[Action board]
    AB --> RP[Reports + preview]
    D --> AN[Announcements]
```

## Screens

| Route | Purpose |
| --- | --- |
| `/` | Institution health score with academic, engagement, placement and operations sub-scores |
| `/departments`, `/departments/:id` | Department health, risk and placement readiness, with drill-down |
| `/students` | Students at risk |
| `/faculty` | Faculty workload |
| `/academics` | Timetable, assignments and quiz performance |
| `/career` | Placement readiness |
| `/actions` | Follow-ups to assign and track |
| `/reports`, `/reports/preview` | Report builder and preview |
| `/announcements`, `/settings` | Communication and configuration |

## Tech stack

React, TypeScript, Vite · React Router · Recharts · Lucide icons

## Run locally

```bash
npm install
npm run dev
```

## Product notes

- The dashboard leads with one health score and its sub-scores so a principal can see where to look before reading detail.
- Every view ends in an action or a report, because a dashboard that only informs rarely changes what happens next.
