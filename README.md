# Da Brain — World-Class Cognitive Training Platform

<p align="center">
  <img src="public/favicon.svg" width="80" alt="Da Brain Logo" />
</p>

## Architecture

Monorepo with pnpm workspaces and Turborepo:

```
da-brain/
├── apps/
│   ├── admin/              # React + Vite admin dashboard
│   └── mobile/             # React Native + Expo mobile app
├── packages/
│   ├── shared-types/       # TypeScript types (published to workspace)
│   ├── cognitive-utils/    # Elo, SRS, LPI algorithms
│   └── game-engine/        # AdaptiveGameEngine base class
├── services/
│   ├── api-gateway/        # Fastify + Drizzle ORM + PostgreSQL
│   ├── ai-engine/          # FastAPI + LLM integration
│   └── analytics-service/  # ClickHouse time-series analytics
├── electron/               # Electron desktop app (improved)
├── infra/
│   └── docker/             # Docker configs
└── docs/                   # Documentation
```

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 8+
- Python 3.11+ (for AI Engine)
- Docker + Docker Compose (for local databases)

### 1. Clone & Install

```bash
git clone <repo>
cd da-brain
pnpm install
```

### 2. Environment Setup

```bash
cp .env.example .env
# Edit .env with your keys
```

### 3. Start Infrastructure

```bash
docker-compose -f docker-compose.dev.yml up -d
```

This starts PostgreSQL, Redis, ClickHouse, and MinIO.

### 4. Start Services

**API Gateway:**
```bash
pnpm --filter @da-brain/api-gateway dev
```

**AI Engine:**
```bash
cd services/ai-engine
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -e ".[dev]"
uvicorn src.main:app --reload --port 8001
```

**Analytics Service:**
```bash
pnpm --filter @da-brain/analytics-service dev
```

### 5. Start Web Frontend

```bash
pnpm dev
```

### 6. Start Admin Dashboard

```bash
pnpm --filter @da-brain/admin dev
```

### 7. Start Mobile App

```bash
pnpm --filter @da-brain/mobile start
```

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start web frontend |
| `pnpm build` | Build all packages |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript checks |
| `pnpm test` | Run all tests |

## Features

- **50+ Cognitive Games** — Memory, attention, speed, flexibility, problem solving
- **Adaptive Difficulty** — Elo-based real-time calibration
- **AI Personal Coach** — LLM-powered insights and training plans
- **LPI Scoring** — Lumosity-style Performance Index with percentiles
- **SaaS Subscriptions** — Free / Premium / Pro tiers with Stripe
- **Admin Dashboard** — KPIs, user management, analytics
- **Mobile App** — iOS + Android via Expo
- **Desktop App** — Electron with auto-updater, deep links, global shortcuts
- **PWA** — Offline mode, background sync, push notifications
- **Research Export** — Anonymized CSV data for cognitive research

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Mobile | React Native, Expo |
| Desktop | Electron, auto-updater |
| API Gateway | Fastify, Drizzle ORM, PostgreSQL |
| AI Engine | FastAPI, OpenAI/Anthropic |
| Analytics | ClickHouse, Redis |
| Auth | JWT, bcrypt |
| Payments | Stripe |
| CI/CD | GitHub Actions |

## License

Proprietary — Da Brain / Da Akademya
