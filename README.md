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
React - Vite - Tailwind CSS - React Router - Fetch API - Netlify Functions

## Demo
![CitySnap demo: search a city, see its weather, photos, Wikipedia summary and events, then switch to dark mode](docs/demo.gif)

## How the API keys stay private
The browser never talks to OpenWeather, Unsplash or Ticketmaster directly. It asks small server
functions in `netlify/functions/` (`/api/weather`, `/api/photos`, `/api/events`). Those functions add
the API key on the server and send back only the data the page needs, so the keys never ship inside
the page. Wikipedia needs no key, so the browser calls it directly.

The functions read these environment variables, saved in the Netlify project settings:

```
WEATHER_KEY     OpenWeather key
UNSPLASH_KEY    Unsplash access key
TM_KEY          Ticketmaster key
```

(The older names `VITE_WEATHER_KEY`, `VITE_UNSPLASH_KEY` and `VITE_TM_KEY` still work.)

## Dev
The server functions need the Netlify CLI to run locally:

```bash
npm install
npm install -g netlify-cli   # one time
netlify link                 # one time, connects this folder to the Netlify project
netlify dev                  # runs the app and the server functions together
```

`npm run dev` still starts the app by itself, but weather, photos and events will show
"Couldn't load" because the server functions aren't running.

## Deploy
Hosted on Netlify, which rebuilds the site on every push to `main`. `public/_redirects` does two things:
it routes `/api/*` to the server functions, and it sends every other address to `index.html` so that
refreshing or sharing a city link (like `/city/Tokyo`) works instead of showing a 404.

