import React, { useState } from 'react';
import { cn } from '../../../shared/utils/theme';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 头像大小 */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** 头像形状 */
  shape?: 'circle' | 'square';
  /** 头像图片地址 */
  src?: string;
  /** 图片加载失败时的替代图片 */
  fallbackSrc?: string;
  /** 替代文本（用于生成字母头像） */
  alt?: string;
  /** 图标（当没有图片时显示） */
  icon?: React.ReactNode;
  /** 自定义背景色 */
  backgroundColor?: string;
  /** 自定义文字颜色 */
  textColor?: string;
  /** 是否可点击 */
  clickable?: boolean;
  /** 是否显示边框 */
  bordered?: boolean;
  /** 是否显示在线状态 */
  showStatus?: boolean;
  /** 在线状态 */
  status?: 'online' | 'offline' | 'away' | 'busy';
  /** 点击事件 */
  onClick?: () => void;
  /** 子元素 */
  children?: React.ReactNode;
}

/**
 * 默认头像图标
 */
const DefaultAvatarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>
);

/**
 * 生成字母头像
 */
const generateLetterAvatar = (name: string): string => {
  if (!name) return '';
  
  // 分割姓名并取首字母
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  
  return name.charAt(0).toUpperCase();
};

/**
 * 生成背景色
 */
const generateBackgroundColor = (name: string): string => {
  if (!name) return '#94a3b8'; // neutral-400
  
  const colors = [
    '#ef4444', // red-500
    '#f97316', // orange-500
    '#f59e0b', // amber-500
    '#eab308', // yellow-500
    '#84cc16', // lime-500
    '#22c55e', // green-500
    '#10b981', // emerald-500
    '#14b8a6', // teal-500
    '#06b6d4', // cyan-500
    '#0ea5e9', // sky-500
    '#3b82f6', // blue-500
    '#6366f1', // indigo-500
    '#8b5cf6', // violet-500
    '#a855f7', // purple-500
    '#d946ef', // fuchsia-500
    '#ec4899', // pink-500
    '#f43f5e', // rose-500
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

/**
 * Avatar 组件
 * 头像组件，支持图片、字母、图标等多种显示方式
 */
export const Avatar: React.FC<AvatarProps> = ({
  size = 'md',
  shape = 'circle',
  src,
  fallbackSrc,
  alt = '',
  icon,
  backgroundColor,
  textColor = '#ffffff',
  clickable = false,
  bordered = false,
  showStatus = false,
  status = 'offline',
  onClick,
  className,
  children,
  ...props
}) => {
  const [imgError, setImgError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);

  // 尺寸映射
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl',
  };

  // 形状样式
  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-lg',
  };

  // 基础样式
  const baseClasses = cn(
    'relative inline-flex items-center justify-center overflow-hidden',
    'bg-neutral-100 text-neutral-600',
    'transition-all duration-200',
    sizeClasses[size],
    shapeClasses[shape],
    {
      'border-2 border-white shadow-sm': bordered,
      'cursor-pointer hover:opacity-80 active:scale-95': clickable,
      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2': clickable,
    },
    className
  );

  // 状态指示器样式
  const statusSize = {
    xs: 'w-2 h-2',
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-4 h-4',
  };

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-neutral-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };

  const statusClasses = cn(
    'absolute bottom-0 right-0 rounded-full border-2 border-white',
    statusSize[size],
    statusColors[status]
  );

  // 处理图片错误
  const handleImageError = () => {
    setImgError(true);
  };

  const handleFallbackError = () => {
    setFallbackError(true);
  };

  // 决定显示内容
  const renderContent = () => {
    // 如果有子元素，优先显示子元素
    if (children) {
      return children;
    }

    // 如果有图片且没有错误，显示图片
    if (src && !imgError) {
      return (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      );
    }

    // 如果有备用图片且主图片错误但备用图片没错误，显示备用图片
    if (fallbackSrc && imgError && !fallbackError) {
      return (
        <img
          src={fallbackSrc}
          alt={alt}
          className="w-full h-full object-cover"
          onError={handleFallbackError}
        />
      );
    }

    // 如果有图标，显示图标
    if (icon) {
      return (
        <span className={cn('w-1/2 h-1/2', textColor && `text-[${textColor}]`)}>
          {icon}
        </span>
      );
    }

    // 如果有alt文本，生成字母头像
    if (alt) {
      const letters = generateLetterAvatar(alt);
      const bgColor = backgroundColor || generateBackgroundColor(alt);
      
      return (
        <span
          className={cn('font-medium', textColor && `text-[${textColor}]`)}
          style={{
            backgroundColor: bgColor,
            color: textColor,
          }}
        >
          {letters}
        </span>
      );
    }

    // 默认显示图标
    return (
      <DefaultAvatarIcon className={cn('w-1/2 h-1/2', textColor && `text-[${textColor}]`)} />
    );
  };

  // 设置背景色（仅在显示字母头像时）
  const avatarStyle = alt && !src && !icon && !children
    ? {
        backgroundColor: backgroundColor || generateBackgroundColor(alt),
        color: textColor,
      }
    : {};

  return (
    <div
      className={baseClasses}
      style={avatarStyle}
      onClick={clickable ? onClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      {...props}
    >
      {renderContent()}
      
      {/* 状态指示器 */}
      {showStatus && (
        <div className={statusClasses} />
      )}
    </div>
  );
};

Avatar.displayName = 'Avatar';

export default Avatar;