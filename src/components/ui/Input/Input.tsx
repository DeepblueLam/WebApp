import React, { forwardRef, useState } from 'react';
import { cn } from '../../../shared/utils/theme';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** 输入框尺寸 */
  size?: 'sm' | 'md' | 'lg';
  /** 输入框状态 */
  status?: 'default' | 'error' | 'success' | 'warning';
  /** 是否显示清除按钮 */
  allowClear?: boolean;
  /** 前缀图标 */
  prefix?: React.ReactNode;
  /** 后缀图标 */
  suffix?: React.ReactNode;
  /** 标签 */
  label?: string;
  /** 帮助文本 */
  helpText?: string;
  /** 错误信息 */
  error?: string;
  /** 是否为块级元素 */
  block?: boolean;
}

/**
 * 清除图标组件
 */
const ClearIcon: React.FC<{ onClick: () => void; className?: string }> = ({
  onClick,
  className,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'flex items-center justify-center w-4 h-4 text-neutral-400 hover:text-neutral-600 transition-colors',
      className
    )}
  >
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  </button>
);

/**
 * Input 组件
 * 基础输入框组件，支持多种尺寸、状态和扩展功能
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      status = 'default',
      allowClear = false,
      prefix,
      suffix,
      label,
      helpText,
      error,
      block = false,
      className,
      value,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(value || '');
    const [isFocused, setIsFocused] = useState(false);

    // 控制值的更新
    const currentValue = value !== undefined ? value : internalValue;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(e);
    };

    const handleClear = () => {
      const event = {
        target: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      
      if (value === undefined) {
        setInternalValue('');
      }
      onChange?.(event);
    };

    // 确定实际状态（错误优先级最高）
    const actualStatus = error ? 'error' : status;

    // 容器样式
    const containerClasses = cn('relative', {
      'w-full': block,
    });

    // 标签样式
    const labelClasses = cn(
      'block text-sm font-medium mb-1',
      {
        'text-neutral-700': actualStatus === 'default',
        'text-red-600': actualStatus === 'error',
        'text-green-600': actualStatus === 'success',
        'text-yellow-600': actualStatus === 'warning',
      }
    );

    // 输入框容器样式
    const inputContainerClasses = cn(
      'relative flex items-center',
      'border rounded-lg transition-all duration-200',
      'bg-white',
      {
        // 尺寸
        'h-8': size === 'sm',
        'h-10': size === 'md',
        'h-12': size === 'lg',
        
        // 状态样式
        'border-neutral-300 focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500':
          actualStatus === 'default',
        'border-red-300 focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500':
          actualStatus === 'error',
        'border-green-300 focus-within:border-green-500 focus-within:ring-1 focus-within:ring-green-500':
          actualStatus === 'success',
        'border-yellow-300 focus-within:border-yellow-500 focus-within:ring-1 focus-within:ring-yellow-500':
          actualStatus === 'warning',
        
        // 禁用状态
        'bg-neutral-50 cursor-not-allowed': disabled,
        
        // 焦点状态
        'ring-1': isFocused,
      }
    );

    // 输入框样式
    const inputClasses = cn(
      'flex-1 bg-transparent border-none outline-none',
      'placeholder:text-neutral-400',
      {
        // 尺寸和内边距
        'text-sm px-3': size === 'sm',
        'text-base px-3': size === 'md',
        'text-lg px-4': size === 'lg',
        
        // 前缀后缀间距调整
        'pl-1': prefix,
        'pr-1': suffix || (allowClear && currentValue),
        
        // 禁用状态
        'cursor-not-allowed text-neutral-500': disabled,
      }
    );

    // 前缀后缀样式
    const affixClasses = cn('flex items-center justify-center text-neutral-500', {
      'w-6 h-6 ml-2': size === 'sm',
      'w-5 h-5 ml-3': size === 'md',
      'w-6 h-6 ml-4': size === 'lg',
    });

    const suffixClasses = cn('flex items-center justify-center text-neutral-500', {
      'w-6 h-6 mr-2': size === 'sm',
      'w-5 h-5 mr-3': size === 'md',
      'w-6 h-6 mr-4': size === 'lg',
    });

    // 帮助文本样式
    const helpTextClasses = cn('mt-1 text-sm', {
      'text-neutral-500': actualStatus === 'default',
      'text-red-600': actualStatus === 'error',
      'text-green-600': actualStatus === 'success',
      'text-yellow-600': actualStatus === 'warning',
    });

    return (
      <div className={cn(containerClasses, className)}>
        {label && (
          <label className={labelClasses}>
            {label}
          </label>
        )}
        
        <div className={inputContainerClasses}>
          {prefix && (
            <div className={affixClasses}>
              {prefix}
            </div>
          )}
          
          <input
            ref={ref}
            value={currentValue}
            onChange={handleChange}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            disabled={disabled}
            className={inputClasses}
            {...props}
          />
          
          {allowClear && currentValue && !disabled && (
            <div className={suffixClasses}>
              <ClearIcon onClick={handleClear} />
            </div>
          )}
          
          {suffix && (
            <div className={suffixClasses}>
              {suffix}
            </div>
          )}
        </div>
        
        {(helpText || error) && (
          <div className={helpTextClasses}>
            {error || helpText}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;