/* this file runs on netlify's server, NOT in the visitor's browser.
   that's the whole point: the api key lives here, so nobody can read it by opening dev tools.
   the browser asks /api/weather?city=Tokyo, this function asks openweather (with the key) and passes the answer back */
export default async (req) => {
  const city = new URL(req.url).searchParams.get("city")?.trim(); // reads ?city=... from the address
  if (!city) return Response.json({ error: "Missing city" }, { status: 400 });

  // the key comes from the environment variables saved on netlify (never from the code or the browser)
  const key = process.env.WEATHER_KEY ?? process.env.VITE_WEATHER_KEY;
  if (!key) return Response.json({ error: "Weather key is not set on the server" }, { status: 500 });

  // encodeURIComponent keeps names like "New York" from breaking the url
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=imperial&appid=${key}`;

  let res;
  try {
    res = await fetch(url);
  } catch {
    return Response.json({ error: "Could not reach the weather service" }, { status: 502 }); // 502 = the service behind us failed
  }

  if (res.status === 404) return Response.json({ error: "City not found" }, { status: 404 }); // openweather doesn't know this city
  if (!res.ok) return Response.json({ error: "Weather service failed" }, { status: 502 });

  const data = await res.json();
  if (typeof data?.main?.temp !== "number") {
    return Response.json({ error: "Weather service sent an unexpected answer" }, { status: 502 });
  }

  // only send back the three things the page shows, in one simple shape
  return Response.json(
    {
      name: data.name ?? city,
      temp: data.main.temp,
      description: data.weather?.[0]?.description ?? "",
    },
    { headers: { "cache-control": "public, max-age=300" } } // browsers may reuse this answer for 5 minutes
  );
};
