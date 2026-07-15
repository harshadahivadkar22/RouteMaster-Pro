import React from 'react';
import { FiAlertTriangle, FiRefreshCw, FiHome } from 'react-icons/fi';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-950 transition-colors">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 md:p-12 max-w-2xl w-full text-center">
            
            <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 text-red-600 mx-auto rounded-2xl flex items-center justify-center mb-6">
              <FiAlertTriangle className="text-5xl" />
            </div>

            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-4">
              Something went wrong.
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
              We apologize, but RouteMaster Pro encountered an unexpected runtime error. Our system has logged the issue.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button 
                onClick={this.handleReload}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
              >
                <FiRefreshCw /> Reload Page
              </button>
              
              <button 
                onClick={this.handleGoHome}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-xl transition-colors"
              >
                <FiHome /> Go to Homepage
              </button>
            </div>

            {this.state.error && (
              <div className="text-left bg-gray-100 dark:bg-gray-900 p-4 rounded-xl overflow-auto text-xs font-mono text-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-800 max-h-48">
                <p className="font-bold mb-2 text-red-600 dark:text-red-400">{this.state.error.toString()}</p>
                <pre>{this.state.errorInfo?.componentStack}</pre>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
