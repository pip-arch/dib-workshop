# Deep AI Researcher

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

A powerful AI-powered research assistant that automates the discovery, analysis, and synthesis of information from multiple sources.

## Features

- **Multi-stage Research Pipeline**: Query analysis, information retrieval, and knowledge synthesis
- **Web Search Integration**: Retrieves information from the web
- **OpenRouter Integration**: Flexible access to multiple LLM providers
- **Interactive UI**: Clean, responsive interface for submitting research queries and viewing results
- **Source Citations**: All information is properly sourced and cited

## Project Structure

```
├── src/                # Backend code
│   ├── api/            # API endpoints and routers
│   ├── core/           # Core business logic
│   │   ├── research_pipeline.py   # Multi-stage research pipeline
│   │   ├── openrouter_client.py   # Client for OpenRouter API
│   │   ├── web_search.py          # Web search integration
│   ├── ui/             # Frontend code (Next.js)
│       ├── src/
│           ├── components/  # React components
│           ├── lib/         # Utility functions and API client
│           ├── app/         # Next.js app structure
├── memory-bank/        # Project documentation
├── venv/               # Python virtual environment
└── .env                # Environment variables (not committed)
```

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Create and activate a Python virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install fastapi uvicorn httpx python-dotenv beautifulsoup4 requests
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env to add your OpenRouter API key
   ```

4. Run the FastAPI server:
   ```bash
   uvicorn src.main:app --reload --port 8080
   ```

### Frontend Setup

1. Navigate to the UI directory:
   ```bash
   cd src/ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `GET /health`: Health check endpoint
- `POST /api/v1/llm/query`: Direct LLM query
- `POST /api/v1/research`: Full research pipeline

## Development

### Backend Development

- Add new API endpoints in `src/api/` directory
- Core logic goes in `src/core/` directory
- Follow PEP 8 style guidelines and use type hints

### Frontend Development

- Follow the component structure in `src/ui/src/components/`
- Use TailwindCSS for styling
- API client is in `src/ui/src/lib/api.ts`

## License

This project is licensed under the MIT License - see the LICENSE file for details. 