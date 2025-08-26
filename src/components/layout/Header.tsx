import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { 
  logout
} from '../../store/slices/authSlice';
import { 
  setKeyword,
  selectSearchCriteria 
} from '../../store/slices/searchSlice';
import { 
  toggleMobileSidebar,
  selectIsMobile,
  selectNotifications 
} from '../../store/slices/uiSlice';
import { useLogoutMutation } from '../../store/api';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Avatar from '../ui/Avatar';
import { cn } from '../../shared/utils/theme';

/**
 * 搜索图标
 */
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

/**
 * 通知图标
 */
const NotificationIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

/**
 * 菜单图标
 */
const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

/**
 * 用户菜单
 */
const UserMenu: React.FC<{ user: any; onLogout: () => void }> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { label: '个人资料', path: '/profile', icon: '👤' },
    { label: '我的连接', path: '/connections', icon: '🔗' },
    { label: '咨询记录', path: '/consultations', icon: '💬' },
    { label: '设置', path: '/settings', icon: '⚙️' },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-neutral-100 transition-colors"
      >
        <Avatar
          src={user?.avatar}
          alt={user?.name}
          size="sm"
          showStatus
          status="online"
        />
        <span className="hidden md:block text-sm font-medium text-neutral-700">
          {user?.name}
        </span>
        <svg 
          className={cn('w-4 h-4 text-neutral-500 transition-transform', {
            'rotate-180': isOpen
          })} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-neutral-200 py-2 z-50">
          {/* 用户信息 */}
          <div className="px-4 py-3 border-b border-neutral-100">
            <p className="text-sm font-medium text-neutral-900">{user?.name}</p>
            <p className="text-sm text-neutral-500">{user?.email}</p>
            <div className="mt-1">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                {user?.points || 0} 积分
              </span>
            </div>
          </div>

          {/* 菜单项 */}
          <div className="py-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setIsOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50 flex items-center space-x-3"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* 分割线 */}
          <div className="border-t border-neutral-100 my-1" />

          {/* 登出 */}
          <button
            onClick={() => {
              onLogout();
              setIsOpen(false);
            }}
            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-3"
          >
            <span>🚪</span>
            <span>退出登录</span>
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Header 组件
 */
const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(state => state.auth.user);
  const isMobile = useAppSelector(state => state.ui.isMobile);
  const searchKeyword = useAppSelector(state => state.search.criteria.keyword);
  const notifications = useAppSelector(state => state.ui.notifications);
  const unreadCount = notifications.length;
  
  const [logoutMutation] = useLogoutMutation();
  
  const handleSearch = (value: string) => {
    dispatch(setKeyword(value));
    if (value.trim()) {
      navigate('/search');
    }
  };

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
      dispatch(logout());
      navigate('/auth/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // 即使API失败也要执行本地登出
      dispatch(logout());
      navigate('/auth/login');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-neutral-200 h-16">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* 左侧 */}
        <div className="flex items-center space-x-4">
          {/* 移动端菜单按钮 */}
          {isMobile && (
            <Button
              variant="ghost"
              size="sm"
              icon={<MenuIcon />}
              onClick={() => dispatch(toggleMobileSidebar())}
            />
          )}
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            {!isMobile && (
              <span className="text-xl font-bold text-neutral-900">教授连接</span>
            )}
          </Link>
        </div>

        {/* 中间搜索框 */}
        {!isMobile && (
          <div className="flex-1 max-w-md mx-8">
            <Input
              placeholder="搜索教授、大学、研究领域..."
              prefix={<SearchIcon />}
              allowClear
              value={searchKeyword}
              onChange={(e) => handleSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch(e.currentTarget.value);
                }
              }}
            />
          </div>
        )}

        {/* 右侧 */}
        <div className="flex items-center space-x-4">
          {/* 移动端搜索按钮 */}
          {isMobile && (
            <Button
              variant="ghost"
              size="sm"
              icon={<SearchIcon />}
              onClick={() => navigate('/search')}
            />
          )}

          {/* 通知按钮 */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              icon={<NotificationIcon />}
              onClick={() => navigate('/notifications')}
            />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </div>

          {/* 用户菜单 */}
          {user && <UserMenu user={user} onLogout={handleLogout} />}
        </div>
      </div>
    </header>
  );
};

export default Header;