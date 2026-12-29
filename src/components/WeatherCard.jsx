import { getWeather } from '../api/weather'; // importing that earlier getWeather we defined earlier, promise
import { useAsyncData } from '../hooks/useAsyncData'; // shared hook that does the fetching and tracks loading / success / error
import { LoadingMessage, EmptyMessage, ErrorMessage } from './SectionState'; // shared loading / empty / error messages

// shows current temp + description for a city
export default function WeatherCard({ city }) {
  /* the hook fetches whenever city changes and reports one of three states:
        "loading" -> still waiting on the api
        "error"   -> the request itself failed (network down, bad key, rate limit)
        "success" -> data is the weather object, or null when the api doesn't know the city
     it also clears the old city's data and errors first, and ignores a slow answer for a city we already left */
  const { status, data, retry } = useAsyncData(getWeather, city);

  // this is primarily rendering logic
  if (status === 'loading') return <LoadingMessage>Loading weather…</LoadingMessage>;
  if (status === 'error') return <ErrorMessage onRetry={retry}>Couldn't load the weather.</ErrorMessage>;
  if (!data) return <EmptyMessage>No weather found for this city. Check the spelling?</EmptyMessage>;
 /* in react else statement is implicit, big thing to realize which can make code more concise
 and readable in good application */
  return ( // anyways if we have data: 
    <section className="p-6 rounded-xl text-center bg-card"> {/* using those tokens from before that were defined earlier */}
      <h2 className="text-xl font-semibold mb-1">{data.name}</h2> {/* shows city name from api response */}
      <p  className="text-5xl">{Math.round(data.main.temp)}°F</p> {/* just rounding the temp to whole # */}
      <p  className="capitalize">{data.weather?.[0]?.description}</p> {/* capitalize is just aesthetic tbh */}
    </section>
  );
}
