# Project Overview

This is a Nuxt.js v3 boilerplate for building design-forward content sites. It uses the `@nuxt/content` module for content management and follows a structured approach by keeping all application code within the `src/` directory.

## Key Technologies

*   **Framework:** Nuxt.js 3
*   **Content:** @nuxt/content v2
*   **Styling:** PostCSS with a layered CSS architecture
*   **Testing:** Vitest
*   **Linting:** ESLint

## Project Structure

The repository is organized to separate application code from governance and documentation assets.

*   `src/`: Contains all the Nuxt application code.
    *   `components/`: Vue components.
    *   `composables/`: Reusable Vue composables.
    *   `content/`: Markdown and other content files for `@nuxt/content`.
    *   `layouts/`: Vue layouts for different page structures.
    *   `pages/`: File-based routing for the application.
    *   `public/`: Static assets, including a layered CSS structure.
    *   `server/`: API routes powered by Nitro.
    *   `tests/`: Vitest unit and integration tests.
*   `specs/`: Project planning and governance documents.
*   `package.json`: Defines project dependencies and scripts.
*   `nuxt.config.ts`: Main Nuxt.js configuration file.
*   `content.config.ts`: Configuration for `@nuxt/content` collections.

## Building and Running

### Installation

```bash
npm install
```

### Development

To run the development server with hot module replacement (HMR):

```bash
npm run dev
```

### Build

To build the application for production:

```bash
npm run build
```

### Preview

To preview the production build locally:

```bash
npm run preview
```

### Testing

To run the test suite with coverage reporting:

```bash
npx vitest run --coverage
```

### Linting

To lint the application code:

```bash
npx eslint src --ext .ts,.vue
```

## Development Conventions

*   All application code resides within the `src/` directory.
*   Content is managed through Markdown files in `src/content/` and defined as collections in `content.config.ts`.
*   Styling is organized in a layered architecture under `src/public/css/`.
*   Tests are located in the `src/tests/` directory and should mirror the source code structure.
