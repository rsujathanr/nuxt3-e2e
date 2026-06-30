# nuxt3-e2e

A Nuxt 3 SSR application demonstrating end-to-end testing with Playwright and backend API mocking via WireMock running in Docker.

## Tech stack

| Layer | Tool |
|---|---|
| Frontend | Nuxt 3 (SSR) + TypeScript |
| Component library | [ui-lib](https://github.com/rsujathanr/ui-lib) |
| E2E tests | Playwright (Chromium) |
| API mocking | WireMock in Docker |

---

## Prerequisites

- **Node.js** 20+
- **Docker** (for WireMock)

---

## Setup

```bash
npm install
```

This installs Nuxt, Playwright, and `ui-lib` (pulled from GitHub).

Install Playwright browsers (first time only):

```bash
npx playwright install chromium
```

---

## Running the app

### 1. Start WireMock

WireMock acts as the mock backend on port 8080:

```bash
npm run wiremock:up
```

Verify it's running: `curl http://localhost:8080/__admin/health`

### 2. Start the dev server

```bash
npm run dev
```

App is available at http://localhost:3000.

### 3. Stop WireMock

```bash
npm run wiremock:down
```

---

## Running Playwright tests

Make sure WireMock is running first (`npm run wiremock:up`). Playwright will auto-start the Nuxt dev server if it isn't already running.

```bash
# Run all tests headlessly
npm run test:e2e

# Open the interactive Playwright UI
npm run test:e2e:ui
```

Screenshots and traces for failing tests are saved to `test-results/`.

---

## Project structure

```
nuxt3-e2e/
├── pages/
│   ├── index.vue          # Home page — fetches greeting from /api/hello
│   └── register.vue       # Registration form using ui-lib components
├── server/api/
│   ├── hello.get.ts       # Returns a static greeting (SSR)
│   └── user.post.ts       # Proxies POST /api/user to WireMock at :8080
├── plugins/
│   └── ui-lib.ts          # Registers ui-lib globally via app.use()
├── tests/e2e/
│   ├── home.spec.ts        # Home page tests
│   └── register.spec.ts   # Registration form tests (success + error)
├── wiremock/mappings/
│   ├── post-user-success.json   # 200 response for valid emails
│   └── post-user-error.json     # 422 response for error@test.com
├── docker-compose.yml
├── playwright.config.ts
└── nuxt.config.ts
```

---

## How WireMock mappings work

Mappings live in `wiremock/mappings/` and are loaded automatically at startup. Each JSON file defines a request matcher and a canned response.

**Success stub** (`post-user-success.json`): matches any POST to `/api/user` where the email is not `error@test.com`, returns `200 { success: true }`.

**Error stub** (`post-user-error.json`): matches POST to `/api/user` where the body contains `"email": "error@test.com"`, returns `422 { success: false, errors: { email: "Email already in use" } }`.

To add a new mapping, create a JSON file in `wiremock/mappings/` and restart WireMock (`npm run wiremock:down && npm run wiremock:up`), or POST it live to `http://localhost:8080/__admin/mappings`.

---

## How ui-lib is integrated

`ui-lib` is installed as a GitHub dependency:

```json
"ui-lib": "github:rsujathanr/ui-lib"
```

The plugin at `plugins/ui-lib.ts` registers all components globally:

```ts
import UiLib from 'ui-lib'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(UiLib)
})
```

`UiButton`, `UiInput`, and `UiSelect` are then available in any page or component without importing them.

---

## How SSR proxying works

`server/api/user.post.ts` uses h3's `proxyRequest` to forward the client POST directly to WireMock, including the request body and response status:

```ts
import { proxyRequest } from 'h3'

export default defineEventHandler((event) => {
  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:8080'
  return proxyRequest(event, `${backendUrl}/api/user`)
})
```

Set the `BACKEND_URL` environment variable to point at a real backend in staging/production.
