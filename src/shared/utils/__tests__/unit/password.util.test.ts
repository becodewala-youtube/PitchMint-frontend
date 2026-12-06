import { describe, it, expect } from 'vitest';
import { validatePasswordChange } from '@/shared/utils/password.util';

describe('validatePasswordChange', () => {
  it('requires current password', () => {
    expect(
      validatePasswordChange({
        currentPassword: '',
        newPassword: 'NewPassword123!',
        confirmPassword: 'NewPassword123!',
      })
    ).toEqual({
      valid: false,
      error: 'Current password is required',
    });
  });

  it('requires new password and confirmation', () => {
    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: '   ',
        confirmPassword: 'NewPassword123!',
      })
    ).toEqual({
      valid: false,
      error: 'New password is required',
    });

    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: 'NewPassword123!',
        confirmPassword: '',
      })
    ).toEqual({
      valid: false,
      error: 'Please confirm your new password',
    });
  });

  it('rejects mismatched new password and confirmation', () => {
    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: 'NewPassword123!',
        confirmPassword: 'DifferentPassword123!',
      })
    ).toEqual({
      valid: false,
      error: 'New passwords do not match',
    });
  });

  it('enforces minimum length and backend complexity rules', () => {
    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: 'Ab1!',
        confirmPassword: 'Ab1!',
      })
    ).toEqual({
      valid: false,
      error: 'Password must be at least 8 characters long',
    });

    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: 'password123!',
        confirmPassword: 'password123!',
      })
    ).toEqual({
      valid: false,
      error:
        'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
    });

    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: 'Password123',
        confirmPassword: 'Password123',
      })
    ).toEqual({
      valid: false,
      error:
        'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
    });
  });

  it('accepts valid complex password and returns trimmed value', () => {
    expect(
      validatePasswordChange({
        currentPassword: 'OldPassword123!',
        newPassword: ' NewStrongPass123! ',
        confirmPassword: ' NewStrongPass123! ',
      })
    ).toEqual({
      valid: true,
      trimmedNewPassword: 'NewStrongPass123!',
    });
  });
});
