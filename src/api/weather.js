//  exporting so other functions can just import
export async function getWeather(city) {
  /* the browser no longer talks to openweather directly. it asks our own server function (netlify/functions/weather.mjs),
   and that function adds the api key. so the key never ships inside the page where anyone could read it.
   encoding user input( New York being turned into New%20York instead of the url breaking) */
  const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);

  // 404 = the weather service doesn't know this city. that's "nothing found", not a failure, so hand back null
  if (res.status === 404) return null;

  // any other bad status (rate limit, server down) is a real failure, throwing lets the ui show a retry button
  if (!res.ok) throw new Error(`Weather request failed (${res.status})`);

  // parsing raw data (json) into a useable js object: { name, temp, description }
  const data = await res.json();

  // double check the answer has the shape we expect, so the card never shows something like "NaN°F"
  if (typeof data?.temp !== "number") throw new Error("Weather answer had an unexpected shape");

  return data;
}
