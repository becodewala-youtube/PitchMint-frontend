/**
 * Backend-aligned password policy enforced on user registration, password reset,
 * and profile password updates (`auth.validator.ts`).
 */
export const PASSWORD_POLICY_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/;

export interface PasswordChangeInput {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordValidationResult {
  valid: boolean;
  error?: string;
  trimmedNewPassword?: string;
}

/**
 * Validates profile password change inputs against required-field, confirmation,
 * and backend complexity requirements before dispatching the API request.
 */
export const validatePasswordChange = ({
  currentPassword,
  newPassword,
  confirmPassword,
}: PasswordChangeInput): PasswordValidationResult => {
  if (!currentPassword) {
    return { valid: false, error: 'Current password is required' };
  }

  const trimmedNewPassword = newPassword.trim();
  if (!trimmedNewPassword) {
    return { valid: false, error: 'New password is required' };
  }

  if (!confirmPassword) {
    return { valid: false, error: 'Please confirm your new password' };
  }

  if (newPassword !== confirmPassword) {
    return { valid: false, error: 'New passwords do not match' };
  }

  if (trimmedNewPassword.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters long' };
  }

  if (!PASSWORD_POLICY_REGEX.test(trimmedNewPassword)) {
    return {
      valid: false,
      error:
        'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
    };
  }

  return { valid: true, trimmedNewPassword };
};
