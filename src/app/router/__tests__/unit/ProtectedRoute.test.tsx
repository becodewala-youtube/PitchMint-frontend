import { screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import ProtectedRoute from '@/app/router/ProtectedRoute';
import { renderWithProviders } from '../../../../../tests/setup/test-utils';
import { Routes, Route } from 'react-router-dom';

describe('ProtectedRoute component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders PageLoader when auth is loading and no token exists', () => {
    const { container } = renderWithProviders(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      {
        preloadedState: {
          auth: {
            loading: true,
            token: null,
            user: null,
            isAuthenticated: false,
            error: null,
          },
        },
      }
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('renders PageLoader when verifying an existing token before user data loads', () => {
    const { container } = renderWithProviders(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      {
        preloadedState: {
          auth: {
            loading: true,
            token: 'test-token',
            user: null,
            isAuthenticated: false,
            error: null,
          },
        },
      }
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('keeps protected children mounted during background profile refresh when user is loaded', () => {
    renderWithProviders(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      {
        preloadedState: {
          auth: {
            loading: true,
            token: 'valid-token',
            user: { _id: '1', name: 'User', email: 'test@example.com', isPremium: false, credits: 5 },
            isAuthenticated: true,
            error: null,
          },
        },
      }
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('renders protected children when user is authenticated with loaded user', () => {
    renderWithProviders(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      {
        preloadedState: {
          auth: {
            loading: false,
            token: 'valid-token',
            user: { _id: '1', name: 'User', email: 'test@example.com', isPremium: false, credits: 5 },
            isAuthenticated: true,
            error: null,
          },
        },
      }
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('redirects to /signin when token exists but user is not authenticated', () => {
    renderWithProviders(
      <Routes>
        <Route
          path="/protected"
          element={
            <ProtectedRoute>
              <div>Protected Content</div>
            </ProtectedRoute>
          }
        />
        <Route path="/signin" element={<div>Sign In Screen</div>} />
      </Routes>,
      {
        route: '/protected',
        preloadedState: {
          auth: {
            loading: false,
            token: 'stale-token',
            user: null,
            isAuthenticated: false,
            error: null,
          },
        },
      }
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(screen.getByText('Sign In Screen')).toBeInTheDocument();
  });

  it('renders retry UI on transient session verification failure and allows signing in again', () => {
    localStorage.setItem('token', 'saved-token');
    const { store } = renderWithProviders(
      <Routes>
        <Route
          path="/protected"
          element={
            <ProtectedRoute>
              <div>Protected Content</div>
            </ProtectedRoute>
          }
        />
        <Route path="/signin" element={<div>Sign In Screen</div>} />
      </Routes>,
      {
        route: '/protected',
        preloadedState: {
          auth: {
            loading: false,
            token: null,
            user: null,
            isAuthenticated: false,
            error: 'Network Error',
            sessionVerificationFailed: true,
          },
        },
      }
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(screen.getByText('Unable to verify your session')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /sign in again/i }));
    expect(localStorage.getItem('token')).toBeNull();
    expect(store.getState().auth.sessionVerificationFailed).toBe(false);
    expect(screen.getByText('Sign In Screen')).toBeInTheDocument();
  });

  it('redirects to /signin when user is not authenticated', () => {
    renderWithProviders(
      <Routes>
        <Route
          path="/protected"
          element={
            <ProtectedRoute>
              <div>Protected Content</div>
            </ProtectedRoute>
          }
        />
        <Route path="/signin" element={<div>Sign In Screen</div>} />
      </Routes>,
      {
        route: '/protected',
        preloadedState: {
          auth: {
            loading: false,
            token: null,
            user: null,
            isAuthenticated: false,
            error: null,
          },
        },
      }
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(screen.getByText('Sign In Screen')).toBeInTheDocument();
  });
});
