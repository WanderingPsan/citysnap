export async function getEvents(city) { // other files can use, async just means it an wait for things
  // asks our own server function (netlify/functions/events.mjs), which holds the ticketmaster key and does the real request
  const res = await fetch(`/api/events?city=${encodeURIComponent(city)}`); // encode makes city name safe 4 urls

  // a bad status is a real failure (rate limit, server down). throwing lets the ui show a retry button
  // instead of saying "no events found" which would be a lie
  if (!res.ok) throw new Error(`Events request failed (${res.status})`);

  const data = await res.json(); // a list of { name, date, url }, already cleaned up by the server function. empty list = no events
  if (!Array.isArray(data)) throw new Error("Events answer had an unexpected shape"); // anything that isn't a list counts as a failure

  return data;
}
