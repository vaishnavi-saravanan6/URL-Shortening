# Linkly URL shortener

A responsive React and Vite frontend for the existing Spring Boot URL shortener. It sends the original URL as a raw `text/plain` body, then keeps a small recent-links list in this browser's `localStorage`.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- The Spring Boot backend running on `http://localhost:6060`

## Run locally

1. Start the existing backend from its project folder:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

2. In this frontend folder, install dependencies and start Vite:

   ```powershell
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite (normally `http://localhost:5173`).

Vite proxies `/backend/*` to `http://localhost:6060/*` during development. This avoids browser CORS restrictions without changing the Spring Boot backend. The frontend calls `POST /short` with `Content-Type: text/plain`; opening a short link navigates directly to the backend redirect URL in a new tab.

## Checks

```powershell
npm run build
npm run lint
```

The dashboard's session count resets on refresh. Its recent-links history is stored only in this browser and is not database-wide analytics.

For a production deployment outside Vite's development server, configure the hosting server to proxy `/backend` to the backend, or set `VITE_API_BASE_URL` to a backend origin that permits the deployed frontend's CORS origin.
