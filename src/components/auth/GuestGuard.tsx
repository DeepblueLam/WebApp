import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

interface GuestGuardProps {
  children: React.ReactNode;
}

/**
 * 访客守卫组件
 * 防止已登录用户访问认证相关页面（登录、注册等）
 */
const GuestGuard: React.FC<GuestGuardProps> = ({ children }) => {
  const { isAuthenticated } = useAppSelector(state => state.auth);

  // 已认证用户跳转到首页
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default GuestGuard;