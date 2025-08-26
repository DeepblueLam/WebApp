import React, { forwardRef } from 'react';
import { cn } from '../../../shared/utils/theme';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 卡片变体 */
  variant?: 'outlined' | 'filled' | 'elevated';
  /** 卡片尺寸 */
  size?: 'sm' | 'md' | 'lg';
  /** 是否可悬浮 */
  hover?: boolean;
  /** 是否可点击 */
  clickable?: boolean;
  /** 是否显示边框 */
  bordered?: boolean;
  /** 圆角大小 */
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** 阴影大小 */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /** 卡片头部 */
  header?: React.ReactNode;
  /** 卡片底部 */
  footer?: React.ReactNode;
  /** 是否有内边距 */
  padding?: boolean;
  /** 子元素 */
  children?: React.ReactNode;
}

/**
 * Card 组件
 * 基础卡片组件，支持多种变体、尺寸和状态
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'outlined',
      size = 'md',
      hover = false,
      clickable = false,
      bordered = true,
      rounded = 'lg',
      shadow = 'none',
      header,
      footer,
      padding = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // 基础样式
    const baseClasses = [
      'bg-white',
      'transition-all',
      'duration-300',
      'ease-in-out',
    ];

    // 变体样式
    const variantClasses = {
      outlined: [
        'border',
        'border-neutral-200',
      ],
      filled: [
        'bg-neutral-50',
        'border',
        'border-neutral-100',
      ],
      elevated: [
        'shadow-md',
        'border',
        'border-neutral-100',
      ],
    };

    // 圆角样式
    const roundedClasses = {
      none: [],
      sm: ['rounded-sm'],
      md: ['rounded-md'],
      lg: ['rounded-lg'],
      xl: ['rounded-xl'],
      full: ['rounded-full'],
    };

    // 阴影样式
    const shadowClasses = {
      none: [],
      sm: ['shadow-sm'],
      md: ['shadow-md'],
      lg: ['shadow-lg'],
      xl: ['shadow-xl'],
    };

    // 尺寸相关的内边距
    const paddingClasses = {
      sm: padding ? ['p-4'] : [],
      md: padding ? ['p-6'] : [],
      lg: padding ? ['p-8'] : [],
    };

    // 悬浮效果
    const hoverClasses = hover
      ? [
          'hover:shadow-lg',
          'hover:-translate-y-1',
          'hover:border-neutral-300',
        ]
      : [];

    // 可点击样式
    const clickableClasses = clickable
      ? [
          'cursor-pointer',
          'active:scale-[0.98]',
          'focus:outline-none',
          'focus:ring-2',
          'focus:ring-primary-500',
          'focus:ring-offset-2',
        ]
      : [];

    // 边框样式
    const borderClasses = bordered
      ? variant === 'outlined'
        ? variantClasses.outlined
        : variant === 'filled'
        ? variantClasses.filled
        : variantClasses.elevated
      : [];

    // 组合所有样式类
    const cardClasses = cn(
      ...baseClasses,
      ...borderClasses,
      ...roundedClasses[rounded],
      ...shadowClasses[shadow],
      ...paddingClasses[size],
      ...hoverClasses,
      ...clickableClasses,
      className
    );

    // 头部样式
    const headerClasses = cn(
      'border-b border-neutral-200',
      {
        'px-4 py-3': size === 'sm',
        'px-6 py-4': size === 'md',
        'px-8 py-5': size === 'lg',
        '-mx-4 -mt-4 mb-4': size === 'sm' && padding,
        '-mx-6 -mt-6 mb-6': size === 'md' && padding,
        '-mx-8 -mt-8 mb-8': size === 'lg' && padding,
      }
    );

    // 底部样式
    const footerClasses = cn(
      'border-t border-neutral-200',
      {
        'px-4 py-3': size === 'sm',
        'px-6 py-4': size === 'md',
        'px-8 py-5': size === 'lg',
        '-mx-4 -mb-4 mt-4': size === 'sm' && padding,
        '-mx-6 -mb-6 mt-6': size === 'md' && padding,
        '-mx-8 -mb-8 mt-8': size === 'lg' && padding,
      }
    );

    // 内容区域样式
    const contentClasses = cn('flex-1');

    return (
      <div
        ref={ref}
        className={cardClasses}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        {...props}
      >
        {header && (
          <div className={headerClasses}>
            {header}
          </div>
        )}
        
        <div className={contentClasses}>
          {children}
        </div>
        
        {footer && (
          <div className={footerClasses}>
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;