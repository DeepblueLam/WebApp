import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  selectCardStack, 
  selectCurrentIndex, 
  selectCanUndo,
  undoSwipe,
  startVerification 
} from '@/store/slices/discoverySlice';
import { addNotification } from '@/store/slices/uiSlice';
import SwipeCard from './SwipeCard';
import Button from '@/components/ui/Button';
import { cn } from '@/shared/utils/theme';

interface CardStackProps {
  onVerification?: (professor: any) => void;
  className?: string;
}

/**
 * 撤销图标
 */
const UndoIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
  </svg>
);

/**
 * 刷新图标
 */
const RefreshIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

/**
 * 空状态组件
 */
const EmptyState: React.FC<{ onRefresh: () => void }> = ({ onRefresh }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8">
    <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mb-6">
      <span className="text-4xl">🎯</span>
    </div>
    <h3 className="text-xl font-semibold text-neutral-900 mb-2">
      暂无更多教授
    </h3>
    <p className="text-neutral-500 mb-6">
      您已经浏览完所有推荐的教授，点击刷新获取更多推荐
    </p>
    <Button
      variant="primary"
      icon={<RefreshIcon />}
      onClick={onRefresh}
    >
      刷新推荐
    </Button>
  </div>
);

/**
 * 进度指示器组件
 */
const ProgressIndicator: React.FC<{ 
  current: number; 
  total: number; 
}> = ({ current, total }) => {
  const progress = total > 0 ? (current / total) * 100 : 0;
  
  return (
    <div className="w-full bg-neutral-200 rounded-full h-2 mb-4">
      <div 
        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
      <div className="text-center mt-2 text-sm text-neutral-600">
        {current} / {total}
      </div>
    </div>
  );
};

/**
 * 卡片栈容器组件
 */
const CardStack: React.FC<CardStackProps> = ({ 
  onVerification, 
  className 
}) => {
  const dispatch = useAppDispatch();
  const cardStack = useAppSelector(selectCardStack);
  const currentIndex = useAppSelector(selectCurrentIndex);
  const canUndo = useAppSelector(selectCanUndo);
  const [isLoading, setIsLoading] = useState(false);

  // 显示的卡片数量（当前卡片 + 后面2张预览）
  const VISIBLE_CARDS = 3;
  
  const visibleCards = cardStack.slice(currentIndex, currentIndex + VISIBLE_CARDS);
  const hasCards = visibleCards.length > 0;

  const handleSwipe = (direction: 'left' | 'right' | 'up') => {
    const currentProfessor = visibleCards[0];
    
    if (direction === 'right') {
      dispatch(addNotification({
        type: 'success',
        title: '已标记感兴趣',
        message: `您对 ${currentProfessor.name} 表示了兴趣`,
        duration: 2000,
      }));
    } else if (direction === 'up') {
      // 开始验证流程
      handleVerification(currentProfessor);
    }
  };

  const handleVerification = (professor: any) => {
    // 模拟获取验证问题
    const mockQuestions = [
      {
        id: '1',
        question: `${professor.name}教授主要研究哪个领域？`,
        options: professor.researchAreas.concat(['其他领域A', '其他领域B']).sort(() => Math.random() - 0.5),
      },
      {
        id: '2', 
        question: `${professor.name}教授在哪个大学任职？`,
        options: [professor.university, '其他大学A', '其他大学B', '其他大学C'].sort(() => Math.random() - 0.5),
      },
      {
        id: '3',
        question: `${professor.name}教授属于哪个院系？`,
        options: [professor.department, '其他院系A', '其他院系B', '其他院系C'].sort(() => Math.random() - 0.5),
      },
    ];

    dispatch(startVerification({
      professor,
      questions: mockQuestions,
    }));
    
    onVerification?.(professor);
  };

  const handleUndo = () => {
    dispatch(undoSwipe());
    dispatch(addNotification({
      type: 'info',
      title: '已撤销',
      message: '已撤销上一次操作',
      duration: 2000,
    }));
  };

  const handleRefresh = async () => {
    setIsLoading(true);
    // 模拟刷新推荐
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    dispatch(addNotification({
      type: 'info',
      title: '功能开发中',
      message: '推荐刷新功能正在开发中',
      duration: 3000,
    }));
    
    setIsLoading(false);
  };

  // 如果没有卡片，显示空状态
  if (!hasCards) {
    return (
      <div className={cn('w-full h-full', className)}>
        <EmptyState onRefresh={handleRefresh} />
      </div>
    );
  }

  return (
    <div className={cn('w-full h-full flex flex-col', className)}>
      {/* 进度指示器 */}
      <ProgressIndicator 
        current={currentIndex + 1} 
        total={cardStack.length} 
      />

      {/* 卡片区域 */}
      <div className="flex-1 relative">
        <div className="relative w-full h-full max-w-sm mx-auto">
          {visibleCards.map((professor, index) => {
            const isTop = index === 0;
            const zIndex = VISIBLE_CARDS - index;
            const scale = 1 - index * 0.05;
            const translateY = index * 8;
            
            return (
              <div
                key={`${professor.id}-${currentIndex + index}`}
                className="absolute inset-0"
                style={{
                  zIndex,
                  transform: `scale(${scale}) translateY(${translateY}px)`,
                  transformOrigin: 'center bottom',
                }}
              >
                <SwipeCard
                  professor={professor}
                  isTop={isTop}
                  onSwipe={handleSwipe}
                  onVerify={handleVerification}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="flex justify-center items-center space-x-4 pt-4">
        {/* 撤销按钮 */}
        <Button
          variant="outline"
          size="md"
          icon={<UndoIcon />}
          onClick={handleUndo}
          disabled={!canUndo}
        >
          撤销
        </Button>

        {/* 刷新按钮 */}
        <Button
          variant="outline"
          size="md"
          icon={<RefreshIcon />}
          onClick={handleRefresh}
          loading={isLoading}
        >
          刷新
        </Button>
      </div>

      {/* 操作提示 */}
      <div className="text-center mt-4 text-sm text-neutral-500">
        <p>👈 向左滑：不感兴趣 | 👍 向右滑：感兴趣 | ☝️ 向上滑：我认识</p>
      </div>
    </div>
  );
};

export default CardStack;