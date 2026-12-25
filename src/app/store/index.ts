import { combineReducers, configureStore, UnknownAction } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/store/authSlice';
import ideaReducer from '@/features/ideas/store/ideaSlice';
import historyReducer from '@/features/dashboard/store/historySlice';
import creditsReducer from '@/features/credits/store/creditsSlice';
import { onUnauthorized } from '@/shared/lib/api';

const appReducer = combineReducers({
  auth: authReducer,
  idea: ideaReducer,
  history: historyReducer,
  credits: creditsReducer,
});

export type AppState = ReturnType<typeof appReducer>;

export const rootReducer = (state: AppState | undefined, action: UnknownAction): AppState => {
  // Reset all feature slices on logout (including 401 auto-logout) to prevent cross-account data leakage
  if (action.type === 'auth/logout') {
    const nextState = appReducer(undefined, action);
    return {
      ...nextState,
      auth: authReducer(state?.auth, action),
    };
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
});

onUnauthorized(() => {
  store.dispatch({ type: 'auth/logout' });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
