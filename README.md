# GeoLith Systems — AI Geographical & Weather Intelligence Platform

**Live Production App:** https://ai-geographical-intelligence.vercel.app

---

## About

**AI Geographical Intelligence (GeoLith Systems)** is an enterprise GIS, real-time weather intelligence, natural-hazard monitoring, and predictive spatial AI web platform. It combines an interactive **MapLibre GL** frontend (React + TypeScript + Vite) with a **FastAPI** Python backend serving live meteorological and disaster feeds, calibrated machine-learning storm risk inference, 24-year NASA MERRA-2 climate anomaly analytics, street-level imagery proxies, and an AI Geospatial Copilot.

- **Production URL:** https://ai-geographical-intelligence.vercel.app
- **API Health Endpoint:** https://ai-geographical-intelligence.vercel.app/health
- **Deployment:** Hosted on Vercel Services (Vite frontend + FastAPI Python 3.12 backend) with automatic CI/CD deployments on every push to `main`.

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

## Screenshots & Feature Showcase

### 1. AI Command Center & Storm Simulation Lab
Global spatial grid displaying regional precipitation cells, active cyclone markers, wind & pressure trend charts, storm probability, confidence scores, and the interactive forecast simulation timeline.

![AI Command Center and Storm Simulation Lab](docs/screenshots/01-ai-command-center-storm-simulation.jpg)

### 2. Wind Streamlines & City Telemetry
Live animated wind streamline vectors across India paired with city-level temperature and wind speed telemetry markers on a dark Carto/MapLibre basemap.

![Wind Streamlines and City Telemetry across India](docs/screenshots/02-wind-streamlines-india.jpg)

### 3. Rainfall / Precipitation Overlay & Future Storm Prediction
Live animated precipitation streaks with the `+3H` AI Storm Predictor inspector for Patna, displaying storm probability (`56%`), AI confidence (`88%`), threat classification, buffer radius, and explainable AI insights.

![Rainfall Overlay and Future AI Storm Prediction](docs/screenshots/03-rainfall-precipitation-forecast.jpg)

### 4. Temperature Map Overlay & Multi-Layer Scales
Full-screen thermal/temperature overlay and atmospheric grid on a hybrid basemap with live legends for Cloud Cover, Temperature (`<10°C` to `>40°C`), Rain (`mm/hr`), and Humidity scales alongside the real-time telemetry status bar.

![Temperature Map Overlay and Multi-Layer Scales](docs/screenshots/04-temperature-overlay-legend.jpg)

### 5. Humidity Index, Cloud Cover & 3-Day Hourly Forecast
Global Humidity Index and Cloud Cover overlays combined with the 3-day hourly forecast panel for New Delhi showing temperature, wind speed, rainfall, and barometric pressure.

![Humidity Index, Cloud Cover, and Hourly Forecast for New Delhi](docs/screenshots/05-humidity-cloud-cover-forecast.jpg)

### 6. Historical Weather Data — New Delhi (`PAST` Archive)
Historical weather inspection for New Delhi powered by the Open-Meteo Archive and NASA/POWER MERRA-2 baseline records, showing past storm probability, barometric deviation, wind gusts, and recorded meteorological observations.

![Historical Weather Data for New Delhi](docs/screenshots/06-new-delhi-historical-weather.jpg)

### 7. Satellite Imagery Basemap & Live New Delhi AI Prediction
High-resolution satellite imagery basemap with storm warnings, lightning strikes, district borders, and a live `PRESENT` AI prediction tooltip and risk breakdown for New Delhi.

![Satellite Imagery Basemap and New Delhi Live AI Prediction](docs/screenshots/07-satellite-new-delhi-present.jpg)

### 8. Extreme Cyclone Tracking & Explainable AI Insights
Zoomed satellite tracking of an active Category 4 Super Typhoon in the Bay of Bengal showing the storm eye coordinates, projected northwest track, affected buffer radius, wind/rainfall metrics, and explainable AI diagnostics.

![Extreme Cyclone Tracking in the Bay of Bengal](docs/screenshots/08-cyclone-tracking-bay-of-bengal.jpg)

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
│   ├── .dockerignore                  # Docker build exclusions for backend
│   ├── .vercelignore                  # Vercel serverless bundle exclusions
│   ├── Dockerfile                     # Production backend build (Python 3.12 + Uvicorn)
│   ├── requirements.txt               # Backend API & ML dependencies
│   └── runtime.txt                    # Python runtime version (python-3.12.7)
├── csv data/                          # Location reference CSV data
├── docs/
│   └── screenshots/                   # Project feature screenshots for README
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
├── vercel.json                        # Vercel Services config (Vite frontend + FastAPI backend)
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

# Install API & ML dependencies
pip install -r requirements.txt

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

### Production Deployment (Vercel)

- **Live App:** https://ai-geographical-intelligence.vercel.app
- **Config:** [vercel.json](vercel.json) composes the Vite frontend (`.`) and FastAPI backend (`backend/app/main.py`) under one domain, automatically redeploying on every push to `main`.

### Docker Compose (Full Stack)

Run both the Nginx-served frontend (`port 80`, proxying `/api/` to the backend) and the FastAPI backend (`port 8000`) with a single command:

```bash
docker compose up --build -d
```

Optional environment variables (`NASA_FIRMS_API_KEY`, `GROQ_API_KEY`, `GROQ_MODEL`, `MAPILLARY_ACCESS_TOKEN`) can be exported in your shell or placed in a root `.env` file before running `docker compose up --build`.

To build only the frontend container:

```bash
docker build -t geolith-frontend .
docker run -p 80:80 geolith-frontend
```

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
