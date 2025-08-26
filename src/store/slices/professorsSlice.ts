import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Professor } from '../../shared/types';

interface ProfessorsState {
  // 当前查看的教授详情
  currentProfessor: Professor | null;
  
  // 收藏的教授列表
  favorites: Professor[];
  
  // 最近查看的教授
  recentlyViewed: Professor[];
  
  // 推荐的教授
  recommendations: Professor[];
  
  // 加载状态
  loading: {
    detail: boolean;
    favorites: boolean;
    recommendations: boolean;
  };
  
  // 错误信息
  error: {
    detail: string | null;
    favorites: string | null;
    recommendations: string | null;
  };
  
  // 缓存的搜索结果
  searchCache: Record<string, Professor[]>;
  
  // 分页信息
  pagination: {
    total: number;
    page: number;
    hasNext: boolean;
  };
}

const initialState: ProfessorsState = {
  currentProfessor: null,
  favorites: JSON.parse(localStorage.getItem('favoriteProfessors') || '[]'),
  recentlyViewed: JSON.parse(localStorage.getItem('recentlyViewedProfessors') || '[]'),
  recommendations: [],
  loading: {
    detail: false,
    favorites: false,
    recommendations: false,
  },
  error: {
    detail: null,
    favorites: null,
    recommendations: null,
  },
  searchCache: {},
  pagination: {
    total: 0,
    page: 1,
    hasNext: false,
  },
};

export const professorsSlice = createSlice({
  name: 'professors',
  initialState,
  reducers: {
    // 设置当前教授详情
    setCurrentProfessor: (state, action: PayloadAction<Professor | null>) => {
      state.currentProfessor = action.payload;
      
      // 添加到最近查看
      if (action.payload) {
        const existingIndex = state.recentlyViewed.findIndex(
          p => p.id === action.payload!.id
        );
        
        if (existingIndex >= 0) {
          // 移动到第一位
          state.recentlyViewed.splice(existingIndex, 1);
        }
        
        // 添加到开头，最多保留10个
        state.recentlyViewed.unshift(action.payload);
        if (state.recentlyViewed.length > 10) {
          state.recentlyViewed = state.recentlyViewed.slice(0, 10);
        }
        
        // 同步到localStorage
        localStorage.setItem('recentlyViewedProfessors', JSON.stringify(state.recentlyViewed));
      }
    },

    // 添加到收藏
    addToFavorites: (state, action: PayloadAction<Professor>) => {
      const exists = state.favorites.some(p => p.id === action.payload.id);
      if (!exists) {
        state.favorites.push(action.payload);
        localStorage.setItem('favoriteProfessors', JSON.stringify(state.favorites));
      }
    },

    // 从收藏中移除
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(p => p.id !== action.payload);
      localStorage.setItem('favoriteProfessors', JSON.stringify(state.favorites));
    },

    // 切换收藏状态
    toggleFavorite: (state, action: PayloadAction<Professor>) => {
      const existingIndex = state.favorites.findIndex(p => p.id === action.payload.id);
      
      if (existingIndex >= 0) {
        state.favorites.splice(existingIndex, 1);
      } else {
        state.favorites.push(action.payload);
      }
      
      localStorage.setItem('favoriteProfessors', JSON.stringify(state.favorites));
    },

    // 设置推荐教授
    setRecommendations: (state, action: PayloadAction<Professor[]>) => {
      state.recommendations = action.payload;
    },

    // 缓存搜索结果
    cacheSearchResults: (state, action: PayloadAction<{ key: string; results: Professor[] }>) => {
      state.searchCache[action.payload.key] = action.payload.results;
    },

    // 清除搜索缓存
    clearSearchCache: (state) => {
      state.searchCache = {};
    },

    // 设置分页信息
    setPagination: (state, action: PayloadAction<Partial<ProfessorsState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },

    // 设置加载状态
    setLoading: (state, action: PayloadAction<{ type: keyof ProfessorsState['loading']; loading: boolean }>) => {
      state.loading[action.payload.type] = action.payload.loading;
    },

    // 设置错误信息
    setError: (state, action: PayloadAction<{ type: keyof ProfessorsState['error']; error: string | null }>) => {
      state.error[action.payload.type] = action.payload.error;
    },

    // 清除错误
    clearError: (state, action: PayloadAction<keyof ProfessorsState['error'] | 'all'>) => {
      if (action.payload === 'all') {
        state.error = {
          detail: null,
          favorites: null,
          recommendations: null,
        };
      } else {
        state.error[action.payload] = null;
      }
    },

    // 更新教授信息
    updateProfessor: (state, action: PayloadAction<Partial<Professor> & { id: string }>) => {
      const { id, ...updates } = action.payload;
      
      // 更新当前教授
      if (state.currentProfessor?.id === id) {
        state.currentProfessor = { ...state.currentProfessor, ...updates };
      }
      
      // 更新收藏列表中的教授
      const favoriteIndex = state.favorites.findIndex(p => p.id === id);
      if (favoriteIndex >= 0) {
        state.favorites[favoriteIndex] = { ...state.favorites[favoriteIndex], ...updates };
        localStorage.setItem('favoriteProfessors', JSON.stringify(state.favorites));
      }
      
      // 更新最近查看列表中的教授
      const recentIndex = state.recentlyViewed.findIndex(p => p.id === id);
      if (recentIndex >= 0) {
        state.recentlyViewed[recentIndex] = { ...state.recentlyViewed[recentIndex], ...updates };
        localStorage.setItem('recentlyViewedProfessors', JSON.stringify(state.recentlyViewed));
      }
      
      // 更新推荐列表中的教授
      const recommendationIndex = state.recommendations.findIndex(p => p.id === id);
      if (recommendationIndex >= 0) {
        state.recommendations[recommendationIndex] = { ...state.recommendations[recommendationIndex], ...updates };
      }
      
      // 更新搜索缓存中的教授
      Object.keys(state.searchCache).forEach(key => {
        const cacheIndex = state.searchCache[key].findIndex(p => p.id === id);
        if (cacheIndex >= 0) {
          state.searchCache[key][cacheIndex] = { ...state.searchCache[key][cacheIndex], ...updates };
        }
      });
    },

    // 清除最近查看
    clearRecentlyViewed: (state) => {
      state.recentlyViewed = [];
      localStorage.removeItem('recentlyViewedProfessors');
    },

    // 重置状态
    resetState: (state) => {
      state.currentProfessor = null;
      state.recommendations = [];
      state.loading = {
        detail: false,
        favorites: false,
        recommendations: false,
      };
      state.error = {
        detail: null,
        favorites: null,
        recommendations: null,
      };
      state.searchCache = {};
      state.pagination = {
        total: 0,
        page: 1,
        hasNext: false,
      };
    },
  },
});

export const {
  setCurrentProfessor,
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  setRecommendations,
  cacheSearchResults,
  clearSearchCache,
  setPagination,
  setLoading,
  setError,
  clearError,
  updateProfessor,
  clearRecentlyViewed,
  resetState,
} = professorsSlice.actions;

// 选择器
export const selectCurrentProfessor = (state: { professors: ProfessorsState }) => 
  state.professors.currentProfessor;

export const selectFavorites = (state: { professors: ProfessorsState }) => 
  state.professors.favorites;

export const selectRecentlyViewed = (state: { professors: ProfessorsState }) => 
  state.professors.recentlyViewed;

export const selectRecommendations = (state: { professors: ProfessorsState }) => 
  state.professors.recommendations;

export const selectProfessorsLoading = (state: { professors: ProfessorsState }) => 
  state.professors.loading;

export const selectProfessorsError = (state: { professors: ProfessorsState }) => 
  state.professors.error;

export const selectSearchCache = (state: { professors: ProfessorsState }) => 
  state.professors.searchCache;

export const selectPagination = (state: { professors: ProfessorsState }) => 
  state.professors.pagination;

export const selectIsFavorite = (professorId: string) => 
  (state: { professors: ProfessorsState }) =>
    state.professors.favorites.some(p => p.id === professorId);

export default professorsSlice.reducer;