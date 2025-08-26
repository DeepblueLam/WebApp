import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../../shared/utils/theme';

export interface ModalProps {
  /** 是否显示模态框 */
  open: boolean;
  /** 关闭模态框的回调 */
  onClose?: () => void;
  /** 模态框标题 */
  title?: React.ReactNode;
  /** 模态框尺寸 */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** 是否显示关闭按钮 */
  closable?: boolean;
  /** 是否点击遮罩层关闭 */
  maskClosable?: boolean;
  /** 是否显示遮罩层 */
  mask?: boolean;
  /** 模态框底部 */
  footer?: React.ReactNode;
  /** 是否居中显示 */
  centered?: boolean;
  /** 是否可拖拽 */
  draggable?: boolean;
  /** 自定义样式类名 */
  className?: string;
  /** 遮罩层样式类名 */
  maskClassName?: string;
  /** 模态框内容样式类名 */
  bodyClassName?: string;
  /** z-index 值 */
  zIndex?: number;
  /** 子元素 */
  children?: React.ReactNode;
  /** 动画完成后的回调 */
  afterClose?: () => void;
  /** 销毁时是否清理DOM */
  destroyOnClose?: boolean;
}

/**
 * 关闭图标组件
 */
const CloseIcon: React.FC<{ onClick: () => void; className?: string }> = ({
  onClick,
  className,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'flex items-center justify-center w-6 h-6 text-neutral-400 hover:text-neutral-600 transition-colors rounded-md hover:bg-neutral-100',
      className
    )}
  >
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  </button>
);

/**
 * Modal 组件
 * 模态框组件，支持多种尺寸、位置和交互方式
 */
export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  size = 'md',
  closable = true,
  maskClosable = true,
  mask = true,
  footer,
  centered = true,
  draggable = false,
  className,
  maskClassName,
  bodyClassName,
  zIndex = 1400,
  children,
  afterClose,
  destroyOnClose = false,
  ...props
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // 处理ESC键关闭
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open && closable && onClose) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      // 阻止body滚动
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, closable, onClose]);

  // 处理遮罩层点击
  const handleMaskClick = (event: React.MouseEvent) => {
    if (
      maskClosable &&
      onClose &&
      event.target === modalRef.current
    ) {
      onClose();
    }
  };

  // 处理关闭动画完成
  useEffect(() => {
    if (!open && afterClose) {
      const timer = setTimeout(afterClose, 300); // 等待动画完成
      return () => clearTimeout(timer);
    }
  }, [open, afterClose]);

  // 如果不显示且设置了销毁，直接返回null
  if (!open && destroyOnClose) {
    return null;
  }

  // 尺寸映射
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full mx-4',
  };

  // 遮罩层样式
  const maskClasses = cn(
    'fixed inset-0 transition-opacity duration-300',
    mask ? 'bg-black bg-opacity-50' : 'bg-transparent',
    {
      'opacity-100': open,
      'opacity-0 pointer-events-none': !open,
    },
    maskClassName
  );

  // 模态框容器样式
  const modalClasses = cn(
    'fixed inset-0 z-modal flex transition-all duration-300',
    {
      'items-center justify-center': centered,
      'items-start justify-center pt-16': !centered,
    }
  );

  // 模态框内容样式
  const contentClasses = cn(
    'relative bg-white rounded-lg shadow-xl transform transition-all duration-300 max-h-[90vh] overflow-hidden',
    sizeClasses[size],
    {
      'scale-100 opacity-100': open,
      'scale-95 opacity-0': !open,
    },
    className
  );

  // 头部样式
  const headerClasses = cn(
    'flex items-center justify-between px-6 py-4 border-b border-neutral-200'
  );

  // 标题样式
  const titleClasses = cn(
    'text-lg font-semibold text-neutral-900 flex-1'
  );

  // 内容区域样式
  const bodyClasses = cn(
    'px-6 py-4 overflow-y-auto max-h-[60vh]',
    bodyClassName
  );

  // 底部样式
  const footerClasses = cn(
    'px-6 py-4 border-t border-neutral-200 bg-neutral-50'
  );

  // 创建模态框内容
  const modalContent = (
    <div
      ref={modalRef}
      className={modalClasses}
      style={{ zIndex }}
      onClick={handleMaskClick}
      {...props}
    >
      {/* 遮罩层 */}
      <div className={maskClasses} />
      
      {/* 模态框内容 */}
      <div
        ref={contentRef}
        className={contentClasses}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        {(title || closable) && (
          <div className={headerClasses}>
            {title && (
              <div className={titleClasses}>
                {title}
              </div>
            )}
            {closable && (
              <CloseIcon
                onClick={() => onClose?.()}
                className="ml-4"
              />
            )}
          </div>
        )}
        
        {/* 内容区域 */}
        <div className={bodyClasses}>
          {children}
        </div>
        
        {/* 底部 */}
        {footer && (
          <div className={footerClasses}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  // 使用Portal渲染到body
  return createPortal(modalContent, document.body);
};

Modal.displayName = 'Modal';

export default Modal;