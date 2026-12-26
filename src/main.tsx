import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { StoreProvider } from '@/app/providers';
import * as Sentry from '@sentry/react';
import App from '@/app/App';
import '@/styles/index.css';
import '@/shared/utils/error.util';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  beforeSend(event, hint) {
    const originalException = hint.originalException as { requestId?: string } | null | undefined;
    if (originalException && typeof originalException === 'object' && originalException.requestId) {
      if (!event.tags) event.tags = {};
      event.tags.requestId = originalException.requestId;
    }
    if (event.user) {
      delete event.user.email;
      delete event.user.ip_address;
    }
    return event;
  }
});

// eslint-disable-next-line react-refresh/only-export-components
const ErrorFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#000000] text-white p-4">
    <div className="max-w-md w-full bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-lg p-6 text-center">
      <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
      <p className="text-gray-400 mb-6">We've been notified. Please refresh the page.</p>
      <button 
        type="button"
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-lg font-medium transition-colors"
      >
        Refresh Page
      </button>
    </div>
  </div>
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider>
      <BrowserRouter>
        <Sentry.ErrorBoundary fallback={<ErrorFallback />}>
          <App />
        </Sentry.ErrorBoundary>
      </BrowserRouter>
    </StoreProvider>
  </StrictMode>
);
