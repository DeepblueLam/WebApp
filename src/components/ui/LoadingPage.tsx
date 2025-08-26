import React from 'react';
import { cn } from '../../shared/utils/theme';

interface LoadingPageProps {
  message?: string;
  className?: string;
}

/**
 * 加载页面组件
 */
const LoadingPage: React.FC<LoadingPageProps> = ({ 
  message = '加载中...', 
  className 
}) => {
  return (
    <div className={cn(
      'min-h-screen flex items-center justify-center bg-neutral-50',
      className
    )}>
      <div className="text-center">
        {/* 加载动画 */}
        <div className="mb-4">
          <div className="inline-block w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
        </div>
        
        {/* 加载文本 */}
        <p className="text-neutral-600 text-lg">{message}</p>
        
        {/* Logo */}
        <div className="mt-8">
          <div className="w-16 h-16 bg-primary-500 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-2xl">P</span>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 mt-2">教授连接平台</h1>
        </div>
      </div>
    </div>
  );
};

export default LoadingPage;