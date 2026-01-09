import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Store error for display
    this.setState({ errorDetails: error?.toString() + '\n' + errorInfo?.componentStack });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center max-w-xl">
            <h1 className="text-2xl font-bold botler-text-navy mb-4">
              Oops! Quelque chose s'est mal passé
            </h1>
            <p className="text-gray-600 mb-4">
              Nous sommes désolés, une erreur est survenue. Veuillez rafraîchir la page ou revenir à l'accueil.
            </p>
            <button
              onClick={() => window.location.href = '/'}
              className="btn-botler-primary px-6 py-2"
            >
              Retour à l'accueil
            </button>
            {this.state.errorDetails && (
              <pre className="mt-4 p-4 bg-red-100 text-red-800 text-left text-xs overflow-auto max-h-64 rounded">
                {this.state.errorDetails}
              </pre>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
