# Lab 1.0

## Overview

Lab 1.0 is a foundational React project built using **React + Vite**.  

The goal of this lab is to understand how a modern React application is structured, rendered, and developed using a fast build tool with hot module replacement (HMR).

This project focuses on:

- React component structure
- JSX syntax
- File organization
- Separation of concerns
- Development workflow using Vite

---

## React + Vite Setup

This project uses the official **React + Vite** template.

Vite provides:
- Fast development server
- Hot Module Replacement (HMR)
- Optimized production builds
- Minimal configuration

Currently, two official React plugins are available for Vite:

- **@vitejs/plugin-react**  
  Uses Babel (or oxc with rolldown-vite) for Fast Refresh.

- **@vitejs/plugin-react-swc**  
  Uses SWC for Fast Refresh.

These plugins enable instant updates in the browser during development without full reloads.

---

## React Compiler

The React Compiler is not enabled in this template due to its impact on development and build performance.

If needed, it can be added following the official React documentation:
https://react.dev/learn/react-compiler/installation

---

## ESLint Configuration

This template includes basic ESLint rules for code consistency and quality.

For production-level applications, it is recommended to:

- Use TypeScript
- Enable type-aware lint rules
- Integrate `typescript-eslint`

The official TypeScript template can be found here:
https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts

---

## Architecture Decisions

### 1. Component-Based Structure

The application is structured using React components to separate UI sections logically.

Benefits:
- Improved readability
- Reusable components
- Scalable architecture
- Clear separation of responsibilities

---

### 2. App.jsx as Root Component

`App.jsx` serves as the main layout container.

Responsibilities:
- Renders child components
- Defines overall structure
- Acts as the primary UI entry point

---

### 3. External CSS Styling

Styling is handled through external CSS files instead of inline styles.

Why:
- Cleaner JSX
- Separation of design from logic
- Easier global updates
- Improved maintainability

---
