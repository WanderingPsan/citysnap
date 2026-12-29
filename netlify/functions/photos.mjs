/* runs on netlify's server so the unsplash key never reaches the browser.
   the browser asks /api/photos?city=Tokyo and gets back a plain list of image links */
export default async (req) => {
  const city = new URL(req.url).searchParams.get("city")?.trim(); // reads ?city=... from the address
  if (!city) return Response.json({ error: "Missing city" }, { status: 400 });

  const key = process.env.UNSPLASH_KEY ?? process.env.VITE_UNSPLASH_KEY; // saved on netlify, not in the code
  if (!key) return Response.json({ error: "Photo key is not set on the server" }, { status: 500 });

  // orientation set to landscape and limiting results to 6 at most
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(city)}&orientation=landscape&per_page=6&client_id=${key}`;

  let res;
  try {
    res = await fetch(url);
  } catch {
    return Response.json({ error: "Could not reach the photo service" }, { status: 502 });
  }
  if (!res.ok) return Response.json({ error: "Photo service failed" }, { status: 502 }); // bad key, rate limit, service down

  const data = await res.json();
  // keep only the small image link for each photo. an empty list just means no photos for this city
  const photos = (data?.results ?? []).map((pic) => pic?.urls?.small).filter(Boolean);

  return Response.json(photos, { headers: { "cache-control": "public, max-age=300" } });
};
