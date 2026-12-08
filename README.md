# GeoLith Systems — AI Geographical & Weather Intelligence Platform

GeoLith Systems is an enterprise GIS, weather intelligence, natural-hazard monitoring, and predictive spatial AI platform. It combines an interactive **MapLibre GL** web client (React + TypeScript + Vite) with a **FastAPI** backend serving live meteorological/hazard feeds, street-level imagery proxies, calibrated machine-learning storm risk inference, Earth intelligence analytics, and an AI Copilot.

---

## Key Features

### Interactive GIS & Weather Mapping
- **Multi-Layer Geospatial Map (`MapLibre GL`)**: Toggleable overlays for wind, rain, storms, clouds, pressure, humidity, temperature, lightning, terrain, satellite, borders, roads, earthquakes, wildfires, volcanoes, air quality, ocean currents, climate anomalies, and flood risk.
- **Basemap & GeoPortal Support**: Switch basemaps and load KML/geospatial layers via the GeoPortal panel.
- **Temporal Scrubbing**: Timeline controls for inspecting past, present, and forecast conditions.
- **Street-Level Imagery (`Mapillary`)**: Integrated street-view mode backed by a secure server-side coverage and thumbnail streaming proxy.

### AI & Earth Intelligence
- **Storm, Rain & Wind Risk Engine**: Evaluates composite atmospheric risk using a calibrated `scikit-learn` Random Forest model (`storm_probability_model.joblib`) with deterministic physical rule fallbacks.
- **Earth Intelligence Engine**: Computes composite Wildfire & Flood Risk Indexes, extreme weather probability, and **24-year NASA MERRA-2 (2000–2024)** climate anomaly Z-scores.
- **Live Natural Hazard Feeds**:
  - **Earthquakes**: Live USGS Earthquake Hazards Program feed (`all_day.geojson`) with spatial density, magnitude/depth breakdown, and tsunami advisory analytics.
  - **Wildfires**: Live active fire detection via **NASA FIRMS** (when `NASA_FIRMS_API_KEY` is configured) with automatic fallback to **NASA EONET**.
  - **Volcanoes**: Live volcanic activity and alert feeds from **NASA EONET / Smithsonian Global Volcanism Program (GVP)**.
  - **Storms & Weather**: Live **Open-Meteo** forecast proxy and **GDACS** storm GeoJSON feed proxy.
- **Geolith AI Copilot**: Natural-language weather & GIS assistant (`POST /api/v1/chat`) grounded in live telemetry and optionally powered by the **Groq API** (with direct telemetry synthesis fallback when no API key is set).

### Enterprise Workspace & Reporting
- **Analytics & Verification**: AI risk cards, multi-location/parameter comparison modal, and forecast verification panel.
- **Operations & Alerts**: Severe alert notification center, industry workspace & data quality dashboards, environmental & asset monitoring modals, geospatial tools, and PDF report generation (`jsPDF`).
- **Multi-Language UI (`i18next`)**: Built-in translations for English (`en`), Hindi (`hi`), Spanish (`es`), and French (`fr`).

---

## Tech Stack

- **Frontend**: React 19, TypeScript 6, Vite 8, Tailwind CSS 4, MapLibre GL, Recharts, Framer Motion, Lucide React, i18next, jsPDF
- **Backend**: Python 3.12 (`backend/runtime.txt`), FastAPI, Uvicorn, Pydantic, HTTPX
- **ML / Data**: scikit-learn, joblib, pandas, numpy (plus `openmeteo-requests`, `requests-cache`, `retry-requests` for data ingestion scripts)
- **Containerization / Proxy**: Docker, Nginx (`Dockerfile`, `nginx.conf`, `docker-compose.yml`)

---

## Project Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── ai/
│   │   │   ├── models/                # Trained .joblib storm model & feature metadata
│   │   │   ├── pipeline/              # Data ingestion & model training scripts
│   │   │   ├── risk_engine/           # Storm, rain, and wind risk calculators
│   │   │   ├── chat_service.py        # AI Copilot & Groq integration
│   │   │   ├── earth_intelligence.py  # Wildfire/flood risk, MERRA-2 anomalies, hazard analytics
│   │   │   └── risk_facade.py         # Composite risk orchestrator
│   │   ├── schemas/                   # Pydantic request/response schemas
│   │   ├── services/                  # Mapillary coverage & image service
│   │   ├── main.py                    # FastAPI application & API routes
│   │   └── test_chat_service.py       # Chat service smoke test
│   ├── csv data/                      # Historical weather dataset
│   ├── requirements.txt               # Core FastAPI dependencies
│   └── runtime.txt                    # Python runtime version (python-3.12.7)
├── csv data/                          # Location reference CSV data
├── public/                            # Static assets & public historical weather CSV
├── scratch/                           # Helper verification scripts
├── src/
│   ├── api/                           # Frontend API clients (Open-Meteo, GDACS, GIS catalog, etc.)
│   ├── components/                    # Map, AI, Earth, analytics, layout, and modal components
│   ├── context/                       # Auth and Settings React contexts
│   ├── locales/                       # i18n JSON translations (en, hi, es, fr)
│   ├── services/                      # Frontend domain services
│   ├── types/                         # TypeScript definitions
│   ├── utils/                         # Unit converters and helpers
│   ├── App.tsx                        # Main application shell
│   └── i18n.ts                        # i18next initialization
├── .env.example                       # Sample environment variables
├── Dockerfile                         # Production frontend build (Node 20 + Nginx)
├── docker-compose.yml                 # Multi-service compose definition
├── nginx.conf                         # Nginx SPA routing and /api proxy config
├── package.json                       # Frontend dependencies & scripts
└── vite.config.ts                     # Vite config (dev server port 3008, /api proxy)
```

---

## Prerequisites

- **Node.js** `>= 20` and **npm**
- **Python** `3.12` (recommended, matching `backend/runtime.txt`) and `pip`

---

## Environment Configuration

Copy `.env.example` or create `.env` files as needed. The backend automatically reads environment variables from `backend/.env` or a root `.env` file (`backend/app/main.py`).

### Backend (`backend/.env`)

```env
PORT=8000
HOST=0.0.0.0

# Optional: NASA FIRMS API key for active fire detections (falls back to NASA EONET if blank)
NASA_FIRMS_API_KEY=

# Optional: Groq API credentials for AI Copilot reasoning (falls back to telemetry synthesis if blank)
GROQ_API_KEY=
GROQ_MODEL=openai/gpt-oss-120b

# Optional: Mapillary token required for street-level imagery endpoints
MAPILLARY_ACCESS_TOKEN=
```

### Frontend (`.env` in project root)

```env
VITE_WEATHER_API_BASE=http://localhost:8000
```

> **Note:** During local development, `vite.config.ts` also proxies `/api/*` requests to `http://localhost:8000`.

---

## Steps to Run Locally

You need **two terminals**: one for the FastAPI backend and one for the Vite frontend.

### 1. Start the Backend (FastAPI)

```bash
cd backend

# Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate        # On Windows: .venv\Scripts\activate

# Install core API dependencies
pip install -r requirements.txt

# Install ML & numerical dependencies used by backend/app/ai/
pip install numpy pandas joblib scikit-learn

# Start the FastAPI server on port 8000
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Once running:
- Backend health check: `http://localhost:8000/health`
- Interactive Swagger API docs: `http://localhost:8000/docs`

### 2. Start the Frontend (React + Vite)

In a separate terminal from the project root:

```bash
# Install Node dependencies
npm install

# Start the Vite development server (runs on http://localhost:3008)
npm run dev
```

Open **`http://localhost:3008`** in your browser.

---

## Additional Commands

### Frontend Build & Lint

```bash
# Lint with Oxlint
npm run lint

# Type-check & build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

### ML Pipeline & Verification Scripts

```bash
# Test the AI chat service directly (from backend/)
python -m app.test_chat_service

# Optional: install ingestion dependencies and re-run data ingestion / model training (from backend/)
pip install openmeteo-requests requests-cache retry-requests
python app/ai/pipeline/1_data_ingestion.py
python app/ai/pipeline/2_model_training.py
```

### Docker (Frontend)

A production `Dockerfile` and `nginx.conf` are provided for building and serving the frontend container:

```bash
docker build -t geolith-frontend .
docker run -p 80:80 geolith-frontend
```

> **Note:** `docker-compose.yml` defines both `frontend` (port `80`) and `backend` (port `8000`), referencing `./backend/Dockerfile`. You will need to add a `backend/Dockerfile` (e.g., Python 3.12 running `uvicorn app.main:app --host 0.0.0.0 --port 8000`) before running `docker compose up --build`.

---

## Backend API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Backend status & version |
| `GET` | `/health` | Health check |
| `POST` | `/api/v1/weather/prediction` | Baseline weather risk prediction |
| `POST` | `/api/v1/ai/risk/assess` | Composite storm, rain & wind risk assessment |
| `GET` | `/api/v1/weather/live` | Open-Meteo live weather forecast proxy |
| `GET` | `/api/v1/gdacs/storms` | GDACS live storm GeoJSON proxy |
| `GET` | `/api/v1/earth/earthquakes` | USGS live earthquake feed |
| `GET` | `/api/v1/earth/wildfires` | NASA FIRMS / NASA EONET wildfire feed |
| `GET` | `/api/v1/earth/volcanoes` | NASA EONET / Smithsonian GVP volcano alert feed |
| `POST` | `/api/v1/intelligence/assess` | Composite Earth Intelligence assessment |
| `GET` | `/api/v1/intelligence/anomalies` | NASA MERRA-2 climate anomaly Z-score analysis |
| `GET` | `/api/v1/intelligence/earthquake-analysis` | Earthquake spatial, magnitude & depth analytics |
| `GET` | `/api/v1/intelligence/volcano-analysis` | Volcano alert distribution & proximity analytics |
| `GET` | `/api/v1/intelligence/historical-comparison` | Current vs. 24-year baseline comparison |
| `GET` | `/api/v1/mapillary/coverage` | Mapillary street-level coverage proxy |
| `GET` | `/api/v1/mapillary/image/{image_id}` | Mapillary image metadata proxy |
| `GET` | `/api/v1/mapillary/proxy_image/{image_id}` | Mapillary thumbnail image stream proxy |
| `POST` | `/api/v1/chat` | Geolith AI Copilot query endpoint |
