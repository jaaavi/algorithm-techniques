# AlgoPath — Interactive Algorithm Learning Platform

A full-stack web application for learning algorithms and data structures through interactive lessons, guided problem-solving, step-by-step visualizations, and adaptive quiz systems.

<p align="center">
  <a href="https://algorithm-techniques.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/🚀%20Live%20Demo-algorithm--techniques.vercel.app-6366f1?style=for-the-badge&logoColor=white" alt="Live Demo" />
  </a>
</p>

---

## Overview

AlgoPath is designed around one idea: **understanding algorithms, not just memorizing them**. Each module combines theory, worked problems, interactive visualizers, and flashcards into a cohesive learning flow — with persistent progress tracking across sessions.

The platform covers 10 modules spanning:

| # | Topic |
|---|-------|
| 1 | AVL Trees — self-balancing BSTs, rotations |
| 2 | Priority Queues & Binary Heaps |
| 3 | Heapsort & Indexed Priority Queues |
| 4 | Undirected Graphs — DFS, BFS, connected components |
| 5 | Directed Graphs — topological sort, cycle detection |
| 6 | Disjoint Sets & Minimum Spanning Trees (Kruskal, Prim) |
| 7 | Shortest Paths — Dijkstra on weighted digraphs |
| 8 | Greedy Algorithms — activity selection, fractional knapsack |
| 9 | Advanced Greedy — scheduling, task planning |
| 10 | Dynamic Programming — coin change, matrix paths |

---

## Features

### Lessons
- Structured HTML lessons per module with diagrams and code examples
- Section-by-section progress tracking with checkboxes
- Lazy-loaded JSON theory extracted from source PDFs

### Problem Training
- Guided problems with difficulty ratings (1–5)
- Expandable cards: statement, input/output spec, examples
- Progressive disclosure: key insight → hints → solution code → common mistakes
- Mark problems as solved with persistent state

### Quiz System
- **Training mode**: immediate per-question feedback
- **Exam mode**: full session, results revealed at the end
- Filter by module or practice only failed questions
- Session history with accuracy stats and timestamps
- Smart repetition: questions weighted by past failure rate

### Flashcards
- Spaced-repetition-style flashcard review per module
- Known / unknown tracking with per-module counters

### Visualizers
- **AVL Tree**: live insert/delete with rotation animations
- **Binary Heap**: swim/sink operations step by step
- **Graph**: BFS / DFS traversal with node state coloring
- Step controls (prev / next / auto-play) with textual explanations

### Statistics Dashboard
- Global completion percentage across all modules
- Per-module breakdown: PDFs read, problems solved, sections done, flashcards learned
- Test accuracy trends across sessions

### 30-Day Study Plan
- Pre-built daily plan covering all 10 modules
- Checklist-based interface with priority tagging

---

## Architecture

```
algopath/
├── app/                    # Next.js 14 app router
│   ├── api/                # API routes (problems, tests, semana data)
│   ├── lecciones/          # Lesson pages (list + detail)
│   ├── problemas/          # Problems browser
│   ├── tests/              # Quiz system
│   ├── flashcards/         # Flashcard review
│   ├── stats/              # Progress dashboard
│   └── plan/               # 30-day study plan
├── components/
│   ├── ui/                 # Reusable primitives (Card, Badge, Button, ProgressBar)
│   ├── visualizers/        # Algorithm visualizers (AVL, Heap, Graph)
│   └── Header.tsx          # Global navigation
├── data/
│   ├── curriculum.ts       # Module definitions (topics, PDFs, flashcards)
│   ├── lecciones.ts        # Lesson HTML content per module
│   └── practica.ts         # Practice section HTML
├── lib/
│   └── algorithms/         # Core algorithm implementations (avl.ts, heap.ts, graph.ts)
├── store/
│   ├── useStore.ts         # Progress state (Zustand + localStorage)
│   └── useTestStore.ts     # Quiz history and session state
├── hooks/
│   ├── useSemanaData.ts    # Fetches JSON theory/problems per module
│   ├── useStepRunner.ts    # Step-by-step visualizer controller
│   └── useTests.ts         # Loads and merges quiz questions
├── types/                  # TypeScript interfaces
├── json/                   # Quiz question JSONs (theory quizzes)
├── problems-json/          # Structured problem data (94 problems)
├── semana-json/            # Per-module theory and problem JSONs
└── generated_tests/        # Auto-generated test questions from quiz screenshots
```

### Content pipeline

Source material (PDFs, quiz screenshots) → OCR extraction scripts → structured JSON → served via API routes → rendered in the UI.

- `extract.js` — parses PDF problem sets into `problems-json/`
- `extract-tests.js` — parses quiz screenshots into `generated_tests/`
- All content is JSON; no database required

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To process new content from PDFs or screenshots:

```bash
# Extract theory and problems from a specific module
node extract.js --semana <N>

# Extract quiz questions from screenshots
node extract-tests.js
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand (persisted to localStorage) |
| Animation | Framer Motion |
| Icons | Lucide React |
| Content | JSON (static files + API routes) |

---

## Design Philosophy

**Learn by doing, not by reading.** Each module pushes you through theory → problems → self-testing. The visualizers make abstract operations (AVL rotations, heap rebalancing, Dijkstra relaxation) concrete and pausable.

**No backend required.** All content lives in JSON files. Progress is stored in `localStorage`. The app works offline after the first load.

**Structured repetition.** The quiz system surfaces questions you've failed before. Flashcards track known/unknown counts. The stats page shows exactly where gaps exist.

---

## Roadmap

- [ ] More algorithm visualizers (Kruskal MST, Dijkstra animation)
- [ ] AI-generated problem hints via Claude API
- [ ] User-defined problem sets (import custom JSON)
- [ ] Leaderboard / streak system
- [ ] Export progress report as PDF
- [ ] Dark mode polish for visualizers

---

## License

MIT
# algorithm-techniques
