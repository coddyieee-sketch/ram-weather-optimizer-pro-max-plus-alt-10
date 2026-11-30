# ram-weather-optimizer-pro-max-plus-alt-10
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python: 3.9+](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/downloads/)
[![React: 18+](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)

## Executive Overview
The ram-weather-optimizer-pro-max-plus-alt-10 project aims to optimize Windows 11's built-in Weather app RAM usage by providing real-time metrics and interactive dashboards. This project utilizes a FastAPI backend and a React frontend with Vite and Tailwind CSS.

## Feature Breakdown
* Real-time metrics for Weather app RAM usage
* Interactive dashboards for data visualization
* FastAPI backend for handling API requests
* React frontend with Vite and Tailwind CSS for a modern UI

## API Contract Summary
The following API endpoints are available:
* `POST /data`: Submit data to the backend
* `GET /data`: Retrieve data from the backend
* `POST /reset`: Reset the in-memory data store

## End-to-End System Architecture Flow Diagram
```mermaid
graph LR
    A[User] -->|Interacts with| B[React Frontend]
    B -->|Sends request to| C[FastAPI Backend]
    C -->|Processes request| D[In-Memory Data Store]
    D -->|Returns data to| C
    C -->|Returns data to| B
    B -->|Renders data to| A
    C -->|CORS allows| E[Local Communication]
    E -->|Enables| A
```

## Step-by-Step Commands
### Backend
1. Install packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`

### Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install packages: `npm install`
3. Start the frontend: `npm run dev`

## CORS Explanation
CORS (Cross-Origin Resource Sharing) allows the React frontend to communicate with the FastAPI backend, which is running on a different port. This enables the frontend to send requests to the backend and receive data in response.

## Running the Project
To run the project, follow the step-by-step commands above. The backend will be available at `http://localhost:8000`, and the frontend will be available at `http://localhost:5173`. The React frontend will send requests to the FastAPI backend, which will process the requests and return data to the frontend. The frontend will then render the data to the user.