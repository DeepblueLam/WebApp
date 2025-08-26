import React from 'react';

// 教授详情页
export const ProfessorDetailPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4\">
          教授详情页
        </h1>
        <p className="text-neutral-600\">
          教授详情页面正在开发中...
        </p>
      </div>
    </div>
  );
};

// 个人中心页
export const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4\">
          个人中心
        </h1>
        <p className="text-neutral-600\">
          个人中心页面正在开发中...
        </p>
      </div>
    </div>
  );
};

// 连接页面
export const ConnectionsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4\">
          我的连接
        </h1>
        <p className="text-neutral-600\">
          连接管理页面正在开发中...
        </p>
      </div>
    </div>
  );
};

// 咨询页面
export const ConsultationsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4\">
          咨询记录
        </h1>
        <p className="text-neutral-600\">
          咨询记录页面正在开发中...
        </p>
      </div>
    </div>
  );
};

// 通知页面
export const NotificationsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4\">
          通知中心
        </h1>
        <p className="text-neutral-600\">
          通知中心页面正在开发中...
        </p>
      </div>
    </div>
  );
};

// 设置页面
export const SettingsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4\">
          设置
        </h1>
        <p className="text-neutral-600\">
          设置页面正在开发中...
        </p>
      </div>
    </div>
  );
};

// 忘记密码页
export const ForgotPasswordPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <div className="max-w-md mx-auto\">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4 text-center\">
            忘记密码
          </h1>
          <p className="text-neutral-600 text-center\">
            忘记密码页面正在开发中...
          </p>
        </div>
      </div>
    </div>
  );
};

// 重置密码页
export const ResetPasswordPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8\">
      <div className="container mx-auto px-4\">
        <div className="max-w-md mx-auto\">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4 text-center\">
            重置密码
          </h1>
          <p className="text-neutral-600 text-center\">
            重置密码页面正在开发中...
          </p>
        </div>
      </div>
    </div>
  );
};

// 404页面
export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center\">
      <div className="text-center\">
        <h1 className="text-6xl font-bold text-neutral-900 mb-4\">
          404
        </h1>
        <p className="text-xl text-neutral-600 mb-8\">
          页面未找到
        </p>
        <a 
          href="/" 
          className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors\"
        >
          返回首页
        </a>
      </div>
    </div>
  );
};