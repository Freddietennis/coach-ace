# Production source recovery — 2026-12-26

This branch preserves a read-only snapshot of the live Coach Freddie Production page, separately from the recovered GitHub project source.

## Live deployment
- Production domain: https://coach-freddie.vercel.app
- Deployment ID: dpl_wtwgtX9LH4STCPgoZvMvHnMCoTht
- Production status at recovery: READY
- Snapshot method: fetched the live root page over HTTPS and verified its HTML title and document prefix.
- Snapshot file: `production-recovery-2026-12-26/index.html`

## Important scope note
This is the exact HTML response served by the live Production root at the time of capture. It is a deployed-page snapshot, not proof that it is byte-for-byte identical to Vercel's underlying `src/index.html` source file.

The Production deployment's source tree also lists `src/api/chat.js`. Vercel's connected file-content endpoint truncates that file before its complete contents can be retrieved. The backend shown in the recovered `coach-freddie-unified-app` branch differs from the visible beginning of the Production backend, so it is intentionally not substituted here.

## Preserved project source
The original `coach-freddie-unified-app` branch remains unchanged and contains:
- `api/chat.js`
- `index.html`
- `coach-freddie-engine.js`
- `coach-freddie-workspace.js`

## Safety
No Production deployment, alias, environment variable, API key, or project setting was changed during this recovery. Do not deploy this recovery branch without reviewing the Production backend and explicitly approving a release.
