import React from 'react';

/**
 * 个人资料页面组件
 */
const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-neutral-900 mb-6">
          个人资料
        </h1>
        <div className="mt-8">
          <p className="text-neutral-500">
            此页面正在开发中...
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;