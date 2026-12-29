import { useParams } from "react-router-dom"; // tool that lets the page read pieces of a url
import CardGrid from "../components/CardGrid"; // gets the cardgrid stylistic changes
import ErrorBoundary from "../components/ErrorBoundary"; // safety net so one crashing section can't blank the page
import WeatherCard from "../components/WeatherCard"; // child that fetches + displays weather
import PhotoGallery from "../components/PhotoGallery"; // gets the images correlating to the city
import CityInfo from "../components/CityInfo"; // gets the short wikipedia blurb about the city
import EventList from "../components/EventList"; // gets the ticket master event list


export default function City() {
  // defines city page component and grabs the dynamic portion of a url (so if it was city/Paris, it'd grab "Paris")
  const { name } = useParams();
  // stylizing [thank you tailwind]
  // each section sits in its own ErrorBoundary, key={name} gives it a fresh start whenever the city changes
  return (
    <main className="max-w-4xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">City: {name}</h1>

      <CardGrid>
      {/* weather card section */}
      <div className="max-w-md">
        <ErrorBoundary key={name}>
          <WeatherCard city={name} />
        </ErrorBoundary>
      </div>

     {/* photo grid */}
      <div>
        <ErrorBoundary key={name}>
          <PhotoGallery city={name} />
        </ErrorBoundary>
      </div>

      {/* about the city (wikipedia) */}
      <div className="p-4 rounded-xl bg-card">
        <h2 className="text-lg font-semibold mb-2">About this city</h2>
        <ErrorBoundary key={name}>
          <CityInfo city={name} />
        </ErrorBoundary>
      </div>

      {/* event list */}
      <div className="p-4 rounded-xl bg-card">
          <h2 className="text-lg font-semibold mb-2">Upcoming Events</h2>
          <ErrorBoundary key={name}>
            <EventList city={name} />
          </ErrorBoundary>
        </div>
      </CardGrid>
    </main>
  );
}
