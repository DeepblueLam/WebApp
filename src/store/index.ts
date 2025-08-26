import { configureStore } from '@reduxjs/toolkit';
import { authSlice } from './slices/authSlice';
import professorsReducer from './slices/professorsSlice';
import searchReducer from './slices/searchSlice';
import discoveryReducer from './slices/discoverySlice';
import uiReducer from './slices/uiSlice';
import { api } from './api';

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    professors: professorsReducer,
    search: searchReducer,
    discovery: discoveryReducer,
    ui: uiReducer,
    api: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(api.middleware),
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// 导出hooks
export { useAppDispatch, useAppSelector } from './hooks';

// 导出API hooks
export * from './api';