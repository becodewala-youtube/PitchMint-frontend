import { screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Profile from '@/features/dashboard/pages/Profile';
import { renderWithProviders } from '../../../../../tests/setup/test-utils';
import api from '@/shared/lib/api';

vi.mock('@/shared/lib/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('Profile component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockPreloadedState = {
    auth: {
      user: {
        _id: 'user-1',
        name: 'Jane Doe',
        email: 'jane@example.com',
        credits: 20,
        isPremium: false,
        authProvider: 'local',
      },
      token: 'jwt-token',
      isAuthenticated: true,
      loading: false,
      error: null,
    },
  };

  it('renders user details in profile tab', () => {
    renderWithProviders(<Profile />, {
      preloadedState: mockPreloadedState as any,
    });

    expect(screen.getByDisplayValue('Jane Doe')).toBeInTheDocument();
    expect(screen.getByDisplayValue('jane@example.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Update Profile/i })).toBeInTheDocument();
  });

  it('submits updated profile name successfully without clearing session or sending password fields', async () => {
    (api.put as any).mockResolvedValueOnce({
      data: {
        _id: 'user-1',
        name: 'Jane Founder',
        email: 'jane@example.com',
      },
    });
    (api.get as any).mockResolvedValueOnce({
      data: {
        ...mockPreloadedState.auth.user,
        name: 'Jane Founder',
      },
    });
    localStorage.setItem('token', 'jwt-token');

    const { store } = renderWithProviders(<Profile />, {
      preloadedState: mockPreloadedState as any,
    });

    const nameInput = screen.getByDisplayValue('Jane Doe');
    fireEvent.change(nameInput, { target: { value: 'Jane Founder' } });

    const saveBtn = screen.getByRole('button', { name: /Update Profile/i });
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith('/api/auth/user', {
        name: 'Jane Founder',
      });
      expect(screen.getByText('Profile updated successfully')).toBeInTheDocument();
    });
    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(store.getState().auth.token).toBe('jwt-token');
  });

  describe('Security tab password update', () => {
    const openSecurityTab = (preloadedState = mockPreloadedState) => {
      const rendered = renderWithProviders(<Profile />, {
        preloadedState: preloadedState as any,
      });
      fireEvent.click(screen.getByRole('button', { name: /^Security$/i }));
      return rendered;
    };

    it('renders empty Current Password, New Password, and Confirm New Password inputs with visibility toggles', () => {
      openSecurityTab();

      const currentInput = screen.getByLabelText(/^Current Password$/i) as HTMLInputElement;
      const newInput = screen.getByLabelText(/^New Password$/i) as HTMLInputElement;
      const confirmInput = screen.getByLabelText(/^Confirm New Password$/i) as HTMLInputElement;

      expect(currentInput.value).toBe('');
      expect(newInput.value).toBe('');
      expect(confirmInput.value).toBe('');
      expect(currentInput.type).toBe('password');
      expect(newInput.type).toBe('password');
      expect(confirmInput.type).toBe('password');

      fireEvent.click(screen.getByRole('button', { name: /Show current password/i }));
      expect(currentInput.type).toBe('text');
    });

    it('prevents submission when current password is missing', () => {
      openSecurityTab();

      fireEvent.change(screen.getByLabelText(/^New Password$/i), {
        target: { value: 'NewStrongPass123!' },
      });
      fireEvent.change(screen.getByLabelText(/^Confirm New Password$/i), {
        target: { value: 'NewStrongPass123!' },
      });

      fireEvent.click(screen.getByRole('button', { name: /Update Password/i }));

      expect(screen.getByText('Current password is required')).toBeInTheDocument();
      expect(api.put).not.toHaveBeenCalled();
    });

    it('prevents submission when password confirmation does not match or policy fails', () => {
      openSecurityTab();

      fireEvent.change(screen.getByLabelText(/^Current Password$/i), {
        target: { value: 'OldPass123!' },
      });
      fireEvent.change(screen.getByLabelText(/^New Password$/i), {
        target: { value: 'NewStrongPass123!' },
      });
      fireEvent.change(screen.getByLabelText(/^Confirm New Password$/i), {
        target: { value: 'Mismatch123!' },
      });

      fireEvent.click(screen.getByRole('button', { name: /Update Password/i }));
      expect(screen.getByText('New passwords do not match')).toBeInTheDocument();
      expect(api.put).not.toHaveBeenCalled();

      fireEvent.change(screen.getByLabelText(/^New Password$/i), {
        target: { value: 'weak' },
      });
      fireEvent.change(screen.getByLabelText(/^Confirm New Password$/i), {
        target: { value: 'weak' },
      });

      fireEvent.click(screen.getByRole('button', { name: /Update Password/i }));
      expect(screen.getByText('Password must be at least 8 characters long')).toBeInTheDocument();
      expect(api.put).not.toHaveBeenCalled();
    });

    it('displays current-password error and keeps user logged in when backend rejects password update', async () => {
      localStorage.setItem('token', 'jwt-token');
      (api.put as any).mockRejectedValueOnce({
        response: {
          status: 401,
          data: {
            success: false,
            message: 'Incorrect current password',
          },
        },
      });

      const { store } = openSecurityTab();

      fireEvent.change(screen.getByLabelText(/^Current Password$/i), {
        target: { value: 'WrongCurrent123!' },
      });
      fireEvent.change(screen.getByLabelText(/^New Password$/i), {
        target: { value: 'NewStrongPass123!' },
      });
      fireEvent.change(screen.getByLabelText(/^Confirm New Password$/i), {
        target: { value: 'NewStrongPass123!' },
      });

      fireEvent.click(screen.getByRole('button', { name: /Update Password/i }));

      await waitFor(() => {
        expect(screen.getByText('Incorrect current password')).toBeInTheDocument();
      });

      expect(store.getState().auth.isAuthenticated).toBe(true);
      expect(store.getState().auth.token).toBe('jwt-token');
      expect(localStorage.getItem('token')).toBe('jwt-token');
    });

    it('sends currentPassword and password without confirmation, clears inputs, and logs user out on success', async () => {
      localStorage.setItem('token', 'jwt-token');
      (api.put as any).mockResolvedValueOnce({
        data: {
          _id: 'user-1',
          name: 'Jane Doe',
          email: 'jane@example.com',
        },
      });

      const { store } = openSecurityTab();

      const currentInput = screen.getByLabelText(/^Current Password$/i) as HTMLInputElement;
      const newInput = screen.getByLabelText(/^New Password$/i) as HTMLInputElement;
      const confirmInput = screen.getByLabelText(/^Confirm New Password$/i) as HTMLInputElement;

      fireEvent.change(currentInput, { target: { value: 'OldPass123!' } });
      fireEvent.change(newInput, { target: { value: 'NewStrongPass123!' } });
      fireEvent.change(confirmInput, { target: { value: 'NewStrongPass123!' } });

      fireEvent.click(screen.getByRole('button', { name: /Update Password/i }));

      await waitFor(() => {
        expect(api.put).toHaveBeenCalledWith('/api/auth/user', {
          currentPassword: 'OldPass123!',
          password: 'NewStrongPass123!',
        });
      });

      const sentPayload = (api.put as any).mock.calls[0][1];
      expect(sentPayload).not.toHaveProperty('confirmPassword');

      expect(currentInput.value).toBe('');
      expect(newInput.value).toBe('');
      expect(confirmInput.value).toBe('');

      expect(store.getState().auth.isAuthenticated).toBe(false);
      expect(store.getState().auth.token).toBeNull();
      expect(store.getState().auth.user).toBeNull();
      expect(store.getState().auth.error).toBeNull();
      expect(api.get).not.toHaveBeenCalled();
      expect(localStorage.getItem('token')).toBeNull();
      expect(
        screen.getByText('Password updated successfully. Please sign in again with your new password.')
      ).toBeInTheDocument();
    });

    it('preserves Google account restrictions and does not render password change inputs', () => {
      openSecurityTab({
        ...mockPreloadedState,
        auth: {
          ...mockPreloadedState.auth,
          user: {
            ...mockPreloadedState.auth.user,
            authProvider: 'google',
          },
        },
      });

      expect(screen.getByText('Google Account Security')).toBeInTheDocument();
      expect(
        screen.getByText(/Your account is secured by Google/i)
      ).toBeInTheDocument();
      expect(screen.queryByLabelText(/^Current Password$/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/^New Password$/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/^Confirm New Password$/i)).not.toBeInTheDocument();
    });
  });

  it('switches to credits tab and loads credit transactions', async () => {
    (api.get as any).mockImplementation((url: string) => {
      if (url === '/api/credits/history') {
        return Promise.resolve({
          data: {
            transactions: [
              {
                _id: 'tx-1',
                type: 'purchase',
                amount: 10,
                description: 'Starter Pack Purchase',
                createdAt: '2026-03-01T10:00:00.000Z',
              },
            ],
          },
        });
      }
      if (url === '/api/credits/balance') {
        return Promise.resolve({ data: { credits: 20 } });
      }
      return Promise.resolve({ data: {} });
    });

    renderWithProviders(<Profile />, {
      preloadedState: mockPreloadedState as any,
    });

    const creditsTab = screen.getByRole('button', { name: /^Credits$/i });
    fireEvent.click(creditsTab);

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith('/api/credits/history');
      expect(screen.getByText('Starter Pack Purchase')).toBeInTheDocument();
    });
  });
});
