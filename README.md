# CitySnap

Live: https://thecitysnap.netlify.app/

A React + Vite app styled with Tailwind that shows:
- Current weather (OpenWeather)
- Photo gallery (Unsplash)
- City summary (Wikipedia)
- Local events (Ticketmaster)
- Recent searches
- Dark/Light theme toggle 

Each section loads on its own. If one API is slow or down, the others still show,
and the broken one gets a "Try again" button.

Note: the headlines section used to come from Reddit. Reddit closed anonymous API access in 2026,
so that section now shows a short Wikipedia summary of the city instead.

## Tech Stack
React - Vite - Tailwind CSS - React Router - Fetch API

## Demo
![image](https://files.catbox.moe/j0mhfo.gif)

## Dev
```bash
npm install
npm run dev
```

The app reads three API keys from a `.env` file in the project root:

```
VITE_WEATHER_KEY=your OpenWeather key
VITE_UNSPLASH_KEY=your Unsplash access key
VITE_TM_KEY=your Ticketmaster key
```

## Deploy
Hosted on Netlify. `public/_redirects` sends every address to `index.html` so that
refreshing or sharing a city link (like `/city/Tokyo`) works instead of showing a 404.

