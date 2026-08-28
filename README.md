# DigitalPylot

DigitalPylot is a responsive vehicle sales dashboard built with React, Vite, Tailwind CSS, and Recharts.

## Features

- Responsive dashboard layout
- Collapsible navigation sidebar
- Sales summary statistics
- Best-selling products overview
- Recent transactions table
- Responsive mobile transaction cards
- Sales analytics area chart
- Interactive sales-by-country map
- Country sales tooltips and selection
- Status badges for transaction states
- Reusable UI components and panels

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Recharts
- React Simple Maps
- D3 Geo
- Lucide React
- World Atlas
- ESLint

## Requirements

- Node.js 18 or newer
- npm

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm 10+

Check your installed versions with:

```bash
node --version
npm --version
```

### Installation

Clone the repository, move into the project directory, and install the dependencies:

```bash
git clone <repository-url>
cd digitalPylot
npm install
```

### Run Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal, usually `http://localhost:5173`.

Vite enables hot module replacement, so changes to the source files appear in the browser automatically.

## Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starts the local Vite development server |
| `npm run build`   | Builds the application for production    |
| `npm run preview` | Serves the production build locally      |
| `npm run lint`    | Runs ESLint across the project           |

## Production Build

Create an optimized production build:

```bash
npm run build
```

The generated files are written to the `dist/` directory. Preview the build locally with:

```bash
npm run preview
```

## Project Structure

```text
src/
├── App.jsx                 # Main dashboard and local dashboard data
├── main.jsx                # React application entry point
├── index.css               # Tailwind imports and theme variables
├── App.css                 # Application styles
├── assets/                 # Static application assets
├── components/
│   ├── dashboard/          # Dashboard cards, charts, and map
│   ├── layout/             # Navbar and responsive sidebar
│   └── ui/                 # Reusable interface components
└── lib/
	└── utils.js            # Shared utility functions
```

## Dashboard Data

The dashboard currently uses local sample data declared in `src/App.jsx`:

- Best-selling vehicles
- Recent transactions
- Monthly sales analytics
- Sales by country

To connect the dashboard to a backend, replace these sample arrays with API requests or pass fetched data into the dashboard components.

## Configuration

The project uses the `@` path alias for imports from `src`:

```js
import Navbar from "@/components/layout/Navbar";
```

No environment variables are currently required to run the application.

## Deployment

The application can be deployed to Vercel or another static hosting provider using the standard Vite settings:

1. Set the build command to `npm run build`.
2. Set the output directory to `dist`.
3. Use the installed Node.js version supported by the project.

## Live Demo

Visit the live site: [digitalpylot.vercel.app](https://digitalpylot.vercel.app/)
