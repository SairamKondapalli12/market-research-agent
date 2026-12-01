import { Component } from "react";
import { AlertOctagon } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-onyx-50 p-6 dark:bg-onyx-950">
          <div className="card max-w-md text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-danger-50 dark:bg-danger-500/10">
              <AlertOctagon className="h-6 w-6 text-danger-600 dark:text-danger-500" />
            </div>
            <h1 className="text-lg font-semibold text-onyx-900 dark:text-white">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-onyx-500 dark:text-onyx-400">
              {String(this.state.error)}
            </p>
            <button
              className="btn-primary mt-5"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}