import React from 'react';
import { useParams } from 'react-router-dom';

/**
 * 教授详情页面组件
 */
const ProfessorDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-neutral-900 mb-6">
          教授详情
        </h1>
        <p className="text-neutral-600">
          教授ID: {id}
        </p>
        <div className="mt-8">
          <p className="text-neutral-500">
            此页面正在开发中...
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfessorDetailPage;