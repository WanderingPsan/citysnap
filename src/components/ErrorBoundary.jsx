import { Component } from "react";

/* safety net around one section.
   if a section crashes while drawing itself (say an api sends back a shape we didn't expect),
   react would normally blank the whole page. this catches the crash and shows a small message
   in that one spot, so the other sections keep working.
   error boundaries still have to be class components, hooks can't do this job */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  // react calls this when something inside crashed, returning new state swaps in the fallback below
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error(error); // the real error stays in the console for debugging
  }

  render() {
    if (this.state.hasError) {
      return (
        <p role="alert" className="text-red-600 dark:text-red-400">
          This section ran into a problem.
        </p>
      );
    }
    return this.props.children; // no crash = just show the section
  }
}
