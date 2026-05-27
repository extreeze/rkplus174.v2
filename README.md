# rkplus174 cinematic site

## Deploy to Vercel

Vercel settings:

- Framework Preset: Vite
- Install Command: `npm ci`
- Build Command: `npm run build`
- Output Directory: `dist`

Local checks:

```bash
npm ci
npm run build
npm run preview
```

The `vercel.json` file keeps these settings explicit and routes all requests to `index.html` for SPA-safe navigation.
