# Prototype 2: Conversational AI Interface

## Design Dimension
**Interaction Paradigm**: Conversational AI / Chatbot Interface
**Tech Stack**: Node.js + Express + Vanilla JavaScript

## Features
- Natural language query processing
- Pattern-matched responses for team questions
- Real-time chat interface
- Quick action buttons for common queries
- Typing indicators for better UX

## Setup
```bash
npm install
npm run dev
```

Visit: http://localhost:5002

## Test Plan
1. Ask "Who is best for backend work?" - should recommend Alice
2. Ask "Who's available?" - should list available team members
3. Ask "Show team performance" - should display all scores
4. Test quick action buttons
5. Try unknown queries - should provide helpful fallback
6. Test typing indicators appear and disappear correctly
