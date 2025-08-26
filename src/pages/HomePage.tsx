import React from 'react';
import { useAppSelector } from '@/store/hooks';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

/**
 * 首页组件
 */
const HomePage: React.FC = () => {
  const user = useAppSelector(state => state.auth.user);
  
  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        {/* 欢迎区域 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            欢迎来到教授连接平台
          </h1>
          <p className="text-xl text-neutral-600 mb-8">
            {user ? `你好，${user.name}！` : '连接学者，分享知识'}
          </p>
          
          {user && (
            <div className="flex justify-center space-x-4">
              <Link to="/search">
                <Button variant="primary" size="lg">
                  开始搜索教授
                </Button>
              </Link>
              <Link to="/discovery">
                <Button variant="outline" size="lg">
                  发现新教授
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* 功能介绍 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">智能搜索</h3>
            <p className="text-neutral-600">
              通过多维度搜索找到最适合的教授，支持按学校、专业、研究领域筛选
            </p>
          </Card>
          
          <Card className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">个性推荐</h3>
            <p className="text-neutral-600">
              基于您的兴趣和背景，智能推荐相关领域的优秀教授
            </p>
          </Card>
          
          <Card className="text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold mb-2">社交验证</h3>
            <p className="text-neutral-600">
              通过认识教授的用户获得可信的联系渠道和专业咨询
            </p>
          </Card>
        </div>

        {/* 统计信息 */}
        <div className="bg-primary-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-primary-900 mb-6">
            平台数据
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary-600">1000+</div>
              <div className="text-primary-700">注册教授</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">50+</div>
              <div className="text-primary-700">合作高校</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">5000+</div>
              <div className="text-primary-700">用户连接</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">10000+</div>
              <div className="text-primary-700">成功匹配</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;