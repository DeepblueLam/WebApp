import React from 'react';

/**
 * 忘记密码页面组件
 */
const ForgotPasswordPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-neutral-900 mb-6">
          忘记密码
        </h2>
        <p className="text-neutral-600 text-center mb-8">
          请输入您的邮箱地址，我们将发送重置密码的链接给您。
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

export default ForgotPasswordPage;