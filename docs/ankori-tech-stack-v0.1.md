# ANKORI Tech Stack v0.1

## Frontend
- **Framework:** Next.js (React) with TypeScript
- **UI Library:** Tailwind CSS or MUI
- **Charting:** Recharts or Highcharts
- **State Management:** React context / SWR
- **Hosting:** Vercel or Netlify

## Backend
- **Language:** Python 3
- **Framework:** FastAPI
- **AI:** OpenAI API or your own models
- **Data Pipeline:** ETL scripts (Python) to fetch SEC filings, news feeds, etc.
- **Database:** PostgreSQL for structured data; vector DB (e.g. Pinecone or pgvector) for embeddings
- **Task Queue:** Celery or RQ for scheduled scrapers

## DevOps
- **Version Control:** Git (GitHub)
- **CI/CD:** GitHub Actions
- **Containerization:** Docker (optional for local dev)
- **Testing:** Pytest for backend, Jest + React Testing Library for frontend