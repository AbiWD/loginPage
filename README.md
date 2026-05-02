# Basic Login Page

A simple login page built with React, TypeScript, and Tailwind CSS using Vite, following enterprise-level architecture patterns.

## Features

- Username and password input fields
- Form validation with error messages
- Authentication state management
- Mock API service layer
- Responsive design with Tailwind CSS
- TypeScript for type safety
- Modular component structure
- Custom hooks for form handling
- Context-based state management
- Admin and User dashboard pages
- Navigation between pages

## Project Structure

```
src/
├── components/
│   ├── LoginForm.tsx          # Login form UI component
│   └── Navigation.tsx         # Navigation component
├── hooks/
│   └── useLoginForm.ts        # Form handling logic
├── pages/
│   ├── AdminPage.tsx          # Admin dashboard page
│   └── UserPage.tsx           # User dashboard page
├── providers/
│   └── AuthProvider.tsx       # Authentication context provider
├── services/
│   └── authService.ts         # API service layer
├── types/
│   └── index.ts               # TypeScript type definitions
├── App.tsx                    # Main app component
├── index.css                  # Global styles
└── main.tsx                   # App entry point
```

## Architecture Overview

- **Components**: Pure UI components focused on presentation
- **Hooks**: Reusable logic for form handling and state management
- **Providers**: Context providers for global state (authentication)
- **Services**: API service layer for external communications
- **Pages**: Standalone page components for different views
- **Types**: Centralized type definitions for better maintainability

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5174`

## Demo Credentials

- Username: `admin`
- Password: `password`

## Available Pages

- **Login Page**: Authentication form with validation
- **User Dashboard**: User profile and activity overview
- **Admin Panel**: Administrative controls and system overview

Use the navigation bar at the top to switch between pages.

## Build for Production

```bash
npm run build
```

## Technologies Used

- React (with hooks and context)
- TypeScript
- Tailwind CSS
- Vite
- ESLint

- React
- TypeScript
- Tailwind CSS
- Vite
- ESLint
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
