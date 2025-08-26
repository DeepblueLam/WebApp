import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { authSlice } from '../store/slices/authSlice';
import professorsReducer from '../store/slices/professorsSlice';
import searchReducer from '../store/slices/searchSlice';
import discoveryReducer from '../store/slices/discoverySlice';
import uiReducer from '../store/slices/uiSlice';
import { api } from '../store/api';

// 创建测试用的store
export const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authSlice.reducer,
      professors: professorsReducer,
      search: searchReducer,
      discovery: discoveryReducer,
      ui: uiReducer,
      api: api.reducer,
    },
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        },
      }).concat(api.middleware),
  });
};

// 自定义渲染函数
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialState?: any;
  store?: ReturnType<typeof createTestStore>;
}

export const renderWithProviders = (
  ui: React.ReactElement,
  {
    initialState = {},
    store = createTestStore(initialState),
    ...renderOptions
  }: CustomRenderOptions = {}
) => {
  const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
      <Provider store={store}>
        <BrowserRouter>
          {children}
        </BrowserRouter>
      </Provider>
    );
  };

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
};

// 模拟用户数据
export const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  university: 'Test University',
  major: 'Computer Science',
  level: 'undergraduate' as const,
  points: 100,
  createdAt: '2023-01-01T00:00:00Z',
};

// 模拟教授数据
export const mockProfessor = {
  id: '1',
  name: 'Dr. John Doe',
  title: 'Professor',
  university: 'MIT',
  department: 'Computer Science',
  email: 'john.doe@mit.edu',
  researchAreas: ['Machine Learning', 'AI'],
  keywords: ['deep learning', 'neural networks'],
  stats: {
    totalPapers: 50,
    totalCitations: 1200,
    hIndex: 25,
    recentPapers: 5,
  },
  socialConnections: 10,
  lastUpdated: '2023-01-01T00:00:00Z',
  publications: [],
};

// 模拟API响应
export const mockApiResponse = <T,>(data: T) => ({
  data,
  message: 'Success',
  success: true,
});

// 等待异步操作完成的辅助函数
export const waitForLoadingToFinish = () => {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
};

// 模拟fetch请求
export const mockFetch = (response: any) => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(response),
    })
  ) as jest.Mock;
};

// 清理模拟
export const clearMocks = () => {
  jest.clearAllMocks();
  localStorage.clear();
};