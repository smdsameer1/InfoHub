# InfoHub - Full Deployable Project (Vercel)

This project is a small SPA built with React (Vite) and serverless API routes suitable for Vercel deployments.

Structure:
- api/*  -> serverless endpoints (weather, currency, quote)
- client/ -> Vite React app (build target)

Deploy (quick):
1. Push this folder to GitHub.
2. Import the repo into Vercel (https://vercel.com/new).
3. Vercel will build client and serverless functions using vercel.json.

Optional (real data):
- Add `WEATHER_KEY` environment variable on Vercel and uncomment the axios call in api/weather.js
