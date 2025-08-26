import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

/**
 * 404页面组件
 */
const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl font-bold text-primary-600 mb-4">404</div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">
          页面未找到
        </h1>
        <p className="text-xl text-neutral-600 mb-8">
          抱歉，您访问的页面不存在。
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            返回首页
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;