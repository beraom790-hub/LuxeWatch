import React from 'react';

interface AdminErrorBoundaryState {
  hasError: boolean;
}

class AdminErrorBoundary extends React.Component<React.PropsWithChildren, AdminErrorBoundaryState> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): AdminErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Admin panel crashed:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleBackToStore = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-white border border-zinc-200 rounded-xl p-8 text-center shadow-sm">
            <h1 className="text-2xl font-semibold text-zinc-900 mb-2">Admin panel error</h1>
            <p className="text-zinc-600 mb-6">
              Something went wrong while loading this page. Try refreshing.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={this.handleReload}
                className="px-4 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
              >
                Reload
              </button>
              <button
                onClick={this.handleBackToStore}
                className="px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 text-sm font-medium hover:bg-zinc-100 transition-colors"
              >
                Back to store
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default AdminErrorBoundary;
