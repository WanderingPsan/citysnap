import { getEvents } from "../api/events"; // grabs function from other file
import { useAsyncData } from "../hooks/useAsyncData"; // shared hook that does the fetching and tracks loading / success / error
import { LoadingMessage, EmptyMessage, ErrorMessage } from "./SectionState"; // shared loading / empty / error messages

export default function EventList({ city }) { // component that expects city 
  // data is the list of events on success. retry runs the request again
  const { status, data, retry } = useAsyncData(getEvents, city);

  if (status === "loading") return <LoadingMessage>Loading events…</LoadingMessage>; // if data is still being obtained show this
  if (status === "error") return <ErrorMessage onRetry={retry}>Couldn't load events.</ErrorMessage>; // request failed
  if (!data.length) return <EmptyMessage>No events found.</EmptyMessage>; // if no events, show this

  return ( /* shows the events, creates a bulleted list
     with event name bolded, date, and ticket link that opens in a new tab w/ some styling*/
    <ul className="space-y-2">
      {data.map((ev, i) => (
        <li key={`${ev.url}-${i}`} className="border border-token rounded-md p-3"> {/* helps react keep track of each item (index added because two events can share a link) */}
          <div className="font-semibold">{ev.name}</div>
          <div className="text-sm opacity-70">{ev.date}</div>
          <a
            href={ev.url}
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Tickets ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
