// src/components/auth/ProtectedRoute.tsx
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { RootState } from '@/app/store';
import { useAppDispatch } from '@/shared/hooks';
import { loadUser, logout } from '@/features/auth/store/authSlice';
import { ReactNode } from 'react';
import PageLoader from '@/shared/components/layout/PageLoader';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { loading, isAuthenticated, user, error, sessionVerificationFailed } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Keep verified users mounted (avoids unmounting pages during background profile refreshes)
  if (isAuthenticated && user) {
    return <>{children}</>;
  }

  // Wait for initial session verification before rendering protected UI or redirecting
  if (loading) {
    return <PageLoader />;
  }

  // Allow retry when verification failed due to a transient network/server/timeout error
  if (sessionVerificationFailed) {
    return (
      <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center px-4 pt-20 pb-12">
        <div className="max-w-md w-full rounded-2xl bg-[#0a0a0a]/95 border border-white/10 p-6 sm:p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-rose-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">
            Unable to verify your session
          </h2>
          <p className="text-sm text-gray-400 mb-6">
            {error || 'We could not reach the server to load your account. Please try again.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => dispatch(loadUser())}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-sm font-semibold text-white transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch(logout());
                navigate('/signin', { replace: true });
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-white/10 border border-white/10 text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              <span>Sign in again</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <Navigate to="/signin" replace />;
};

export default ProtectedRoute;
