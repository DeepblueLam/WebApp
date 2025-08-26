import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavorite } from '@/store/slices/professorsSlice';
import { addNotification } from '@/store/slices/uiSlice';
import { Professor } from '@/shared/types';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import Card from '@/components/ui/Card';
import { cn } from '@/shared/utils/theme';

interface ProfessorCardProps {
  professor: Professor;
  variant?: 'search' | 'swipe' | 'list' | 'grid';
  onConnect?: (professorId: string) => void;
  onViewDetail?: (professorId: string) => void;
  className?: string;
}

/**
 * 收藏图标
 */
const HeartIcon: React.FC<{ filled?: boolean }> = ({ filled = false }) => (
  <svg 
    className={cn('w-5 h-5', filled ? 'text-red-500' : 'text-neutral-400')} 
    fill={filled ? 'currentColor' : 'none'} 
    stroke="currentColor" 
    viewBox="0 0 24 24"
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
    />
  </svg>
);

/**
 * 连接图标
 */
const ConnectIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);

/**
 * 查看详情图标
 */
const ViewIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

/**
 * 研究领域标签组件
 */
const ResearchAreaTag: React.FC<{ area: string; size?: 'sm' | 'md' }> = ({ 
  area, 
  size = 'sm' 
}) => (
  <span className={cn(
    'inline-block px-2 py-1 rounded-full bg-primary-100 text-primary-700 font-medium',
    {
      'text-xs': size === 'sm',
      'text-sm': size === 'md',
    }
  )}>
    {area}
  </span>
);

/**
 * 统计信息组件
 */
const ProfessorStats: React.FC<{ stats: Professor['stats']; className?: string }> = ({ 
  stats, 
  className 
}) => (
  <div className={cn('flex items-center space-x-4 text-sm text-neutral-500', className)}>
    <span className="flex items-center">
      📚 {stats.totalPapers}篇论文
    </span>
    <span className="flex items-center">
      📈 {stats.totalCitations}次引用
    </span>
    <span className="flex items-center">
      🎯 H指数: {stats.hIndex}
    </span>
  </div>
);

/**
 * 教授卡片组件
 */
const ProfessorCard: React.FC<ProfessorCardProps> = ({
  professor,
  variant = 'search',
  onConnect,
  onViewDetail,
  className,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const favorites = useAppSelector((state: any) => state.professors.favorites);
  const isFavorite = favorites.some((p: any) => p.id === professor.id);

  const handleViewDetail = () => {
    if (onViewDetail) {
      onViewDetail(professor.id);
    } else {
      navigate(`/professor/${professor.id}`);
    }
  };

  const handleConnect = () => {
    if (onConnect) {
      onConnect(professor.id);
    } else {
      dispatch(addNotification({
        type: 'info',
        title: '功能开发中',
        message: '连接功能正在开发中',
        duration: 3000,
      }));
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleFavorite(professor));
    dispatch(addNotification({
      type: 'success',
      title: isFavorite ? '取消收藏' : '添加收藏',
      message: `${isFavorite ? '已取消收藏' : '已添加到收藏'} ${professor.name}`,
      duration: 2000,
    }));
  };

  // 根据变体决定卡片样式
  const cardVariant = variant === 'search' ? 'outlined' : 'elevated';
  const cardSize = variant === 'grid' ? 'sm' : 'md';

  return (
    <Card
      variant={cardVariant}
      size={cardSize}
      hover={variant !== 'swipe'}
      clickable={variant === 'list' || variant === 'grid'}
      onClick={variant === 'list' || variant === 'grid' ? handleViewDetail : undefined}
      className={cn('relative', className)}
    >
      {/* 收藏按钮 */}
      <button
        onClick={handleToggleFavorite}
        className="absolute top-3 right-3 p-2 rounded-full hover:bg-neutral-100 transition-colors z-10"
      >
        <HeartIcon filled={isFavorite} />
      </button>

      <div className={cn(
        'flex space-x-4',
        variant === 'grid' && 'flex-col space-x-0 space-y-3 text-center'
      )}>
        {/* 头像 */}
        <div className={cn(
          'flex-shrink-0',
          variant === 'grid' && 'flex justify-center'
        )}>
          <Avatar
            src={professor.avatar}
            alt={professor.name}
            size={variant === 'grid' ? 'xl' : 'lg'}
            showStatus
            status="online"
          />
        </div>

        {/* 信息区域 */}
        <div className="flex-1 min-w-0">
          {/* 基本信息 */}
          <div className={cn(
            'mb-3',
            variant === 'grid' && 'text-center'
          )}>
            <h3 className="text-lg font-semibold text-neutral-900 truncate">
              {professor.name}
            </h3>
            <p className="text-neutral-600 text-sm">
              {professor.title} · {professor.university}
            </p>
            <p className="text-neutral-500 text-sm">
              {professor.department}
            </p>
          </div>

          {/* 研究领域 */}
          {professor.researchAreas.length > 0 && (
            <div className="mb-3">
              <div className={cn(
                'flex flex-wrap gap-1',
                variant === 'grid' && 'justify-center'
              )}>
                {professor.researchAreas.slice(0, variant === 'grid' ? 2 : 3).map((area: string, index: number) => (
                  <ResearchAreaTag key={index} area={area} />
                ))}
                {professor.researchAreas.length > (variant === 'grid' ? 2 : 3) && (
                  <span className="text-xs text-neutral-400">
                    +{professor.researchAreas.length - (variant === 'grid' ? 2 : 3)}个领域
                  </span>
                )}
              </div>
            </div>
          )}

          {/* 统计信息 */}
          <ProfessorStats 
            stats={professor.stats} 
            className={cn(
              'mb-3',
              variant === 'grid' && 'justify-center text-xs'
            )} 
          />

          {/* 社交连接信息 */}
          {professor.socialConnections > 0 && (
            <div className={cn(
              'text-sm text-neutral-500 mb-3',
              variant === 'grid' && 'text-center text-xs'
            )}>
              👥 {professor.socialConnections}位用户认识这位教授
            </div>
          )}

          {/* 操作按钮 */}
          {variant === 'search' && (
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="outline"
                icon={<ViewIcon />}
                onClick={handleViewDetail}
              >
                查看详情
              </Button>
              <Button
                size="sm"
                variant="primary"
                icon={<ConnectIcon />}
                onClick={handleConnect}
              >
                我想了解
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* 网格视图底部按钮 */}
      {variant === 'grid' && (
        <div className="mt-4 pt-3 border-t border-neutral-200 flex space-x-2">
          <Button
            size="sm"
            variant="outline"
            icon={<ViewIcon />}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              handleViewDetail();
            }}
            block
          >
            详情
          </Button>
          <Button
            size="sm"
            variant="primary"
            icon={<ConnectIcon />}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              handleConnect();
            }}
            block
          >
            连接
          </Button>
        </div>
      )}
    </Card>
  );
};

export default ProfessorCard;