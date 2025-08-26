import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import AuthGuard from '../../components/auth/AuthGuard';
import GuestGuard from '../../components/auth/GuestGuard';
import LoadingPage from '../../components/ui/LoadingPage';

// 懒加载页面组件
const HomePage = lazy(() => import('../../pages/HomePage'));
const SearchPage = lazy(() => import('../../pages/SearchPage'));
const DiscoveryPage = lazy(() => import('../../pages/DiscoveryPage'));
const ProfessorDetailPage = lazy(() => import('../../pages/ProfessorDetailPage'));
const ProfilePage = lazy(() => import('../../pages/ProfilePage'));
const ConnectionsPage = lazy(() => import('../../pages/ConnectionsPage'));
const ConsultationsPage = lazy(() => import('../../pages/ConsultationsPage'));
const NotificationsPage = lazy(() => import('../../pages/NotificationsPage'));
const SettingsPage = lazy(() => import('../../pages/SettingsPage'));
const LoginPage = lazy(() => import('../../pages/LoginPage'));
const RegisterPage = lazy(() => import('../../pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('../../pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('../../pages/ResetPasswordPage'));
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'));

// 创建Suspense包装器
const SuspenseWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<LoadingPage />}>
    {children}
  </Suspense>
);

// 路由配置
export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <HomePage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'search',
        element: (
          <SuspenseWrapper>
            <SearchPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'discovery',
        element: (
          <SuspenseWrapper>
            <DiscoveryPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'professor/:id',
        element: (
          <SuspenseWrapper>
            <ProfessorDetailPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'profile',
        element: (
          <SuspenseWrapper>
            <ProfilePage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'connections',
        element: (
          <SuspenseWrapper>
            <ConnectionsPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'consultations',
        element: (
          <SuspenseWrapper>
            <ConsultationsPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'notifications',
        element: (
          <SuspenseWrapper>
            <NotificationsPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'settings',
        element: (
          <SuspenseWrapper>
            <SettingsPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: '/auth',
    element: (
      <GuestGuard>
        <div className="min-h-screen bg-gray-50">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-primary-600">教授连接平台</h1>
                <p className="text-gray-600 mt-2">连接学者，分享知识</p>
              </div>
            </div>
          </div>
        </div>
      </GuestGuard>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" replace />,
      },
      {
        path: 'login',
        element: (
          <SuspenseWrapper>
            <LoginPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'register',
        element: (
          <SuspenseWrapper>
            <RegisterPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <SuspenseWrapper>
            <ForgotPasswordPage />
          </SuspenseWrapper>
        ),
      },
      {
        path: 'reset-password',
        element: (
          <SuspenseWrapper>
            <ResetPasswordPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <SuspenseWrapper>
        <NotFoundPage />
      </SuspenseWrapper>
    ),
  },
]);

export default router;