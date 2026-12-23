# To-Do List

A clean, interactive To-Do List web application built with React and Vite. This project was created as a hands-on exercise to refresh and practice core React.js concepts, including functional components, state management with hooks, controlled forms, conditional rendering, and client-side persistence.

## Features

- **Add Tasks:** Create new tasks using a controlled input form (prevents empty or whitespace-only entries).
- **Complete & Uncomplete Tasks:** Toggle task completion status with checkboxes, visually indicated with strikethrough text.
- **Inline Editing:** Edit existing task descriptions directly in the list with **Save** and **Cancel** controls.
- **Delete Tasks:** Remove tasks individually from the list.
- **Task Filtering:** Filter tasks by **All**, **Active**, or **Completed** views.
- **Task Statistics:** Live counters displaying **Total**, **Completed**, and **Active** task counts.
- **Persistent Storage:** Automatically saves tasks to the browser's `localStorage` so your list persists across page reloads (initializes with starter tasks if none are saved).
- **Empty State Handling:** Displays a friendly message when no tasks match the active filter.

## Technologies Used

- **React 19** (`react`, `react-dom`) — Functional components, `useState`, and `useEffect` hooks
- **Vite 8** (`vite`, `@vitejs/plugin-react`) — Development server and production build tool
- **JavaScript (ES Modules)** & **JSX**
- **CSS3** — Custom component and layout styling
- **Browser `localStorage`** — Client-side data persistence
- **ESLint** — Code quality and React Hooks linting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (included with Node.js)

### Setup & Run

1. **Navigate to the project directory:**

   ```bash
   cd todo-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the local URL printed in your terminal (typically `http://localhost:5173`) to view the application in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Bundles the application for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

## Project Structure

```text
todo-app/
├── public/
├── src/
│   ├── App.css        # Application styles
│   ├── App.jsx        # Root component
│   ├── Header.jsx     # Page header component
│   ├── TaskList.jsx   # Task state, filtering, CRUD, and localStorage logic
│   ├── index.css      # Global styles
│   └── main.jsx       # React entry point
├── eslint.config.js   # ESLint configuration
├── index.html         # HTML entry template
└── package.json       # Project metadata and scripts
```
