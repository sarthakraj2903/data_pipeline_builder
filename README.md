# Data Pipeline Builder

A modern, visual pipeline builder application with drag-and-drop interface for creating and validating data processing pipelines. Built with React, ReactFlow, FastAPI, and Python.

![Pipeline Builder](https://img.shields.io/badge/React-18.2.0-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green) ![Python](https://img.shields.io/badge/Python-3.8+-blue)

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (React)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   App.js     │  │   Toolbar    │  │   PipelineUI │     │
│  │              │  │              │  │              │     │
│  │  - Header    │  │  - Draggable │  │  - ReactFlow │     │
│  │  - Layout    │  │    Nodes     │  │  - Canvas    │     │
│  │  - Footer    │  │              │  │  - Controls  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Node System (BaseNode)                   │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │  │
│  │  │ Input    │  │   LLM    │  │  Output  │          │  │
│  │  │ Text     │  │Conditional│  │ Transform│          │  │
│  │  │ Merge    │  │  Split   │  │  Filter  │          │  │
│  │  └──────────┘  └──────────┘  └──────────┘          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              State Management (Zustand)               │  │
│  │  - Nodes State                                        │  │
│  │  - Edges State                                        │  │
│  │  - Node Operations                                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │
┌─────────────────────────────────────────────────────────────┐
│                    Backend (FastAPI)                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Endpoints                            │  │
│  │  - GET  /                    (Health Check)          │  │
│  │  - POST /pipelines/parse     (Pipeline Analysis)     │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Pipeline Analysis                        │  │
│  │  - Node Counting                                      │  │
│  │  - Edge Counting                                      │  │
│  │  - DAG Detection (Kahn's Algorithm)                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Frontend Architecture

#### Component Hierarchy
```
App
├── Header (App Header)
├── Main Container
│   ├── Sidebar
│   │   └── PipelineToolbar
│   │       └── DraggableNode (Multiple)
│   └── Content Area
│       └── PipelineUI
│           └── ReactFlow
│               ├── BaseNode Components
│               │   ├── InputNode
│               │   ├── OutputNode
│               │   ├── TextNode (Enhanced)
│               │   ├── LLMNode
│               │   ├── ConditionalNode
│               │   ├── TransformNode
│               │   ├── MergeNode
│               │   ├── SplitNode
│               │   └── FilterNode
│               ├── Background
│               ├── Controls
│               └── MiniMap
└── Footer
    └── SubmitButton
        └── Alert Component
```

#### Key Features

1. **BaseNode Abstraction**
   - Reusable node component with configurable handles, fields, and styling
   - Reduces code duplication and enables rapid node creation
   - Supports text inputs, selects, textareas, and custom content

2. **State Management**
   - Zustand store for global state
   - Manages nodes, edges, and node operations
   - Reactive updates across components

3. **Dynamic Text Node**
   - Auto-resizing based on content
   - Variable parsing: `{{variableName}}` syntax
   - Dynamic handle generation for parsed variables

4. **Pipeline Validation**
   - Real-time DAG detection
   - Visual feedback through alerts
   - Error handling and user-friendly messages

### Backend Architecture

#### API Structure
```
FastAPI Application
├── CORS Middleware (Frontend Integration)
├── Pydantic Models
│   ├── Node
│   ├── Edge
│   └── PipelineRequest
└── Endpoints
    ├── GET  / (Health Check)
    └── POST /pipelines/parse
        ├── Input Validation
        ├── Node/Edge Counting
        └── DAG Detection (Kahn's Algorithm)
```

#### DAG Detection Algorithm

Uses **Kahn's Algorithm** for topological sorting:
1. Build adjacency list and in-degree count
2. Find nodes with no incoming edges
3. Process nodes and update in-degrees
4. If all nodes processed → DAG (no cycles)
5. If not all processed → Contains cycles

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Python** (v3.8 or higher)
- **pip** (Python package manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/data_pipeline_builder.git
   cd data_pipeline_builder
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

### Running the Application

#### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The frontend will automatically open at `http://localhost:3000`

#### Option 2: Development Scripts

You can also create custom scripts to run both servers simultaneously.

### Accessing the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📖 Usage Guide

### Creating a Pipeline

1. **Add Nodes**: Drag nodes from the sidebar onto the canvas
2. **Connect Nodes**: Click and drag from output handles (right side) to input handles (left side)
3. **Configure Nodes**: Click on nodes to edit their properties
4. **Text Node Variables**: Use `{{variableName}}` syntax in Text nodes to create dynamic inputs

### Analyzing a Pipeline

1. Build your pipeline with nodes and connections
2. Click the **"Run Pipeline"** button in the footer
3. View the analysis results:
   - Number of nodes
   - Number of edges
   - DAG status (whether the pipeline is acyclic)

### Node Types

#### Basic Nodes
- **Input**: Data input node with configurable name and type
- **Output**: Data output node with configurable name and type
- **Text**: Text processing node with variable support
- **LLM**: Large Language Model node with system and prompt inputs

#### Advanced Nodes
- **Conditional**: Routes data based on conditions
- **Transform**: Applies transformations to data
- **Merge**: Combines multiple inputs into one output
- **Split**: Splits one input into multiple outputs
- **Filter**: Filters data based on criteria

## 🛠️ Technology Stack

### Frontend
- **React** 18.2.0 - UI framework
- **ReactFlow** 11.8.3 - Flow diagram library
- **Zustand** - State management
- **CSS Variables** - Design system

### Backend
- **FastAPI** 0.104.1 - Web framework
- **Pydantic** 2.5.0 - Data validation
- **Uvicorn** - ASGI server

## 📁 Project Structure

```
data_pipeline_builder/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── ...
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── BaseNode.js          # Node abstraction
│   │   │   ├── BaseNode.css
│   │   │   ├── inputNode.js
│   │   │   ├── outputNode.js
│   │   │   ├── textNode.js          # Enhanced with variables
│   │   │   ├── llmNode.js
│   │   │   ├── conditionalNode.js
│   │   │   ├── transformNode.js
│   │   │   ├── mergeNode.js
│   │   │   ├── splitNode.js
│   │   │   └── filterNode.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── store.js                 # Zustand store
│   │   ├── ui.js                    # ReactFlow canvas
│   │   ├── toolbar.js               # Node palette
│   │   ├── submit.js                # Pipeline submission
│   │   ├── draggableNode.js
│   │   ├── index.js
│   │   ├── index.css                # Design system
│   │   ├── alert.css
│   │   └── ui.css
│   ├── package.json
│   └── package-lock.json
├── backend/
│   ├── main.py                      # FastAPI application
│   ├── requirements.txt
│   └── README.md
└── README.md
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `frontend` directory (optional):

```env
REACT_APP_API_URL=http://localhost:8000
```

If not set, the frontend defaults to `http://localhost:8000`.

### CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

To add more origins, edit `backend/main.py`:

```python
allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "YOUR_ORIGIN"]
```

## 🧪 API Documentation

### POST /pipelines/parse

Analyzes a pipeline and returns statistics.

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

## 🎨 Design System

The application uses a comprehensive CSS variable-based design system:

- **Colors**: Primary (indigo), status colors, neutrals
- **Spacing**: Consistent spacing scale
- **Typography**: System fonts with size hierarchy
- **Shadows**: Layered shadow system
- **Transitions**: Smooth animations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- ReactFlow for the excellent flow diagram library
- FastAPI for the modern Python web framework
- VectorShift for design inspiration

## 📧 Support

For issues, questions, or contributions, please open an issue on GitHub.

---

**Built with ❤️ using React and FastAPI**

