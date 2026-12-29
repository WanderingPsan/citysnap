import { getPhotos } from "../api/photos"; // returns a promise w/ array of images from photo.js
import { useAsyncData } from "../hooks/useAsyncData"; // shared hook that does the fetching and tracks loading / success / error
import { LoadingMessage, EmptyMessage, ErrorMessage } from "./SectionState"; // shared loading / empty / error messages

export default function PhotoGallery({ city }) { // function, city is a prop(read only from parent)
  // data is the list of photo urls on success. retry runs the request again
  const { status, data, retry } = useAsyncData(getPhotos, city);

  if (status === "loading") return <LoadingMessage>Loading photos…</LoadingMessage>; // still fetching
  if (status === "error") return <ErrorMessage onRetry={retry}>Couldn't load photos.</ErrorMessage>; // request failed
  if (!data.length) return <EmptyMessage>No photos found.</EmptyMessage>; // request worked, nothing came back

  return ( // stylistic choices, grid format, lazy loading for better perofrmance, alt text added for accessibility
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-6">
      {data.map((u) => (
        <img
          key={u}
          src={u}
          alt={`${city} view`}
          className="w-full h-40 object-cover rounded-md"
          loading="lazy"
        />
      ))}
    </div>
  );
}
