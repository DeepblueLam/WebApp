import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { swipeCard, undoSwipe } from '../../../store/slices/discoverySlice';
import { Professor } from '../../../shared/types';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import { cn } from '../../../shared/utils/theme';

interface SwipeCardProps {
  professor: Professor;
  isTop?: boolean;
  onSwipe?: (direction: 'left' | 'right' | 'up') => void;
  onVerify?: (professor: Professor) => void;
}

/**
 * 滑动指示器组件
 */
const SwipeIndicator: React.FC<{
  direction: 'left' | 'right' | 'up';
  opacity: number;
}> = ({ direction, opacity }) => {
  const config = {
    left: { label: '不感兴趣', color: 'bg-red-500', icon: '👎' },
    right: { label: '感兴趣', color: 'bg-green-500', icon: '👍' },
    up: { label: '我认识', color: 'bg-blue-500', icon: '🤝' },
  };

  const { label, color, icon } = config[direction];

  return (
    <div
      className={cn(
        'absolute inset-0 flex items-center justify-center rounded-xl',
        color
      )}
      style={{ opacity }}
    >
      <div className="text-white text-center">
        <div className="text-4xl mb-2">{icon}</div>
        <div className="text-xl font-bold">{label}</div>
      </div>
    </div>
  );
};

/**
 * 研究领域标签
 */
const ResearchTag: React.FC<{ area: string }> = ({ area }) => (
  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
    {area}
  </span>
);

/**
 * 滑动卡片组件
 */
const SwipeCard: React.FC<SwipeCardProps> = ({
  professor,
  isTop = false,
  onSwipe,
  onVerify,
}) => {
  const dispatch = useAppDispatch();
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | 'up' | null>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  
  // 滑动指示器透明度
  const leftOpacity = useTransform(x, [-150, -50, 0], [1, 0.5, 0]);
  const rightOpacity = useTransform(x, [0, 50, 150], [0, 0.5, 1]);
  const upOpacity = useTransform(y, [-100, -50, 0], [1, 0.5, 0]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 100;
    const velocity = info.velocity;
    
    let direction: 'left' | 'right' | 'up' | null = null;

    // 根据距离和速度判断滑动方向
    if (Math.abs(info.offset.x) > threshold || Math.abs(velocity.x) > 500) {
      direction = info.offset.x > 0 ? 'right' : 'left';
    } else if (info.offset.y < -threshold || velocity.y < -500) {
      direction = 'up';
    }

    if (direction) {
      setExitDirection(direction);
      handleSwipe(direction);
    }
  };

  const handleSwipe = (direction: 'left' | 'right' | 'up') => {
    if (direction === 'up') {
      // 声称认识，触发验证
      onVerify?.(professor);
    }
    
    // 触发滑动事件
    onSwipe?.(direction);
    dispatch(swipeCard(direction));
  };

  // 手动滑动函数
  const handleManualSwipe = (direction: 'left' | 'right' | 'up') => {
    setExitDirection(direction);
    setTimeout(() => handleSwipe(direction), 150);
  };

  // 卡片退出动画
  const exitVariants = {
    left: { x: -300, rotate: -30, opacity: 0 },
    right: { x: 300, rotate: 30, opacity: 0 },
    up: { y: -300, opacity: 0 },
  };

  return (
    <motion.div
      className={cn(
        'absolute inset-0 cursor-grab active:cursor-grabbing',
        !isTop && 'pointer-events-none'
      )}
      style={{ x, y, rotate }}
      drag={isTop}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      animate={exitDirection ? exitVariants[exitDirection] : { x: 0, y: 0, rotate: 0 }}
      transition={{ duration: 0.3 }}
      whileDrag={{ scale: 1.05 }}
    >
      <div className="relative w-full h-full bg-white rounded-xl shadow-xl overflow-hidden">
        {/* 滑动指示器 */}
        {isTop && (
          <>
            <motion.div style={{ opacity: leftOpacity }}>
              <SwipeIndicator direction="left" opacity={1} />
            </motion.div>
            <motion.div style={{ opacity: rightOpacity }}>
              <SwipeIndicator direction="right" opacity={1} />
            </motion.div>
            <motion.div style={{ opacity: upOpacity }}>
              <SwipeIndicator direction="up" opacity={1} />
            </motion.div>
          </>
        )}

        {/* 卡片内容 */}
        <div className="relative h-full flex flex-col p-6">
          {/* 顶部：头像和基本信息 */}
          <div className="flex items-center space-x-4 mb-6">
            <Avatar
              src={professor.avatar}
              alt={professor.name}
              size="xl"
              showStatus
              status="online"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-neutral-900">{professor.name}</h2>
              <p className="text-lg text-neutral-600">{professor.title}</p>
              <p className="text-neutral-500">
                {professor.university} · {professor.department}
              </p>
            </div>
          </div>

          {/* 研究领域 */}
          {professor.researchAreas.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-neutral-700 mb-3">研究领域</h3>
              <div className="flex flex-wrap gap-2">
                {professor.researchAreas.slice(0, 6).map((area, index) => (
                  <ResearchTag key={index} area={area} />
                ))}
                {professor.researchAreas.length > 6 && (
                  <span className="text-sm text-neutral-400">
                    +{professor.researchAreas.length - 6}个
                  </span>
                )}
              </div>
            </div>
          )}

          {/* 统计信息 */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {professor.stats.totalPapers}
              </div>
              <div className="text-sm text-neutral-500">论文</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {professor.stats.totalCitations}
              </div>
              <div className="text-sm text-neutral-500">引用</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                {professor.stats.hIndex}
              </div>
              <div className="text-sm text-neutral-500">H指数</div>
            </div>
          </div>

          {/* 简介 */}
          {professor.bio && (
            <div className="mb-6 flex-1">
              <h3 className="text-sm font-semibold text-neutral-700 mb-2">个人简介</h3>
              <p className="text-neutral-600 text-sm line-clamp-4">
                {professor.bio}
              </p>
            </div>
          )}

          {/* 社交连接 */}
          {professor.socialConnections > 0 && (
            <div className="mb-6">
              <div className="flex items-center text-sm text-neutral-500">
                <span className="mr-2">👥</span>
                <span>{professor.socialConnections}位用户认识这位教授</span>
              </div>
            </div>
          )}

          {/* 底部：操作按钮 */}
          {isTop && (
            <div className="flex justify-center space-x-4 mt-auto">
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleManualSwipe('left')}
                className="w-16 h-16 rounded-full p-0 border-red-300 text-red-500 hover:bg-red-50"
              >
                <span className="text-2xl">👎</span>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleManualSwipe('up')}
                className="w-16 h-16 rounded-full p-0 border-blue-300 text-blue-500 hover:bg-blue-50"
              >
                <span className="text-2xl">🤝</span>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleManualSwipe('right')}
                className="w-16 h-16 rounded-full p-0 border-green-300 text-green-500 hover:bg-green-50"
              >
                <span className="text-2xl">👍</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SwipeCard;