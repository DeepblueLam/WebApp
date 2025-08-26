import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { initializeAuth } from '../../store/slices/authSlice';
import LoadingPage from '../ui/LoadingPage';

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * 认证守卫组件
 * 保护需要登录才能访问的路由
 */
const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { isAuthenticated, loading, token } = useAppSelector(state => state.auth);

  useEffect(() => {
    // 如果有token但未认证，尝试初始化认证
    if (token && !isAuthenticated && !loading) {
      dispatch(initializeAuth());
    }
  }, [dispatch, token, isAuthenticated, loading]);

  // 加载中显示加载页面
  if (loading) {
    return <LoadingPage />;
  }

  // 未认证跳转到登录页，并保存当前路径
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/auth/login" 
        state={{ from: location.pathname }}
        replace 
      />
    );
  }

  return <>{children}</>;
};

export default AuthGuard;