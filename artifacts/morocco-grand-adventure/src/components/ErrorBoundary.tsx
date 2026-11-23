import { Component, type ReactNode } from 'react';

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
  /** Short, stable label identifying which part of the tree this boundary guards — included in the console log so multiple boundaries in the same tree are distinguishable in diagnostics. Optional so `<ErrorBoundary fallback={...}>` alone is still valid. */
  name?: string;
};

type ErrorBoundaryState = {
  error: Error | null;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack?: string | null }) {
    // Intentionally logged, not swallowed — this is the only signal that a
    // branch silently fell back instead of rendering real content.
    const label = this.props.name ? `[ErrorBoundary:${this.props.name}]` : '[ErrorBoundary]';
    console.error(`${label} caught an error:`, error, info.componentStack);
  }

  render() {
    if (this.state.error) return this.props.fallback;
    return this.props.children;
  }
}
