import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setMobileSidebarOpen } from '../../store/slices/uiSlice';
import { cn } from '../../shared/utils/theme';

/**
 * 导航菜单项接口
 */
interface MenuItem {
  path: string;
  label: string;
  icon: string;
  badge?: number;
}

/**
 * 菜单项组件
 */
const MenuItemComponent: React.FC<{ item: MenuItem; isActive: boolean; onClick?: () => void }> = ({ 
  item, 
  isActive, 
  onClick 
}) => (
  <Link
    to={item.path}
    onClick={onClick}
    className={cn(
      'flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors',
      isActive
        ? 'bg-primary-100 text-primary-700 font-medium'
        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
    )}
  >
    <span className="text-xl">{item.icon}</span>
    <span className="flex-1">{item.label}</span>
    {item.badge && item.badge > 0 && (
      <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
        {item.badge > 99 ? '99+' : item.badge}
      </span>
    )}
  </Link>
);

/**
 * Sidebar 组件
 */
const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const sidebarCollapsed = useAppSelector(state => state.ui.sidebarCollapsed);
  const sidebarOpen = useAppSelector(state => state.ui.sidebarOpen);
  const isMobile = useAppSelector(state => state.ui.isMobile);
  const notifications = useAppSelector(state => state.ui.notifications);
  
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const menuItems: MenuItem[] = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/search', label: '搜索教授', icon: '🔍' },
    { path: '/discovery', label: '发现', icon: '🎯' },
    { path: '/connections', label: '我的连接', icon: '🔗' },
    { path: '/consultations', label: '咨询记录', icon: '💬' },
    { path: '/notifications', label: '通知', icon: '🔔', badge: unreadNotifications },
    { path: '/profile', label: '个人中心', icon: '👤' },
    { path: '/settings', label: '设置', icon: '⚙️' },
  ];

  const handleMobileItemClick = () => {
    if (isMobile) {
      dispatch(setMobileSidebarOpen(false));
    }
  };

  return (
    <>
      {/* 移动端遮罩层 */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => dispatch(setMobileSidebarOpen(false))}
        />
      )}
      
      {/* 侧边栏 */}
      <aside className={cn(
        'fixed top-16 left-0 bottom-0 bg-white border-r border-neutral-200 transition-all duration-300 z-30',
        {
          // 桌面端状态
          'w-64': !isMobile && !sidebarCollapsed,
          'w-16': !isMobile && sidebarCollapsed,
          // 移动端状态
          'w-64 translate-x-0': isMobile && sidebarOpen,
          'w-64 -translate-x-full': isMobile && !sidebarOpen,
        }
      )}>
        <div className="p-4 h-full overflow-y-auto">
          {/* 导航菜单 */}
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path || 
                              (item.path !== '/' && location.pathname.startsWith(item.path));
              
              return (
                <MenuItemComponent
                  key={item.path}
                  item={item}
                  isActive={isActive}
                  onClick={handleMobileItemClick}
                />
              );
            })}
          </nav>

          {/* 底部信息 */}
          {!sidebarCollapsed && (
            <div className="mt-8 pt-4 border-t border-neutral-200">
              <div className="text-xs text-neutral-500 text-center">
                <p>教授连接平台</p>
                <p>v1.0.0</p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;