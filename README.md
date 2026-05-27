# Forge — AI 3D Studio

From a sentence, a physical thing.

## Stack
- React + Vite
- Zustand (state)
- React Three Fiber + Three.js (3D viewport)
- Supabase (auth + storage)
- React Router v6
- react-hot-toast
- react-dropzone

## Pages
- `/` — Landing page
- `/login` — Sign in (email or Google OAuth via Supabase)
- `/register` — 2-step account creation
- `/dashboard` — Model library, stats, active orders
- `/studio` — AI Studio: text-to-3D, 3D viewer, refine
- `/image-to-3d` — Image upload → 3D model
- `/history` — All past generations
- `/profile` — Account info
- `/settings` — App preferences + API config

## Setup

1. Install dependencies:
```
pnpm install
```

2. Create `.env` from `.env.example`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ANTHROPIC_API_KEY=sk-ant-...
VITE_TRIPO3D_API_KEY=your-tripo3d-key
```

3. Run:
```
pnpm dev
```

## Supabase Setup
1. Create project at supabase.com
2. Authentication → Providers → Enable Google OAuth
3. Copy URL + anon key to .env
4. No storage bucket needed — models are handled via Tripo3D API

## Tripo3D Integration
Replace the mock `generateFromPrompt` and `generateFromImage` in `src/store/modelsStore.js`
with real Tripo3D API calls:
- POST /v2/openapi/task — create generation task
- GET /v2/openapi/task/{task_id} — poll for status
- Download GLB/STL from the returned URL
