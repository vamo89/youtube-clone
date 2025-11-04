# YouTube Clone

Modern YouTube-inspired UI built with React, Vite, Tailwind, and TypeScript.

## Available scripts

- `yarn dev` – start the Vite dev server (requires a `.env` file in the project root).
- `yarn build` – type-check and create a production build.
- `yarn lint` – run ESLint across the project.
- `yarn lint:fix` – apply automatic ESLint fixes where possible.
- `yarn preview` – preview the production build locally.
- `yarn format` – format source files with Prettier.
- `yarn format:check` – verify formatting without modifying files.
- `yarn test` – run the Vitest unit test suite once.
- `yarn test:watch` – watch mode for Vitest.
- `yarn test:e2e` – execute the Playwright end-to-end suite (the dev server is launched automatically).
- `yarn test:e2e:headed` – run Playwright in headed mode for debugging.
- `yarn storybook` – launch Storybook on port 6006.
- `yarn storybook:build` – produce a static Storybook build under `storybook-static`.

## Test and Storybook setup

1. Install dependencies after pulling the latest `package.json` changes: `yarn install`.
2. (First time only) install Playwright browsers: `yarn playwright install --with-deps`.
3. Run `yarn test` for unit tests or `yarn test:e2e` for browser flows.
4. Explore UI components in isolation with `yarn storybook`.

Vitest is configured with Testing Library and jsdom. Playwright uses the Vite dev server as its web server (see `playwright.config.ts`). Storybook is powered by the React Vite framework and loads Tailwind styles globally for faithful component rendering.

## Environment variables

Create a `.env` file in the project root with `VITE_YOUTUBE_API_KEY`. It needs Youtube v3 permission.
Running `yarn dev` checks for the file before launching Vite and prints a clear message if it’s missing.

## YouTube API usage

- `videos` (Data API v3) fetches the daily "Most Popular" catalog and augments search results with snippet/statistics data.
- `channels` (Data API v3) provides channel thumbnails associated with each video.
- `search` (Data API v3) powers keyword lookups before hydrating the full video metadata.

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS for styling
- Vitest + Testing Library for unit/integration tests
- Playwright for browser automation
- Storybook for component-driven development
