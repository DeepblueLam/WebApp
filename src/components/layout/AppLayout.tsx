import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { selectIsOnline, selectIsMobile, setOnlineStatus, setMobileStatus } from '../../store/slices/uiSlice';
import { initializeAuth } from '../../store/slices/authSlice';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Notifications from '../ui/Notifications';
import ConfirmDialog from '../ui/ConfirmDialog';
import { cn } from '../../shared/utils/theme';

/**
 * 主应用布局组件
 * 包含头部、侧边栏、主内容区域和底部
 */
const AppLayout: React.FC = () => {
  const dispatch = useAppDispatch();
  const isOnline = useAppSelector(selectIsOnline);
  const isMobile = useAppSelector(selectIsMobile);
  const sidebarCollapsed = useAppSelector(state => state.ui.sidebarCollapsed);
  const pageSettings = useAppSelector(state => state.ui.pageSettings);
  
  // 初始化应用
  useEffect(() => {
    // 初始化认证状态
    dispatch(initializeAuth());
    
    // 监听网络状态
    const handleOnline = () => dispatch(setOnlineStatus(true));
    const handleOffline = () => dispatch(setOnlineStatus(false));
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // 监听窗口大小变化
    const handleResize = () => {
      dispatch(setMobileStatus(window.innerWidth < 768));
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('resize', handleResize);
    };
  }, [dispatch]);

  // 主容器样式
  const containerClasses = cn(
    'min-h-screen bg-neutral-50 transition-all duration-300',
    {
      'overflow-hidden': pageSettings.fullscreen,
    }
  );

  // 主内容区域样式
  const mainClasses = cn(
    'flex-1 transition-all duration-300',
    {
      // 侧边栏状态
      'ml-64': !isMobile && pageSettings.showSidebar && !sidebarCollapsed,
      'ml-16': !isMobile && pageSettings.showSidebar && sidebarCollapsed,
      'ml-0': isMobile || !pageSettings.showSidebar,
      
      // 头部状态
      'pt-16': pageSettings.showHeader,
      'pt-0': !pageSettings.showHeader,
      
      // 底部状态
      'pb-16': pageSettings.showFooter && !pageSettings.fullscreen,
      'pb-0': !pageSettings.showFooter || pageSettings.fullscreen,
    }
  );

  // 内容容器样式
  const contentClasses = cn(
    'min-h-[calc(100vh-4rem)] bg-white',
    {
      'min-h-screen': !pageSettings.showHeader,
      'rounded-tl-lg shadow-sm': !isMobile && pageSettings.showSidebar,
    }
  );

  return (
    <div className={containerClasses}>
      {/* 网络状态提示 */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-500 text-white text-center py-2 text-sm">
          <span>网络连接已断开，请检查网络连接</span>
        </div>
      )}
      
      {/* 头部 */}
      {pageSettings.showHeader && <Header />}
      
      {/* 侧边栏 */}
      {pageSettings.showSidebar && <Sidebar />}
      
      {/* 主内容区域 */}
      <main className={mainClasses}>
        <div className={contentClasses}>
          <Outlet />
        </div>
      </main>
      
      {/* 底部 */}
      {pageSettings.showFooter && !pageSettings.fullscreen && <Footer />}
      
      {/* 全局组件 */}
      <Notifications />
      <ConfirmDialog />
    </div>
  );
};

export default AppLayout;