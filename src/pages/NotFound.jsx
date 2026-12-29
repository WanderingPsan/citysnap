import { Link } from "react-router-dom"; // client side link, no full page reload

// shown for any address the app doesn't have a page for
export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto mt-20 p-4 text-center">
      <h1 className="text-2xl font-bold mb-2">Page not found</h1>
      <p className="mb-4">That page doesn't exist.</p>
      <Link to="/" className="underline">
        Back to search
      </Link>
    </main>
  );
}
