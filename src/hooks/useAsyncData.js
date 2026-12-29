import { useCallback, useEffect, useState } from "react"; // memory + side effects + a way to keep a function stable

/* custom hook that every section on the city page shares (weather, photos, about, events)
   you give it a loader (a function that fetches something) and a key (the city name)
   it gives back:
     status -> "loading", "success" or "error"
     data   -> whatever the loader returned (only filled in on success)
     retry  -> a function that runs the loader again
   before this, each section had its own copy of this logic and they all handled failure a little differently */
export function useAsyncData(loader, key) {
  const [state, setState] = useState({ status: "loading", data: null });
  const [attempt, setAttempt] = useState(0); // counts retries, changing it makes the effect below run again

  useEffect(() => {
    if (!key) return; // nothing to load without a city

    let ignore = false; // flips to true if the city changes (or the section leaves the page) before the answer arrives
    setState({ status: "loading", data: null }); // wipes old data AND old errors so nothing stale stays on screen

    loader(key)
      .then((data) => {
        if (!ignore) setState({ status: "success", data });
      })
      .catch((err) => {
        console.error(err); // the real reason stays in the console for debugging
        if (!ignore) setState({ status: "error", data: null });
      });

    // cleanup: if a slow request for the old city finishes late, its answer gets thrown away
    return () => {
      ignore = true;
    };
  }, [loader, key, attempt]);

  // useCallback keeps this the same function between renders
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}
