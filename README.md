# HexaMind UI

A hex-grid interface for Human–AI co-thinking.

## Purpose
Provide a structured cognitive workspace using modular hex modes.

## What This Is
• A thinking interface
• A reusable interaction pattern
• A product foundation

## What This Is Not
• A chat app
• A design system
• A multi-agent platform

## How to Run

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```bash
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

Get your API key from [OpenAI](https://platform.openai.com/api-keys).

### Development

Run both the frontend and backend servers:
```bash
npm run dev:all
```

Or run them separately in two terminals:
```bash
# Terminal 1 - Backend server
npm run server

# Terminal 2 - Frontend dev server
npm run dev
```

The frontend will be available at `http://localhost:5173` and the API server at `http://localhost:3001`.
