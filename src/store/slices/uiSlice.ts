import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  // 主题相关
  theme: 'light' | 'dark' | 'system';
  
  // 布局相关
  sidebarCollapsed: boolean;
  sidebarOpen: boolean; // 移动端侧边栏状态
  
  // 模态框状态
  modals: {
    login: boolean;
    register: boolean;
    profile: boolean;
    settings: boolean;
    verification: boolean;
    consultation: boolean;
  };
  
  // 抽屉状态
  drawers: {
    notifications: boolean;
    search: boolean;
    filters: boolean;
  };
  
  // 加载状态
  globalLoading: boolean;
  
  // 通知
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
    duration?: number;
    timestamp: number;
    read?: boolean;
  }>;
  
  // 确认对话框
  confirmation: {
    open: boolean;
    title: string;
    message: string;
    onConfirm?: () => void;
    onCancel?: () => void;
    confirmText?: string;
    cancelText?: string;
    type?: 'default' | 'danger';
  };
  
  // 页面标题
  pageTitle: string;
  
  // 面包屑导航
  breadcrumbs: Array<{
    label: string;
    path?: string;
  }>;
  
  // 网络状态
  isOnline: boolean;
  
  // 移动端相关
  isMobile: boolean;
  
  // 搜索相关UI状态
  searchUI: {
    focused: boolean;
    showSuggestions: boolean;
    showHistory: boolean;
  };
  
  // 页面设置
  pageSettings: {
    showHeader: boolean;
    showSidebar: boolean;
    showFooter: boolean;
    fullscreen: boolean;
  };
}

const initialState: UIState = {
  theme: (localStorage.getItem('theme') as UIState['theme']) || 'system',
  sidebarCollapsed: localStorage.getItem('sidebarCollapsed') === 'true',
  sidebarOpen: false,
  modals: {
    login: false,
    register: false,
    profile: false,
    settings: false,
    verification: false,
    consultation: false,
  },
  drawers: {
    notifications: false,
    search: false,
    filters: false,
  },
  globalLoading: false,
  notifications: [],
  confirmation: {
    open: false,
    title: '',
    message: '',
    type: 'default',
  },
  pageTitle: '教授连接平台',
  breadcrumbs: [],
  isOnline: navigator.onLine,
  isMobile: window.innerWidth < 768,
  searchUI: {
    focused: false,
    showSuggestions: false,
    showHistory: false,
  },
  pageSettings: {
    showHeader: true,
    showSidebar: true,
    showFooter: true,
    fullscreen: false,
  },
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // 主题相关
    setTheme: (state, action: PayloadAction<UIState['theme']>) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
    },

    toggleTheme: (state) => {
      const themes: UIState['theme'][] = ['light', 'dark', 'system'];
      const currentIndex = themes.indexOf(state.theme);
      const nextIndex = (currentIndex + 1) % themes.length;
      state.theme = themes[nextIndex];
      localStorage.setItem('theme', state.theme);
    },

    // 侧边栏相关
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      localStorage.setItem('sidebarCollapsed', state.sidebarCollapsed.toString());
    },

    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
      localStorage.setItem('sidebarCollapsed', action.payload.toString());
    },

    toggleMobileSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setMobileSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    // 模态框相关
    openModal: (state, action: PayloadAction<keyof UIState['modals']>) => {
      state.modals[action.payload] = true;
    },

    closeModal: (state, action: PayloadAction<keyof UIState['modals']>) => {
      state.modals[action.payload] = false;
    },

    closeAllModals: (state) => {
      Object.keys(state.modals).forEach((key) => {
        state.modals[key as keyof UIState['modals']] = false;
      });
    },

    // 抽屉相关
    openDrawer: (state, action: PayloadAction<keyof UIState['drawers']>) => {
      state.drawers[action.payload] = true;
    },

    closeDrawer: (state, action: PayloadAction<keyof UIState['drawers']>) => {
      state.drawers[action.payload] = false;
    },

    toggleDrawer: (state, action: PayloadAction<keyof UIState['drawers']>) => {
      state.drawers[action.payload] = !state.drawers[action.payload];
    },

    closeAllDrawers: (state) => {
      Object.keys(state.drawers).forEach((key) => {
        state.drawers[key as keyof UIState['drawers']] = false;
      });
    },

    // 全局加载状态
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload;
    },

    // 通知相关
    addNotification: (state, action: PayloadAction<Omit<UIState['notifications'][0], 'id' | 'timestamp'>>) => {
      const notification = {
        ...action.payload,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
      };
      state.notifications.unshift(notification);
      
      // 最多保留50个通知
      if (state.notifications.length > 50) {
        state.notifications = state.notifications.slice(0, 50);
      }
    },

    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        notification => notification.id !== action.payload
      );
    },

    clearNotifications: (state) => {
      state.notifications = [];
    },

    // 确认对话框
    showConfirmation: (state, action: PayloadAction<Omit<UIState['confirmation'], 'open'>>) => {
      state.confirmation = {
        ...action.payload,
        open: true,
      };
    },

    hideConfirmation: (state) => {
      state.confirmation = {
        open: false,
        title: '',
        message: '',
        type: 'default',
      };
    },

    // 页面标题
    setPageTitle: (state, action: PayloadAction<string>) => {
      state.pageTitle = action.payload;
      document.title = `${action.payload} - 教授连接平台`;
    },

    // 面包屑导航
    setBreadcrumbs: (state, action: PayloadAction<UIState['breadcrumbs']>) => {
      state.breadcrumbs = action.payload;
    },

    addBreadcrumb: (state, action: PayloadAction<UIState['breadcrumbs'][0]>) => {
      state.breadcrumbs.push(action.payload);
    },

    clearBreadcrumbs: (state) => {
      state.breadcrumbs = [];
    },

    // 网络状态
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },

    // 移动端状态
    setMobileStatus: (state, action: PayloadAction<boolean>) => {
      state.isMobile = action.payload;
    },

    // 搜索UI状态
    setSearchFocused: (state, action: PayloadAction<boolean>) => {
      state.searchUI.focused = action.payload;
    },

    setShowSuggestions: (state, action: PayloadAction<boolean>) => {
      state.searchUI.showSuggestions = action.payload;
    },

    setShowHistory: (state, action: PayloadAction<boolean>) => {
      state.searchUI.showHistory = action.payload;
    },

    // 页面设置
    setPageSettings: (state, action: PayloadAction<Partial<UIState['pageSettings']>>) => {
      state.pageSettings = { ...state.pageSettings, ...action.payload };
    },

    toggleFullscreen: (state) => {
      state.pageSettings.fullscreen = !state.pageSettings.fullscreen;
    },

    // 重置UI状态
    resetUI: (state) => {
      state.modals = initialState.modals;
      state.drawers = initialState.drawers;
      state.globalLoading = false;
      state.notifications = [];
      state.confirmation = initialState.confirmation;
      state.searchUI = initialState.searchUI;
    },
  },
});

export const {
  setTheme,
  toggleTheme,
  toggleSidebar,
  setSidebarCollapsed,
  toggleMobileSidebar,
  setMobileSidebarOpen,
  openModal,
  closeModal,
  closeAllModals,
  openDrawer,
  closeDrawer,
  toggleDrawer,
  closeAllDrawers,
  setGlobalLoading,
  addNotification,
  removeNotification,
  clearNotifications,
  showConfirmation,
  hideConfirmation,
  setPageTitle,
  setBreadcrumbs,
  addBreadcrumb,
  clearBreadcrumbs,
  setOnlineStatus,
  setMobileStatus,
  setSearchFocused,
  setShowSuggestions,
  setShowHistory,
  setPageSettings,
  toggleFullscreen,
  resetUI,
} = uiSlice.actions;

// 选择器
export const selectTheme = (state: { ui: UIState }) => state.ui.theme;
export const selectSidebarCollapsed = (state: { ui: UIState }) => state.ui.sidebarCollapsed;
export const selectSidebarOpen = (state: { ui: UIState }) => state.ui.sidebarOpen;
export const selectModals = (state: { ui: UIState }) => state.ui.modals;
export const selectDrawers = (state: { ui: UIState }) => state.ui.drawers;
export const selectGlobalLoading = (state: { ui: UIState }) => state.ui.globalLoading;
export const selectNotifications = (state: { ui: UIState }) => state.ui.notifications;
export const selectConfirmation = (state: { ui: UIState }) => state.ui.confirmation;
export const selectPageTitle = (state: { ui: UIState }) => state.ui.pageTitle;
export const selectBreadcrumbs = (state: { ui: UIState }) => state.ui.breadcrumbs;
export const selectIsOnline = (state: { ui: UIState }) => state.ui.isOnline;
export const selectIsMobile = (state: { ui: UIState }) => state.ui.isMobile;
export const selectSearchUI = (state: { ui: UIState }) => state.ui.searchUI;
export const selectPageSettings = (state: { ui: UIState }) => state.ui.pageSettings;

export default uiSlice.reducer;