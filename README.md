# Evolving Frontend App

A frontend application built with React and TypeScript, exploring different patterns and approaches for building modern web applications.

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Features

The application includes several features demonstrating different approaches:

- **User List**: Displays a list of users fetched from an API
- **Todo List**: Interactive todo items with completion status
- **Product Card**: Shows product details with image and description

## Technology Stack

This project uses various technologies and patterns:

- React 18 with TypeScript
- Vite for build tooling
- State management solutions including Redux Toolkit and Zustand
- Context API for theme management
- Different styling approaches: CSS Modules, styled-components, and inline styles
- Multiple data fetching methods: axios and native fetch API

## Project Structure

```
src/
  components/     # React components
  context/        # React Context providers
  services/       # API service functions
  store/          # State management stores
```

## Notes

The project is actively evolving, and different parts of the codebase may use different patterns or libraries. Some areas are still being explored to find the best approach for our use case.

When working with different parts of the application, you may notice variations in how state is managed, how data is fetched, or how styles are applied. This is part of the ongoing exploration process.

## API Endpoints

The application uses the following external APIs:

- JSONPlaceholder (users and todos)
- FakeStore API (products)

These are public APIs used for demonstration purposes.
