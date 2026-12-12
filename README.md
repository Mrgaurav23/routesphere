# RouteSphere – Simple Frontend + Backend CRUD Prototype

## Run locally
1. Install Node.js 18 or newer.
2. Extract this ZIP and open `RouteSphere_Prototype` in VS Code.
3. Run `npm install`, then `npm run dev`.
4. Open http://localhost:3000.

## Modules
Dashboard, Shipments, Fleet, Drivers, Warehouse, Route Planning, GPS Events, Dispatch, Delivery Proof, Maintenance, Notifications.

## API
- GET/POST `/api/{module}`
- GET/PUT/DELETE `/api/{module}/{id}`
- GET `/api/dashboard`

Frontend uses fetch() to call Next.js API Route Handlers. Module records support create, read, update, delete and client-side search.

## Prototype limitations
This is a simplified local prototype based on the RouteSphere assessment brief, not the complete 15-assessment solution. Data is held in memory and may reset when the server process restarts. GPS data is simulated; route distance and ETA are sample/manual values; notifications are mock records; delivery proof is text metadata, not uploaded evidence. No live maps/GPS integration, real-time tracking, customer tracking portal, driver mobile app, PostgreSQL, Express, FastAPI, Redis/job queue, authentication/RBAC, tenant isolation, Docker, CI/CD, deployment, production monitoring or complete automated test suite is included. Use synthetic demo data only.
