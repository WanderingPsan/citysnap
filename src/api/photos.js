export async function getPhotos(city) {
  // asks our own server function (netlify/functions/photos.mjs), which holds the unsplash key and does the real request
  const res = await fetch(`/api/photos?city=${encodeURIComponent(city)}`); // encodeuricomponent safeguards the url
  if (!res.ok) {
    // a bad status is a real failure (rate limitation etc). throwing lets the ui show a retry button
    // instead of saying "no photos found" which would be a lie
    throw new Error(`Photos request failed (${res.status})`);
  }

  const data = await res.json(); // a plain list of image links, already trimmed down by the server function. empty list = no photos
  if (!Array.isArray(data)) throw new Error("Photos answer had an unexpected shape"); // anything that isn't a list counts as a failure

  return data;
}
