# Next Dev Portfolio Template

## Project Overview
Next Dev Portfolio Template (`next-dev-portfolio-template`) is a modern developer portfolio template built with the latest web technologies. It leverages **Next.js 16 (App Router)** and **React 19**, providing a high-performance and developer-friendly environment. Styling is handled via **Tailwind CSS 4**, and the project is fully typed with **TypeScript**.

### Key Technologies
- **Framework:** Next.js 16.2.9 (App Router)
- **Library:** React 19.2.4
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript
- **Fonts:** Geist & Geist Mono (via `next/font`)

> [!IMPORTANT]
> This project uses a version of Next.js that may contain breaking changes compared to standard training data. Always refer to the local documentation in `node_modules/next/dist/docs/` if available, and heed deprecation notices.

## Building and Running

| Task | Command | Description |
| :--- | :--- | :--- |
| **Development** | `npm run dev` | Starts the development server at `http://localhost:3000`. |
| **Build** | `npm run build` | Compiles the application for production. |
| **Production** | `npm run start` | Starts the compiled application in production mode. |
| **Linting** | `npm run lint` | Runs ESLint to check for code quality and style issues. |

## Project Structure
- `app/`: Contains the App Router routes, layouts, and styles.
  - `layout.tsx`: Root layout defining the HTML structure and global fonts.
  - `page.tsx`: The main landing page component.
  - `globals.css`: Global CSS and Tailwind directives.
- `public/`: Static assets like images and SVGs.
- `next.config.ts`: Next.js configuration.
- `package.json`: Project dependencies and scripts.

## Development Conventions
- **App Router:** Follow the Next.js App Router conventions for routing and data fetching.
- **Styling:** Use Tailwind CSS 4 utility classes for styling. Prefer the `zinc` color palette for a modern, neutral look.
- **Type Safety:** Ensure all new components and functions are properly typed using TypeScript.
- **Components:** Organize reusable UI components (if any are added) in a `components/` directory.
