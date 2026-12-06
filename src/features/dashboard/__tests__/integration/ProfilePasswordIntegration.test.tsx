import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { server } from '../../../../../tests/setup/msw/server';
import { createTestStore, renderWithProviders } from '../../../../../tests/setup/test-utils';
import AppRouter from '@/app/router/AppRouter';
import { onUnauthorized } from '@/shared/lib/api';
import { logout } from '@/features/auth/store/authSlice';

describe('Profile Password Update Integration', () => {
  const preloadedState = {
    auth: {
      user: {
        _id: 'user-1',
        name: 'Jane Doe',
        email: 'jane@example.com',
        credits: 20,
        isPremium: false,
        authProvider: 'local',
      },
      token: 'valid-jwt-token',
      isAuthenticated: true,
      loading: false,
      error: null,
    },
  };

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('token', 'valid-jwt-token');
  });

  afterEach(() => {
    onUnauthorized(() => {});
  });

  it('keeps user authenticated on /settings when PUT /api/auth/user returns 401 Incorrect current password', async () => {
    const user = userEvent.setup({ delay: null });
    const store = createTestStore(preloadedState as any);
    onUnauthorized(() => {
      store.dispatch(logout());
    });

    server.use(
      http.put('*/api/auth/user', () => {
        return HttpResponse.json(
          { success: false, message: 'Incorrect current password' },
          { status: 401 }
        );
      })
    );

    renderWithProviders(<AppRouter />, {
      store,
      route: '/settings',
    });

    const securityTab = await screen.findByRole('button', { name: /^Security$/i });
    await user.click(securityTab);

    await user.type(screen.getByLabelText(/^Current Password$/i), 'WrongPass123!');
    await user.type(screen.getByLabelText(/^New Password$/i), 'NewStrongPass123!');
    await user.type(screen.getByLabelText(/^Confirm New Password$/i), 'NewStrongPass123!');
    await user.click(screen.getByRole('button', { name: /Update Password/i }));

    expect(await screen.findByText('Incorrect current password')).toBeInTheDocument();
    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(store.getState().auth.token).toBe('valid-jwt-token');
    expect(localStorage.getItem('token')).toBe('valid-jwt-token');
  });

  it('submits { currentPassword, password }, clears session, and redirects to /signin with re-auth notice on success', async () => {
    const user = userEvent.setup({ delay: null });
    const store = createTestStore(preloadedState as any);
    onUnauthorized(() => {
      store.dispatch(logout());
    });

    let capturedBody: Record<string, unknown> | null = null;
    server.use(
      http.put('*/api/auth/user', async ({ request }) => {
        capturedBody = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({
          _id: 'user-1',
          name: 'Jane Doe',
          email: 'jane@example.com',
          isPremium: false,
          credits: 20,
          plan: 'free',
          isEmailVerified: true,
          profilePicture: null,
        });
      })
    );

    renderWithProviders(<AppRouter />, {
      store,
      route: '/settings',
    });

    const securityTab = await screen.findByRole('button', { name: /^Security$/i });
    await user.click(securityTab);

    await user.type(screen.getByLabelText(/^Current Password$/i), 'OldPass123!');
    await user.type(screen.getByLabelText(/^New Password$/i), 'NewStrongPass123!');
    await user.type(screen.getByLabelText(/^Confirm New Password$/i), 'NewStrongPass123!');
    await user.click(screen.getByRole('button', { name: /Update Password/i }));

    expect(
      await screen.findByText(
        'Password updated successfully. Please sign in again with your new password.',
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: /Welcome Back/i })).toBeInTheDocument();

    await waitFor(() => {
      expect(store.getState().auth.isAuthenticated).toBe(false);
      expect(store.getState().auth.token).toBeNull();
      expect(store.getState().auth.user).toBeNull();
      expect(localStorage.getItem('token')).toBeNull();
    });

    expect(capturedBody).toEqual({
      currentPassword: 'OldPass123!',
      password: 'NewStrongPass123!',
    });
  }, 15000);
});
