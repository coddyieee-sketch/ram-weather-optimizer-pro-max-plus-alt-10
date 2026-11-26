# Executive Summary
The ram-weather-optimizer-pro-max-plus-alt-10 project aims to optimize Windows 11's built-in Weather app RAM usage by providing real-time metrics and interactive dashboards. This project utilizes a FastAPI backend and a React frontend with Tailwind CSS for styling.

# Architecture Overview
The project consists of two main components: the FastAPI backend and the React frontend. The backend is responsible for handling API requests, storing data in-memory, and providing real-time metrics. The frontend is a React application that interacts with the backend API to display interactive dashboards and real-time system logs.

## End-to-End System Architecture Flow Diagram
```mermaid
graph LR
    A[User] -->|Interacts with Frontend| B[React Frontend]
    B -->|Sends API Request| C[FastAPI Backend]
    C -->|Processes Request| D[In-Memory Data Store]
    D -->|Returns Data| C
    C -->|Returns Response| B
    B -->|Renders Dashboard| A
    A -->|Submits Form Data| B
    B -->|Sends API Request| C
    C -->|Updates In-Memory Data| D
    D -->|Returns Updated Data| C
    C -->|Returns Response| B
    B -->|Renders Updated Dashboard| A
```

# API Contracts
The FastAPI backend provides the following API endpoints:

* `GET /metrics`: Returns real-time metrics on Windows 11's built-in Weather app RAM usage.
* `POST /submit`: Submits form data to update the in-memory data store.
* `GET /logs`: Returns real-time system logs.
* `POST /reset`: Resets the in-memory data store.

# Frontend Component Architecture
The React frontend consists of the following components:

* `App`: The main application component that renders the dashboard.
* `Dashboard`: A component that displays real-time metrics and system logs.
* `Form`: A component that submits form data to the backend API.
* `Logs`: A component that displays real-time system logs.

# Automated Testing Setup
The project uses Pytest for automated testing. The test suite includes tests for the FastAPI backend API endpoints and the React frontend components.

# Step-by-Step Local Running Instructions
To run the project locally, follow these steps:

1. Install backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Setup and start the frontend: `cd frontend && npm install && npm run dev`
4. Open a web browser and navigate to `http://localhost:5173` to access the React frontend.

Note: CORS is enabled to allow local communication between the React frontend and the FastAPI backend.