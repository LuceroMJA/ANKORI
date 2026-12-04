# ANKORI

**A stock research dashboard for organizing company news, market catalysts, and risk signals.**

ANKORI brings several research views into one React interface, backed by a Node.js and Express API. The project explores how company information, potential opportunities, and competing risks can be presented together to support a more informed research process.

**Status:** Working prototype with sample data. Live market feeds, verified research scoring, accounts, and persistent storage are planned work.

## Current capabilities

- Dashboard with company, news, opportunity, signal, risk, and portfolio panels.
- Separate API routes and service modules for each research area.
- Reusable React components and a responsive dashboard layout.
- Product, architecture, research standards, and development planning documents.

The included companies, news, portfolio positions, and scores are demonstration fixtures. They do not represent a live account, current prices, or validated investment recommendations. ANKORI does not execute trades.

## Stack

| Layer | Technology |
| --- | --- |
| Interface | React, Vite, CSS |
| API | Node.js, Express, CORS |
| Data | Local sample fixtures and service modules |
| Development | npm, Oxlint |

## Run locally

Use a Node.js version supported by the bundled Vite release; Node.js 22.12 or newer is a suitable starting point. The frontend dependency requires Node.js `^20.19.0 || >=22.12.0`.

```bash
git clone https://github.com/LuceroMJA/ANKORI.git
cd ANKORI
npm ci
npm start
```

In a second terminal:

```bash
cd ANKORI/frontend
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`. The API runs at `http://localhost:3000`. The current frontend API address and backend CORS origin are configured for those local ports.

## API

| Endpoint | Purpose |
| --- | --- |
| `/health` | Service readiness |
| `/companies` | Tracked company fixtures |
| `/news` | Sample company news |
| `/opportunities` | Sample catalysts and opportunity scores |
| `/signals` | Sample research signals |
| `/risks` | Sample risk factors |
| `/portfolio` | Demonstration portfolio |
| `/dashboard` | Combined research summary |

## Project structure

| Location | Contents |
| --- | --- |
| `frontend/src/components/` | Dashboard panels and layout |
| `frontend/src/services/` | Frontend API access |
| `src/routes/` | Express endpoint handlers |
| `src/services/` | Research data and aggregation |
| `src/data/` | Sample data fixtures |
| `docs/` | Product and technical planning |
| `docs/doctrine/` | Evolving design principles |

The documents describe both implemented features and future architecture. Treat the source and this README as the reference for the current prototype.

## Development checks

```bash
cd frontend
npm run lint
npm run build
```

## Next milestones

- Connect sourced market and company news data.
- Distinguish sourced evidence from speculative signals in the interface.
- Develop and validate research scoring.
- Add watchlists and persistent storage.

Built by [Mike Lucero](https://github.com/LuceroMJA).
