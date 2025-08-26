import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Professor, SearchCriteria } from '../../shared/types';

interface SearchState {
  // 搜索条件
  criteria: SearchCriteria;
  
  // 搜索结果
  results: Professor[];
  
  // 搜索历史
  history: string[];
  
  // 热门搜索
  popularSearches: string[];
  
  // 搜索建议
  suggestions: string[];
  
  // 筛选选项
  filters: {
    universities: string[];
    departments: string[];
    researchAreas: string[];
  };
  
  // 加载状态
  loading: {
    search: boolean;
    suggestions: boolean;
    filters: boolean;
  };
  
  // 错误信息
  error: string | null;
  
  // 分页信息
  pagination: {
    total: number;
    page: number;
    limit: number;
    hasNext: boolean;
  };
  
  // 搜索统计
  stats: {
    totalResults: number;
    searchTime: number;
  };
  
  // 高级搜索面板状态
  showAdvancedSearch: boolean;
  
  // 搜索结果视图模式
  viewMode: 'list' | 'grid' | 'card';
}

const initialState: SearchState = {
  criteria: {
    keyword: '',
    university: '',
    department: '',
    researchAreas: [],
    tags: [],
    sortBy: 'relevance',
    page: 1,
    limit: 20,
  },
  results: [],
  history: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
  popularSearches: [],
  suggestions: [],
  filters: {
    universities: [],
    departments: [],
    researchAreas: [],
  },
  loading: {
    search: false,
    suggestions: false,
    filters: false,
  },
  error: null,
  pagination: {
    total: 0,
    page: 1,
    limit: 20,
    hasNext: false,
  },
  stats: {
    totalResults: 0,
    searchTime: 0,
  },
  showAdvancedSearch: false,
  viewMode: 'list',
};

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    // 设置搜索条件
    setCriteria: (state, action: PayloadAction<Partial<SearchCriteria>>) => {
      state.criteria = { ...state.criteria, ...action.payload };
      
      // 重置分页到第一页（除非是分页操作）
      if (!action.payload.page) {
        state.criteria.page = 1;
      }
    },

    // 设置搜索关键词
    setKeyword: (state, action: PayloadAction<string>) => {
      state.criteria.keyword = action.payload;
      state.criteria.page = 1; // 重置分页
    },

    // 设置排序方式
    setSortBy: (state, action: PayloadAction<SearchCriteria['sortBy']>) => {
      state.criteria.sortBy = action.payload;
      state.criteria.page = 1; // 重置分页
    },

    // 设置大学筛选
    setUniversity: (state, action: PayloadAction<string>) => {
      state.criteria.university = action.payload;
      state.criteria.page = 1; // 重置分页
    },

    // 设置院系筛选
    setDepartment: (state, action: PayloadAction<string>) => {
      state.criteria.department = action.payload;
      state.criteria.page = 1; // 重置分页
    },

    // 设置研究领域筛选
    setResearchAreas: (state, action: PayloadAction<string[]>) => {
      state.criteria.researchAreas = action.payload;
      state.criteria.page = 1; // 重置分页
    },

    // 添加研究领域
    addResearchArea: (state, action: PayloadAction<string>) => {
      if (!state.criteria.researchAreas?.includes(action.payload)) {
        state.criteria.researchAreas = [...(state.criteria.researchAreas || []), action.payload];
        state.criteria.page = 1; // 重置分页
      }
    },

    // 移除研究领域
    removeResearchArea: (state, action: PayloadAction<string>) => {
      state.criteria.researchAreas = state.criteria.researchAreas?.filter(
        area => area !== action.payload
      ) || [];
      state.criteria.page = 1; // 重置分页
    },

    // 设置搜索结果
    setResults: (state, action: PayloadAction<Professor[]>) => {
      state.results = action.payload;
    },

    // 追加搜索结果（用于无限滚动）
    appendResults: (state, action: PayloadAction<Professor[]>) => {
      state.results = [...state.results, ...action.payload];
    },

    // 添加到搜索历史
    addToHistory: (state, action: PayloadAction<string>) => {
      const keyword = action.payload.trim();
      if (keyword && !state.history.includes(keyword)) {
        state.history.unshift(keyword);
        
        // 最多保留20个搜索历史
        if (state.history.length > 20) {
          state.history = state.history.slice(0, 20);
        }
        
        localStorage.setItem('searchHistory', JSON.stringify(state.history));
      }
    },

    // 移除搜索历史项
    removeFromHistory: (state, action: PayloadAction<string>) => {
      state.history = state.history.filter(item => item !== action.payload);
      localStorage.setItem('searchHistory', JSON.stringify(state.history));
    },

    // 清空搜索历史
    clearHistory: (state) => {
      state.history = [];
      localStorage.removeItem('searchHistory');
    },

    // 设置搜索建议
    setSuggestions: (state, action: PayloadAction<string[]>) => {
      state.suggestions = action.payload;
    },

    // 设置热门搜索
    setPopularSearches: (state, action: PayloadAction<string[]>) => {
      state.popularSearches = action.payload;
    },

    // 设置筛选选项
    setFilters: (state, action: PayloadAction<Partial<SearchState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },

    // 设置分页信息
    setPagination: (state, action: PayloadAction<Partial<SearchState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },

    // 下一页
    nextPage: (state) => {
      if (state.pagination.hasNext) {
        state.criteria.page += 1;
      }
    },

    // 上一页
    prevPage: (state) => {
      if (state.criteria.page > 1) {
        state.criteria.page -= 1;
      }
    },

    // 跳转到指定页
    goToPage: (state, action: PayloadAction<number>) => {
      state.criteria.page = Math.max(1, action.payload);
    },

    // 设置加载状态
    setLoading: (state, action: PayloadAction<{ type: keyof SearchState['loading']; loading: boolean }>) => {
      state.loading[action.payload.type] = action.payload.loading;
    },

    // 设置错误信息
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // 清除错误
    clearError: (state) => {
      state.error = null;
    },

    // 设置搜索统计
    setStats: (state, action: PayloadAction<Partial<SearchState['stats']>>) => {
      state.stats = { ...state.stats, ...action.payload };
    },

    // 切换高级搜索面板
    toggleAdvancedSearch: (state) => {
      state.showAdvancedSearch = !state.showAdvancedSearch;
    },

    // 设置高级搜索面板状态
    setShowAdvancedSearch: (state, action: PayloadAction<boolean>) => {
      state.showAdvancedSearch = action.payload;
    },

    // 设置视图模式
    setViewMode: (state, action: PayloadAction<SearchState['viewMode']>) => {
      state.viewMode = action.payload;
      localStorage.setItem('searchViewMode', action.payload);
    },

    // 重置搜索条件
    resetCriteria: (state) => {
      state.criteria = {
        keyword: '',
        university: '',
        department: '',
        researchAreas: [],
        tags: [],
        sortBy: 'relevance',
        page: 1,
        limit: 20,
      };
    },

    // 重置搜索结果
    resetResults: (state) => {
      state.results = [];
      state.pagination = {
        total: 0,
        page: 1,
        limit: 20,
        hasNext: false,
      };
      state.stats = {
        totalResults: 0,
        searchTime: 0,
      };
    },

    // 重置所有状态
    resetState: (state) => {
      state.criteria = initialState.criteria;
      state.results = [];
      state.suggestions = [];
      state.loading = {
        search: false,
        suggestions: false,
        filters: false,
      };
      state.error = null;
      state.pagination = initialState.pagination;
      state.stats = initialState.stats;
      state.showAdvancedSearch = false;
    },
  },
});

export const {
  setCriteria,
  setKeyword,
  setSortBy,
  setUniversity,
  setDepartment,
  setResearchAreas,
  addResearchArea,
  removeResearchArea,
  setResults,
  appendResults,
  addToHistory,
  removeFromHistory,
  clearHistory,
  setSuggestions,
  setPopularSearches,
  setFilters,
  setPagination,
  nextPage,
  prevPage,
  goToPage,
  setLoading,
  setError,
  clearError,
  setStats,
  toggleAdvancedSearch,
  setShowAdvancedSearch,
  setViewMode,
  resetCriteria,
  resetResults,
  resetState,
} = searchSlice.actions;

// 选择器
export const selectSearchCriteria = (state: { search: SearchState }) => 
  state.search.criteria;

export const selectSearchResults = (state: { search: SearchState }) => 
  state.search.results;

export const selectSearchHistory = (state: { search: SearchState }) => 
  state.search.history;

export const selectPopularSearches = (state: { search: SearchState }) => 
  state.search.popularSearches;

export const selectSearchSuggestions = (state: { search: SearchState }) => 
  state.search.suggestions;

export const selectSearchFilters = (state: { search: SearchState }) => 
  state.search.filters;

export const selectSearchLoading = (state: { search: SearchState }) => 
  state.search.loading;

export const selectSearchError = (state: { search: SearchState }) => 
  state.search.error;

export const selectSearchPagination = (state: { search: SearchState }) => 
  state.search.pagination;

export const selectSearchStats = (state: { search: SearchState }) => 
  state.search.stats;

export const selectShowAdvancedSearch = (state: { search: SearchState }) => 
  state.search.showAdvancedSearch;

export const selectSearchViewMode = (state: { search: SearchState }) => 
  state.search.viewMode;

export const selectIsSearching = (state: { search: SearchState }) => 
  state.search.loading.search;

export const selectHasSearchResults = (state: { search: SearchState }) => 
  state.search.results.length > 0;

export const selectSearchKeyword = (state: { search: SearchState }) => 
  state.search.criteria.keyword;

export default searchSlice.reducer;