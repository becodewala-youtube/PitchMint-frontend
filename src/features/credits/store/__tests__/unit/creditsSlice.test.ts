import { describe, it, expect, beforeEach, vi } from 'vitest';
import creditsReducer, {
  setError,
  setPurchasingPlan,
  fetchCreditPlans,
  fetchUserCreditsBalance,
  demoPurchase,
} from '@/features/credits/store/creditsSlice';
import api from '@/shared/lib/api';

vi.mock('@/shared/lib/api', () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

describe('creditsSlice reducer & async thunks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const initialState = {
    plans: {},
    loading: false,
    error: null,
    purchasingPlan: null,
    fetchedOnce: false,
  };

  it('handles setError action', () => {
    const state = creditsReducer(initialState, setError('Card declined'));
    expect(state.error).toBe('Card declined');
  });

  it('handles setPurchasingPlan action', () => {
    const state = creditsReducer(initialState, setPurchasingPlan('pro-plan'));
    expect(state.purchasingPlan).toBe('pro-plan');
  });

  describe('fetchCreditPlans thunk', () => {
    it('fetches plans and sets fetchedOnce to true', async () => {
      const dispatch = vi.fn();
      const getState = vi.fn();
      const mockPlans = {
        starter: { name: 'Starter', credits: 10, price: 99 },
        pro: { name: 'Pro', credits: 50, price: 399 },
      };
      (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ data: mockPlans });

      const result = await fetchCreditPlans()(dispatch, getState, undefined);
      expect(api.get).toHaveBeenCalledWith('/api/credits/plans');
      expect(result.type).toBe('credits/fetchPlans/fulfilled');

      const nextState = creditsReducer(initialState, {
        type: fetchCreditPlans.fulfilled.type,
        payload: mockPlans,
      });
      expect(nextState.plans).toEqual(mockPlans);
      expect(nextState.fetchedOnce).toBe(true);
      expect(nextState.loading).toBe(false);
    });

    it('handles fetchCreditPlans rejection', async () => {
      const dispatch = vi.fn();
      const getState = vi.fn();
      (api.get as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error('Failed to load plans'));

      const result = await fetchCreditPlans()(dispatch, getState, undefined);
      expect(result.type).toBe('credits/fetchPlans/rejected');

      const nextState = creditsReducer(initialState, {
        type: fetchCreditPlans.rejected.type,
        payload: 'Failed to load plans',
      });
      expect(nextState.loading).toBe(false);
      expect(nextState.error).toBe('Failed to load plans');
    });
  });

  describe('fetchUserCreditsBalance thunk', () => {
    it('dispatches updateUserCredits with returned balance', async () => {
      const dispatch = vi.fn();
      const getState = vi.fn();
      (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ data: { credits: 12 } });

      const result = await fetchUserCreditsBalance()(dispatch, getState, undefined);
      expect(result.type).toBe('credits/fetchBalance/fulfilled');
      expect(result.payload).toBe(12);
    });
  });

  describe('demoPurchase thunk', () => {
    it('executes demo purchase successfully', async () => {
      const dispatch = vi.fn();
      const getState = vi.fn();
      (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ data: { credits: 25, purchased: 10 } });

      const result = await demoPurchase('starter')(dispatch, getState, undefined);
      expect(result.type).toBe('credits/demoPurchase/fulfilled');

      const nextState = creditsReducer(initialState, {
        type: demoPurchase.fulfilled.type,
      });
      expect(nextState.loading).toBe(false);
      expect(nextState.purchasingPlan).toBeNull();
    });

    it('handles demoPurchase rejection', async () => {
      const dispatch = vi.fn();
      const getState = vi.fn();
      (api.post as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error('Demo purchase disabled'));

      const result = await demoPurchase('starter')(dispatch, getState, undefined);
      expect(result.type).toBe('credits/demoPurchase/rejected');
    });
  });
});
