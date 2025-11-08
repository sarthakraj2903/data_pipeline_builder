# Backend API

FastAPI backend for pipeline parsing and validation.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the server:
```bash
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

## API Endpoints

### GET `/`
Health check endpoint.

### POST `/pipelines/parse`
Parse a pipeline and return statistics.

**Request Body:**
```json
{
  "nodes": [
    {
      "id": "node-1",
      "type": "input",
      "position": {"x": 0, "y": 0},
      "data": {}
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "node-1",
      "target": "node-2",
      "sourceHandle": null,
      "targetHandle": null
    }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

## DAG Detection

The endpoint uses Kahn's algorithm to detect cycles in the graph. A Directed Acyclic Graph (DAG) is a graph with no cycles.

