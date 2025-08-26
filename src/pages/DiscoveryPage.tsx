import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setCardStack } from '@/store/slices/discoverySlice';
import CardStack from '@/modules/discovery/components/CardStack';
import { Professor } from '@/shared/types';

/**
 * 发现页面组件
 */
const DiscoveryPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const cardStack = useAppSelector(state => state.discovery.cardStack);
  
  // 模拟推荐数据
  const mockProfessors: Professor[] = [
    {
      id: '1',
      name: 'Dr. Emily Zhang',
      title: '教授',
      university: '上海交通大学',
      department: '电子信息与电气工程学院',
      bio: 'Dr. Zhang是人工智能领域的知名专家，专注于深度学习和计算机视觉研究，已发表超过100篇高质量论文。',
      researchAreas: ['深度学习', '计算机视觉', '神经网络'],
      keywords: ['deep learning', 'computer vision'],
      stats: {
        totalPapers: 120,
        totalCitations: 3500,
        hIndex: 45,
        recentPapers: 12,
      },
      socialConnections: 25,
      lastUpdated: '2024-01-01',
      publications: [],
    },
    {
      id: '2',
      name: 'Dr. Michael Wang',
      title: '副教授',
      university: '浙江大学',
      department: '计算机科学与技术学院',
      bio: 'Dr. Wang专注于自然语言处理和知识图谱研究，在多个国际顶级会议上发表论文。',
      researchAreas: ['自然语言处理', '知识图谱', '信息抽取'],
      keywords: ['NLP', 'knowledge graph'],
      stats: {
        totalPapers: 68,
        totalCitations: 1850,
        hIndex: 28,
        recentPapers: 7,
      },
      socialConnections: 18,
      lastUpdated: '2024-01-01',
      publications: [],
    },
    {
      id: '3',
      name: 'Dr. Sarah Liu',
      title: '教授',
      university: '中科院计算所',
      department: '智能信息处理重点实验室',
      bio: 'Dr. Liu是机器学习理论研究的专家，在算法优化和理论分析方面有重要贡献。',
      researchAreas: ['机器学习理论', '算法优化', '统计学习'],
      keywords: ['machine learning theory', 'optimization'],
      stats: {
        totalPapers: 95,
        totalCitations: 2800,
        hIndex: 38,
        recentPapers: 9,
      },
      socialConnections: 22,
      lastUpdated: '2024-01-01',
      publications: [],
    },
  ];

  useEffect(() => {
    // 初始化卡片栈
    if (cardStack.length === 0) {
      dispatch(setCardStack(mockProfessors));
    }
  }, [dispatch, cardStack.length]);

  const handleVerification = (professor: Professor) => {
    // 验证逻辑在CardStack组件内部处理
    console.log('开始验证:', professor.name);
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            发现教授
          </h1>
          <p className="text-neutral-600">
            滑动卡片发现您感兴趣的教授
          </p>
        </div>

        {/* 卡片栈容器 */}
        <div className="max-w-lg mx-auto" style={{ height: '600px' }}>
          <CardStack 
            onVerification={handleVerification}
            className="h-full"
          />
        </div>

        {/* 功能说明 */}
        <div className="mt-8 max-w-lg mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">
              操作指南
            </h3>
            <div className="space-y-3 text-sm text-neutral-600">
              <div className="flex items-center">
                <span className="text-2xl mr-3">👈</span>
                <span>向左滑动：对此教授不感兴趣</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-3">👉</span>
                <span>向右滑动：对此教授感兴趣</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-3">☝️</span>
                <span>向上滑动：我认识这位教授</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryPage;