import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '@/shared/lib/api';
import { updateUserCredits } from '@/features/auth/store/authSlice';

import { CreditPlans } from '../types/credit.types';

interface CreditsState {
  plans: CreditPlans;
  loading: boolean;
  error: string | null;
  fetchedOnce: boolean;
  purchasingPlan: string | null;
}

const initialState: CreditsState = {
  plans: {},
  loading: false,
  error: null,
  fetchedOnce: false,
  purchasingPlan: null,
};

// 🧠 Fetch credit plans
export const fetchCreditPlans = createAsyncThunk(
  'credits/fetchPlans',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/credits/plans');
      return response.data;
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error, 'Failed to fetch credit plans'));
    }
  }
);

// 🧠 Fetch user credits balance
export const fetchUserCreditsBalance = createAsyncThunk(
  'credits/fetchBalance',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.get('/api/credits/balance');
      const credits = response.data.credits;
      dispatch(updateUserCredits(credits));
      return credits;
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error, 'Failed to fetch user credits'));
    }
  }
);

// 🧠 Demo purchase (development only)
export const demoPurchase = createAsyncThunk(
  'credits/demoPurchase',
  async (planId: string, { rejectWithValue }) => {
    try {
      const response = await api.post(
        '/api/credits/simulate-payment-success',
        { planId }
      );
      return response.data;
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error, 'Demo purchase failed'));
    }
  }
);

const creditsSlice = createSlice({
  name: 'credits',
  initialState,
  reducers: {
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setPurchasingPlan: (state, action: PayloadAction<string | null>) => {
      state.purchasingPlan = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Plans
      .addCase(fetchCreditPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCreditPlans.fulfilled, (state, action: PayloadAction<CreditPlans>) => {
        state.loading = false;
        state.plans = action.payload;
        state.fetchedOnce = true;
      })
      .addCase(fetchCreditPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch Balance (Deprecated local state, ignored but fulfilled)
      .addCase(fetchUserCreditsBalance.fulfilled, () => {
        // Handled by auth slice or components reading from auth state
      })
      
      // Demo Purchase
      .addCase(demoPurchase.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(demoPurchase.fulfilled, (state) => {
        state.loading = false;
        state.purchasingPlan = null;
      })
      .addCase(demoPurchase.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.purchasingPlan = null;
      });
  }
});

export const { setError, setPurchasingPlan } = creditsSlice.actions;

export default creditsSlice.reducer;