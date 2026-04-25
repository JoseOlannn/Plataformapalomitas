# Frontend & React Best Practices Skill

## Core Principles
- Use React with functional components and React Hooks.
- Avoid class components.
- Write concise, readable, and declarative code.

## Component Structure
- Keep components small and focused on a single responsibility.
- Place logic in custom hooks when it becomes too complex for the component body.
- Extract reusable UI pieces into separate components in a `shared/` or `ui/` folder.
- Use explicit prop types or TypeScript (if applicable) for component properties.

## State Management
- Use local state (`useState`, `useReducer`) for UI-specific state.
- Use global state management (e.g., Redux Toolkit) only for state that needs to be shared across multiple disparate components.
- Colocate state as close to where it's needed as possible ("Lifting state up" when necessary).
- Never mutate state directly; always use the setter function or tools like Redux Toolkit's Immer integration.

## Styling and Aesthetics
- Favor modern, responsive design with a premium feel.
- Use CSS Variables (`var(--name)`) for theming, consistent colors, and dark mode support.
- Add micro-animations (e.g., hover effects, active states) and smooth transitions for interactive elements to improve UX.
- Use semantic HTML tags (`<header>`, `<main>`, `<nav>`, `<section>`) instead of nested `<div>`s where possible.

## Performance & SEO
- Avoid unnecessary re-renders. Use `useMemo` and `useCallback` appropriately.
- Lazy load routes and large components using `React.lazy` and `Suspense` when the app grows.
- Use proper Title Tags and Meta descriptions for routes if using tools like React Helmet or Next.js.
- Ensure all interactive elements are accessible and have unique descriptive IDs.

## Naming Conventions
- Use PascalCase for React component files (e.g., `CheckoutModal.jsx`).
- Use camelCase for logic/hook files (e.g., `useAuth.js`, `cartSlice.js`).
- Prefix boolean variables with `is`, `has`, `should` (e.g., `isOpen`, `hasItems`).
