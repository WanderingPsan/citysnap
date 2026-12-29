import { useState } from "react"; // memory tool
import { useNavigate } from "react-router-dom"; // enables the ability to programmatically change pages

// looks in browser storage for old searches and converts the saved text to a usable list.
// gives back an empty list if nothing was saved, storage is blocked, or what's saved isn't a list
// (before, broken saved data would crash the whole home page)
function loadHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem("history") || "[]");
    return Array.isArray(parsed) ? parsed.filter((c) => typeof c === "string") : [];
  } catch {
    return [];
  }
}

export default function Home() { // home page component
  const [city, setCity] = useState(""); // remembers what the users types and starts empty
  const navigate = useNavigate(); // function to go to different pages

  const saved = loadHistory(); // list of recent searches

  // takes the user to the page for the city
  // encodeURIComponent keeps names with spaces, slashes or accents from breaking the url
  function goToCity(name) {
    navigate(`/city/${encodeURIComponent(name)}`);
  }

  function handleSubmit(e) { // function that runs when somenoe clicks go or enter
    e.preventDefault(); // stops form from reloading the page

    const cityClean = city.trim().replace(/\s+/g, " "); // removes excess spaces (ends + doubles in the middle)
    if (!cityClean) return; // if nothing was typed, do nothing

    // puts new city in front of the list
    // removes city if it was on the list to prevent duplicates and only keeps first 5 cities
    // comparing in lowercase so "tokyo" and "Tokyo" don't both get saved
    const updated = [
      cityClean,
      ...saved.filter((c) => c.toLowerCase() !== cityClean.toLowerCase()),
    ].slice(0, 5);

    // saves the updated history list to bbrowser so it can stick between different visits
    try {
      localStorage.setItem("history", JSON.stringify(updated));
    } catch {
      // storage is full or blocked, the search itself still works so just keep going
    }

    goToCity(cityClean);
  }

  // only shows if there is saved searches, creates clickable button for each saved city
  return (
    <main className="max-w-xl mx-auto mt-20 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">CitySnap</h1>

      {saved.length > 0 && (
        <div className="mb-4 text-center">
          <p className="opacity-70 mb-2 text-sm">Recent:</p>
          {saved.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => goToCity(h)}
              className="underline mr-2"
            >
              {h}
            </button>
          ))}
        </div>
      )}

      {/* search form: creates form handleSubmit */}
      <form onSubmit={handleSubmit} className="flex gap-2 justify-center">
        {/* the input now has its own border, background and text color for each theme.
            before, it had no box you could see and black text, so in dark mode you couldn't read what you typed */}
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g., Tokyo)"
          className="p-2 rounded-md w-64 border border-token bg-white text-slate-900 placeholder:text-slate-500 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
          aria-label="City name"
        />
        <button
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white"
          type="submit"
        >
          Go
        </button>
      </form>
    </main>
  );
}
