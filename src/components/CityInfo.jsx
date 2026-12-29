import { getCityInfo } from "../api/wiki"; // api helper, promise that returns a short wikipedia blurb or null
import { useAsyncData } from "../hooks/useAsyncData"; // shared hook that tracks loading / success / error
import { LoadingMessage, EmptyMessage, ErrorMessage } from "./SectionState";

// short "about this city" card from wikipedia (this spot used to show reddit headlines)
export default function CityInfo({ city }) {
  const { status, data, retry } = useAsyncData(getCityInfo, city);

  if (status === "loading") return <LoadingMessage>Loading city info…</LoadingMessage>;
  if (status === "error")
    return <ErrorMessage onRetry={retry}>Couldn't load city info.</ErrorMessage>;
  if (!data) return <EmptyMessage>No Wikipedia article found for this city.</EmptyMessage>;

  return (
    <div>
      <h3 className="font-semibold">{data.title}</h3>
      {data.description && <p className="text-sm opacity-70 mb-2">{data.description}</p>}
      <p>{data.summary}</p>
      <a
        href={data.url}
        target="_blank" // opens a new tab
        rel="noreferrer" // doesn't tell the other site where the click came from
        className="underline hover:text-blue-400 inline-block mt-2"
      >
        Read more on Wikipedia ↗
      </a>
    </div>
  );
}
