# Repository instructions

## Development

- This is a single Create React App package; install the lockfile with `npm ci`.
- Run `npm start` for the local app at `http://localhost:3000`.
- Run `npm run build` for the production verification; output is written to the ignored `build/` directory.
- Run `npm run test:ci` for the non-interactive Jest/React Testing Library suite.
- Run `npm run test:e2e` for headless Chromium end-to-end tests; Playwright starts CRA automatically and the tests mock PokeAPI.
- Run `npm run test:e2e:ui` to debug E2E tests in Playwright UI mode.
- There is no separate lint or typecheck script; `react-scripts` owns the project tooling.

## Code structure

- `src/index.js` is the React entrypoint and renders `App` under `React.StrictMode`.
- `src/App.js` owns the search form and loading/error/empty display; reusable UI is under `src/components/`.
- `src/hooks/useFetch.jsx` is the data boundary: it calls `https://pokeapi.co/api/v2/pokemon/{name-or-id}` with Axios and maps the response into the card-shaped object consumed by `Pokemon`.
- Searches are lowercased in `App.js`, and the API is called directly from the browser; there is no backend or local environment configuration.
- Unit/component tests live beside source files as `*.test.js`/`*.test.jsx`; E2E tests live in `e2e/` and use Playwright route mocks instead of the live API.
