import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '@/shared/lib/api';

interface User {
  _id: string;
  name: string;
  email: string;
  isPremium: boolean;
  credits: number;
  profilePicture?: string;
  authProvider?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  sessionVerificationFailed?: boolean;
}

interface LoadUserRejectPayload {
  message: string;
  transient: boolean;
}

const removeStoredToken = (): void => {
  try {
    localStorage.removeItem('token');
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
};

export const isValidTokenString = (value: unknown): value is string => {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed !== 'undefined' && trimmed !== 'null';
};

export const isValidUser = (value: unknown): value is User => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate._id === 'string' &&
    candidate._id.trim().length > 0 &&
    typeof candidate.email === 'string' &&
    candidate.email.trim().length > 0
  );
};

const isJwtExpired = (rawToken: string): boolean => {
  const parts = rawToken.split('.');
  if (parts.length !== 3) {
    return false;
  }
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const decoded = atob(padded);
    const payload = JSON.parse(decoded) as { exp?: unknown };
    if (typeof payload.exp === 'number') {
      return Date.now() >= payload.exp * 1000;
    }
    return false;
  } catch {
    return false;
  }
};

const getStoredToken = (): string | null => {
  try {
    const stored = localStorage.getItem('token');
    if (!isValidTokenString(stored) || isJwtExpired(stored)) {
      if (stored !== null) {
        removeStoredToken();
      }
      return null;
    }
    return stored;
  } catch {
    return null;
  }
};

// Get validated token from localStorage (never assume authenticated until user profile loads)
const token = getStoredToken();

// Don't get user from localStorage - let loadUser handle it to prevent PII leakage
const initialState: AuthState = {
  user: null,
  token,
  isAuthenticated: false,
  loading: !!token,
  error: null,
  sessionVerificationFailed: false,
};

// Register User - NO TOKEN/USER STORAGE YET
export const register = createAsyncThunk(
  'auth/register',
  async (userData: { name: string; email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/api/auth/register`, userData);
      
      // ✅ DON'T store token/user yet - wait for email verification
      // Just return the response data
      return response.data;
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error, 'Registration failed'));
    }
  }
);

// Sign In User
export const signin = createAsyncThunk(
  'auth/signin',
  async (userData: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/api/auth/signin`, userData);

      if (!isValidTokenString(response.data?.token) || !isValidUser(response.data?.user)) {
        return rejectWithValue('Invalid authentication response from server');
      }

      localStorage.setItem('token', response.data.token);
      
      return response.data;
    } catch (error: unknown) {
      const message = getErrorMessage(error, 'Sign in failed');
      return rejectWithValue(message);
    }
  }
);

// Export login alias for backwards compatibility
export const login = signin;

// Verify Email - Store token/user ONLY after verification
export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async (verificationData: { email: string; token: string }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/api/auth/verify-email`, verificationData);

      if (!isValidTokenString(response.data?.token) || !isValidUser(response.data?.user)) {
        return rejectWithValue('Invalid verification response from server');
      }
      
      // ✅ NOW store the token after successful verification
      localStorage.setItem('token', response.data.token);
      
      return response.data;
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error, 'Verification failed'));
    }
  }
);

// Load User
export const loadUser = createAsyncThunk(
  'auth/loadUser',
  async (_, { getState, rejectWithValue, signal }) => {
    try {
      const state = getState() as { auth: { token: string | null } };
      const activeToken = isValidTokenString(state.auth.token)
        ? state.auth.token
        : getStoredToken();
      
      if (!activeToken || isJwtExpired(activeToken)) {
        removeStoredToken();
        return rejectWithValue('No token found');
      }
      
      // The shared api client adds the Authorization header from localStorage automatically.
      const response = await api.get(`/api/auth/user`, { signal });

      if (!isValidUser(response.data)) {
        removeStoredToken();
        return rejectWithValue({
          message: 'Invalid user profile response',
          transient: false,
        } satisfies LoadUserRejectPayload);
      }
      
      return response.data;
    } catch (error: unknown) {
      const errObj = error as {
        code?: string;
        name?: string;
        response?: { status?: number };
      } | null;

      if (signal?.aborted || errObj?.code === 'ERR_CANCELED' || errObj?.name === 'CanceledError') {
        return rejectWithValue('Request cancelled');
      }

      const status = errObj?.response?.status;
      const isAuthFailure = status === 401 || status === 403;
      const message = getErrorMessage(error, 'Failed to load user');

      if (isAuthFailure) {
        removeStoredToken();
        return rejectWithValue({
          message,
          transient: false,
        } satisfies LoadUserRejectPayload);
      }

      // Preserve stored token on transient network/server/timeout errors so the user can retry
      return rejectWithValue({
        message,
        transient: true,
      } satisfies LoadUserRejectPayload);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      removeStoredToken();
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      state.sessionVerificationFailed = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateUserCredits: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.credits = action.payload;
      }
    },
    setAuthenticated: (state, action: PayloadAction<{ token: string; user: User }>) => {
      if (!isValidTokenString(action.payload.token) || !isValidUser(action.payload.user)) {
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.error = 'Invalid authentication response from server';
        state.sessionVerificationFailed = false;
        return;
      }
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      state.sessionVerificationFailed = false;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register - DON'T set authenticated yet
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        // ✅ Just set loading to false - don't authenticate yet
        state.loading = false;
        state.error = null;
        // User will be authenticated after email verification
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Verify Email - NOW set authenticated
      .addCase(verifyEmail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyEmail.fulfilled, (state, action: PayloadAction<{ token: string; user: User }>) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = null;
        state.sessionVerificationFailed = false;
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Sign In
      .addCase(signin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signin.fulfilled, (state, action: PayloadAction<{ token: string; user: User }>) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = null;
        state.sessionVerificationFailed = false;
      })
      .addCase(signin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Load User
      .addCase(loadUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.sessionVerificationFailed = false;
      })
      .addCase(loadUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = state.token || getStoredToken();
        state.user = action.payload;
        state.error = null;
        state.sessionVerificationFailed = false;
      })
      .addCase(loadUser.rejected, (state, action) => {
        if (action.meta?.aborted) {
          return;
        }
        const payload = action.payload as string | LoadUserRejectPayload | undefined;
        const message =
          typeof payload === 'string'
            ? payload
            : payload?.message || action.error?.message || 'Failed to load user';
        const isTransient = typeof payload === 'object' && payload !== null && payload.transient;

        state.loading = false;
        state.error = message;

        // Keep existing verified session intact if a background profile refresh hits a transient error
        if (isTransient && state.user) {
          state.sessionVerificationFailed = false;
          return;
        }

        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.sessionVerificationFailed = isTransient;
      });
  }
});

export const { logout, clearError, updateUserCredits, setAuthenticated } = authSlice.actions;

export default authSlice.reducer;