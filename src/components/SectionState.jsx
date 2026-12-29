// small shared messages so every section talks to the user the same way

// shown while a section is fetching. role="status" lets screen readers announce it
export function LoadingMessage({ children }) {
  return (
    <p role="status" className="opacity-70">
      {children}
    </p>
  );
}

// shown when the request worked but there was nothing to show
export function EmptyMessage({ children }) {
  return <p className="opacity-70">{children}</p>;
}

// shown when the request itself failed, with a button to try again
// role="alert" makes screen readers read it right away
export function ErrorMessage({ children, onRetry }) {
  return (
    <div role="alert">
      <p className="text-red-600 dark:text-red-400">{children}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 px-3 py-1 rounded-md border border-token hover:bg-slate-200/40 dark:hover:bg-slate-800/50"
      >
        Try again
      </button>
    </div>
  );
}
