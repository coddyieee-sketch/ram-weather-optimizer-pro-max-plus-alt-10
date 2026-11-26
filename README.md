# ram-weather-optimizer-pro-max-plus-alt-10
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python: 3.9+](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/downloads/)
[![React: 18+](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)

## Executive Overview
The ram-weather-optimizer-pro-max-plus-alt-10 project aims to optimize Windows 11's built-in Weather app RAM usage by providing real-time metrics and interactive dashboards. This project utilizes a FastAPI backend and a React frontend with Vite and Tailwind CSS.

## Feature Breakdown
* Real-time RAM usage metrics for Windows 11 Weather app
* Interactive dashboards for data visualization
* FastAPI backend for API endpoint management
* React frontend with Vite and Tailwind CSS for UI/UX

## API Contract Summary
The following API endpoints are available:
* `POST /data`: Submit RAM usage data
* `GET /data`: Retrieve RAM usage data
* `POST /reset`: Reset in-memory data store

## End-to-End System Architecture Flow Diagram
```mermaid
graph LR
    A[User] -->|Interact with Weather app| B[Windows 11 Weather app]
    B -->|Generate RAM usage data| C[RAM usage data]
    C -->|Submit data to API| D[FastAPI Backend]
    D -->|Process data and update in-memory store| E[In-memory data store]
    E -->|Retrieve data| F[React Frontend]
    F -->|Visualize data| G[Interactive dashboards]
    G -->|Display real-time metrics| A
    D -->|Reset data store| E
```

## Running the Project
### Backend
1. Install required packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`

### Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install required packages: `npm install`
3. Start the frontend: `npm run dev`

### CORS
CORS (Cross-Origin Resource Sharing) allows the React frontend to communicate with the FastAPI backend. The FastAPI backend is configured to allow requests from the React dev server (`http://localhost:5173`).

## Step-by-Step Commands
1. Install backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Navigate to the frontend directory: `cd frontend`
4. Install required packages: `npm install`
5. Start the frontend: `npm run dev`
6. Open a web browser and navigate to `http://localhost:5173` to view the interactive dashboards.