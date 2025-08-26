import React from 'react';

/**
 * 重置密码页面组件
 */
const ResetPasswordPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-neutral-900 mb-6">
          重置密码
        </h2>
        <p className="text-neutral-600 text-center mb-8">
          请设置您的新密码。
        </p>
        <div className="mt-8">
          <p className="text-neutral-500 text-center">
            此页面正在开发中...
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;