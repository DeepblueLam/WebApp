import React, { forwardRef } from 'react';
import { cn } from '../../../shared/utils/theme';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 按钮变体 */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /** 按钮尺寸 */
  size?: 'sm' | 'md' | 'lg';
  /** 是否加载中 */
  loading?: boolean;
  /** 按钮图标 */
  icon?: React.ReactNode;
  /** 图标位置 */
  iconPosition?: 'left' | 'right';
  /** 是否为圆形按钮 */
  round?: boolean;
  /** 是否为块级按钮 */
  block?: boolean;
  /** 子元素 */
  children?: React.ReactNode;
}

/**
 * 加载中的旋转器组件
 */
const Spinner: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={cn('animate-spin', className)}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

/**
 * Button 组件
 * 基础按钮组件，支持多种变体、尺寸和状态
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconPosition = 'left',
      round = false,
      block = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // 基础样式
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'transition-all',
      'duration-300',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    // 变体样式
    const variantClasses = {
      primary: [
        'bg-primary-500',
        'text-white',
        'border-transparent',
        'hover:bg-primary-600',
        'focus:ring-primary-500',
        'active:bg-primary-700',
      ],
      secondary: [
        'bg-neutral-100',
        'text-neutral-900',
        'border-transparent',
        'hover:bg-neutral-200',
        'focus:ring-neutral-500',
        'active:bg-neutral-300',
      ],
      outline: [
        'bg-transparent',
        'text-primary-500',
        'border',
        'border-primary-500',
        'hover:bg-primary-50',
        'focus:ring-primary-500',
        'active:bg-primary-100',
      ],
      ghost: [
        'bg-transparent',
        'text-primary-500',
        'border-transparent',
        'hover:bg-primary-50',
        'focus:ring-primary-500',
        'active:bg-primary-100',
      ],
      danger: [
        'bg-red-500',
        'text-white',
        'border-transparent',
        'hover:bg-red-600',
        'focus:ring-red-500',
        'active:bg-red-700',
      ],
    };

    // 尺寸样式
    const sizeClasses = {
      sm: ['text-sm', 'px-3', 'py-2', 'min-h-[32px]'],
      md: ['text-base', 'px-4', 'py-2', 'min-h-[40px]'],
      lg: ['text-lg', 'px-6', 'py-3', 'min-h-[48px]'],
    };

    // 圆角样式
    const roundedClasses = round
      ? ['rounded-full']
      : size === 'sm'
      ? ['rounded-md']
      : ['rounded-lg'];

    // 块级样式
    const blockClasses = block ? ['w-full'] : [];

    // 组合所有样式类
    const buttonClasses = cn(
      ...baseClasses,
      ...variantClasses[variant],
      ...sizeClasses[size],
      ...roundedClasses,
      ...blockClasses,
      className
    );

    // 图标尺寸
    const iconSize = size === 'sm' ? 16 : size === 'md' ? 18 : 20;

    // 渲染内容
    const renderContent = () => {
      if (loading) {
        return (
          <>
            <Spinner
              className={cn('mr-2', {
                'w-4 h-4': size === 'sm',
                'w-5 h-5': size === 'md',
                'w-6 h-6': size === 'lg',
              })}
            />
            {children}
          </>
        );
      }

      if (icon && iconPosition === 'left') {
        return (
          <>
            <span
              className={cn('flex-shrink-0', {
                'mr-1': size === 'sm',
                'mr-2': size === 'md' || size === 'lg',
              })}
              style={{ width: iconSize, height: iconSize }}
            >
              {icon}
            </span>
            {children}
          </>
        );
      }

      if (icon && iconPosition === 'right') {
        return (
          <>
            {children}
            <span
              className={cn('flex-shrink-0', {
                'ml-1': size === 'sm',
                'ml-2': size === 'md' || size === 'lg',
              })}
              style={{ width: iconSize, height: iconSize }}
            >
              {icon}
            </span>
          </>
        );
      }

      return children;
    };

    return (
      <button
        ref={ref}
        className={buttonClasses}
        disabled={disabled || loading}
        {...props}
      >
        {renderContent()}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;