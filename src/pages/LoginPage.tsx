import React from 'react';
import LoginForm from '../modules/auth/components/LoginForm';

/**
 * 登录页面组件
 */
const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;