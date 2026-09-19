import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled error in the app:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="font-display text-3xl text-ink">
            Something boiled over.
          </p>
          <p className="max-w-md text-ink/70">
            This page hit an unexpected error. Try heading back to the
            recipe list.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-2 rounded-full bg-annatto px-6 py-2.5 font-medium text-white transition-colors hover:bg-annatto-dark focus-ring"
          >
            Back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
