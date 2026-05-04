# TaskFlow — React TODO App

A beautiful, interactive TODO application built with React featuring priority tagging, categories, filtering, sorting, and smooth animations.

## Features
- **Add tasks** with priority (High/Med/Low) and category (Work/Personal/Health/Learning)
- **Complete, edit, delete** tasks with smooth animations
- **Filter** by status or category; **sort** by recency, priority, or alphabetically
- **Search** tasks in real-time
- **Progress ring** showing completion percentage
- **Responsive** dark-themed UI built with CSS variables

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Build for Production

```bash
npm run build
```

## Deploy to GitHub Pages

```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://<username>.github.io/<repo-name>"
npm run deploy
```

## Tech Stack
- **React 18** — UI framework
- **Custom hooks** — `useTodos` for all state management
- **CSS variables** — theming and dark mode
- **CSS animations** — fade, slide, and transition effects
- **localStorage** — optional persistence

## Project Structure
```
src/
├── components/
│   ├── Header.jsx       # Stats + progress ring
│   ├── AddTodo.jsx      # Add form with priority/category
│   ├── FilterBar.jsx    # Search + filter chips + sort
│   ├── TodoList.jsx     # List container + empty state
│   └── TodoItem.jsx     # Individual task with inline edit
├── hooks/
│   └── useTodos.js      # All state logic
└── App.js               # Root component
```
