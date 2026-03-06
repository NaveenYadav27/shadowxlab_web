
# AstraNova Enterprise Security Simulation — Architecture Overview

## What is AstraNova?

AstraNova is a fictional mid-size enterprise (1,200 employees, hybrid cloud, 24/7 SOC) that serves as the central organizational context for all practical simulations across the platform. Every lab, scenario, and policy document is grounded in this single consistent enterprise environment.

## Routes & Environments

| Route | Component | Purpose |
|---|---|---|
| `/astranova` | `AstraNovaCompany.tsx` | Company overview + interactive infrastructure map (5 security zones, 7 VLANs) |
| `/astranova/soc` | `AstraNovaSOC.tsx` | SOC Operations Center — Log Viewer, Terminal, Decision Challenges (19 SOC modules) |
| `/astranova/network` | `AstraNovaNetwork.tsx` | Network Lab — CCNA-aligned packet flow scenarios (15 modules) |
| `/astranova/policies` | `AstraNovaPolices.tsx` | Interactive policy documents — AUP, SOP (5W1H), SLA, User Activity Policy |

## Access Control (Visitor Gate)

- **Authenticated platform users**: Bypass gate entirely via `useAccess()` hook
- **Unauthenticated visitors**: Lead capture form (name, email, mobile)
- **Tiered verification**:
  - Full OTP verification (email + mobile) → 30-day access
  - Unverified → 1-hour limited window with countdown timer (`AstraNovaAccessTimer`)
- **Telemetry**: IP, geo, device specs, UTM params → `astranova_visitors` table
- **Backend**: `astranova-otp` edge function handles OTP delivery

## Key Components

| Component | File | Role |
|---|---|---|
| `AstraNovaVisitorGate` | `components/astranova/AstraNovaVisitorGate.tsx` | Lead capture + OTP verification UI |
| `AstraNovaAccessTimer` | Same file (exported) | Countdown timer for limited access |
| `NetworkArchitectureMap` | `components/astranova/NetworkArchitectureMap.tsx` | Interactive 5-zone infrastructure visualization |
| `AstraNovaVisitorAnalytics` | `components/astranova/AstraNovaVisitorAnalytics.tsx` | Admin dashboard for visitor telemetry |

## Infrastructure Data Model

**File**: `src/simulation/astranova/infrastructureData.ts`

- `infraNodes[]` — 11 infrastructure systems (Firewall, SIEM, EDR, AD, DNS, etc.) with IP, zone, status
- `ccnaScenarios[]` — 15 CCNA-mapped network scenarios with packet flows, focus nodes, challenge questions
- Shared across all AstraNova environments for consistency

## SOC Interactive Data

**File**: `src/simulation/astranova/socInteractiveData.ts`

- 19 SOC module scenarios with log entries, terminal commands, and decision challenges
- Each scenario maps to a specific SOC curriculum module via `moduleId`

## Policy Documents

**File**: `src/data/astranovaPolicies.ts`

- **AUP** (Acceptable Use Policy): Prohibited activities, BYOD, monitoring disclosure
- **SOP** (Standard Operating Procedures): 6 procedures with full 5W1H deep-dives (Triage, Investigation, Containment, Recovery, Post-Incident, Handover)
- **SLA** (Service Level Agreement): P1-P4 response/resolution times, KPIs, escalation matrix
- **User Activity Policy**: Monitoring scope, data retention, DPDP Act rights

Interactive acknowledgment system with per-section checkboxes and progress tracking.

## Module Integration

- SOC module detail pages have inline "Concepts ↔ AstraNova Scenario" toggle (`AstraNovaModuleToggle`)
- CCNA modules deep-link to Network Lab via `?module={id}` parameter
- Students transition from theory → practical simulation without leaving the module page

## Visual Architecture (NetworkArchitectureMap)

Five security zones rendered as interactive panels:
1. **Internet/WAN** — External traffic sources
2. **Perimeter** — Edge security (Firewall, IPS)
3. **DMZ** — Web services, mail gateway
4. **Internal Network** — 7 VLANs (Core, Identity, Linux, Windows, Database, Endpoints, SOC)
5. **Cloud Infrastructure** — Azure + AWS hybrid via VPN

Each node shows: label, IP, zone, status (Healthy/Warning/Critical), active connections.

## Database Tables

- `astranova_visitors` — Visitor registration, OTP state, verification status, telemetry, access expiry
- Visitor analytics queries use this table for geographic distribution, verification rates, device breakdown

## Design Tokens

All AstraNova pages use the platform's semantic design system:
- `bg-background`, `text-foreground`, `bg-card`, `border-border`
- Accent: `text-cyan-400`, `border-cyan-500/30` for network/SOC theme
- `text-amber-400` for warnings and challenge elements
- `text-emerald-400` for success/healthy states
