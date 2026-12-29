/* runs on netlify's server so the ticketmaster key never reaches the browser.
   the browser asks /api/events?city=Newark and gets back a short list of { name, date, url } */
export default async (req) => {
  const city = new URL(req.url).searchParams.get("city")?.trim(); // reads ?city=... from the address
  if (!city) return Response.json({ error: "Missing city" }, { status: 400 });

  const key = process.env.TM_KEY ?? process.env.VITE_TM_KEY; // saved on netlify, not in the code
  if (!key) return Response.json({ error: "Events key is not set on the server" }, { status: 500 });

  // size = 3 limits it to 3 events
  const url = `https://app.ticketmaster.com/discovery/v2/events.json?city=${encodeURIComponent(city)}&size=3&apikey=${key}`;

  let res;
  try {
    res = await fetch(url);
  } catch {
    return Response.json({ error: "Could not reach the events service" }, { status: 502 });
  }
  if (!res.ok) return Response.json({ error: "Events service failed" }, { status: 502 }); // bad key, rate limit, service down

  const data = await res.json();
  // takes each event and pulls the data we want: name, date, and link, with safeguards if data is missing
  const events = (data?._embedded?.events ?? []).map((ev) => ({
    name: ev?.name ?? "Untitled Event",
    date: ev?.dates?.start?.localDate ?? "TBD",
    url: ev?.url ?? "#",
  }));

  return Response.json(events, { headers: { "cache-control": "public, max-age=300" } });
};
