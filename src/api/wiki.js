// words that show up in wikipedia's one line description when the article is about a place
const PLACE_WORDS =
  /\b(city|town|capital|village|municipality|borough|metropolis|commune|settlement|suburb|district|township|county seat)\b/i;

// cuts the intro down to a few sentences so the card stays small
function shorten(text, max = 420) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max);
  const lastStop = cut.lastIndexOf(". ");
  // end on a full sentence when there is one, otherwise end on a whole word
  if (lastStop > 150) return cut.slice(0, lastStop + 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/* asks wikipedia for a short "about this city" blurb.
   wikipedia needs no api key and lets browsers call it directly, which is why this one
   doesn't need a proxy in the middle like the old reddit version did.
   returns { title, description, summary, url } or null when there's no article */
export async function getCityInfo(city) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    origin: "*", // tells wikipedia this is an anonymous browser request so it allows it (cors)
    generator: "search", // search first, because "Newark" or "Portland" can mean many places
    gsrsearch: city,
    gsrlimit: "5",
    gsrnamespace: "0", // 0 = real articles only
    prop: "extracts|description|info|pageprops",
    exintro: "1", // only the intro of each article
    explaintext: "1", // plain text instead of html
    exlimit: "5",
    inprop: "url", // gives us the link to the full article
    ppprop: "disambiguation", // marks the "x may refer to..." list pages
  });

  const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`); // URLSearchParams makes the values url safe
  if (!res.ok) throw new Error(`Wikipedia request failed (${res.status})`); // a real failure, the ui shows a retry button

  const data = await res.json();
  const pages = (data?.query?.pages ?? []).slice().sort((a, b) => a.index - b.index); // best match first

  // drop the "may refer to" list pages and anything without text
  const real = pages.filter(
    (p) => p.extract && !(p.pageprops && "disambiguation" in p.pageprops)
  );
  // prefer the first result that is clearly a place, otherwise take the best match
  const page = real.find((p) => PLACE_WORDS.test(p.description ?? "")) ?? real[0];
  if (!page) return null; // nothing found is not an error, the ui shows an empty message

  return {
    title: page.title,
    description: page.description ?? "",
    summary: shorten(page.extract),
    url: page.fullurl,
  };
}
