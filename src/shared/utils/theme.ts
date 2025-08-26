import classNames from 'classnames';
import { colors, spacing, typography, shadows, borderRadius, animation } from '../constants/design-tokens';

/**
 * 类名组合工具函数
 * 基于 classnames 库，支持字符串、对象、数组等多种形式
 */
export const cn = classNames;

/**
 * 创建响应式类名
 */
export const responsive = (base: string, sm?: string, md?: string, lg?: string, xl?: string): string => {
  const classes = [base];
  if (sm) classes.push(`sm:${sm}`);
  if (md) classes.push(`md:${md}`);
  if (lg) classes.push(`lg:${lg}`);
  if (xl) classes.push(`xl:${xl}`);
  return classes.join(' ');
};

/**
 * 主题相关的工具函数
 */
export const theme = {
  // 获取颜色值
  color: (colorPath: string): string => {
    const [colorName, shade] = colorPath.split('.');
    if (shade) {
      return (colors as any)[colorName]?.[shade] || colorPath;
    }
    return (colors as any)[colorName] || colorPath;
  },

  // 获取间距值
  spacing: (space: keyof typeof spacing): string => {
    return spacing[space];
  },

  // 获取字体大小
  fontSize: (size: keyof typeof typography.fontSize): string => {
    return typography.fontSize[size];
  },

  // 获取字体重量
  fontWeight: (weight: keyof typeof typography.fontWeight): number => {
    return typography.fontWeight[weight];
  },

  // 获取阴影
  shadow: (shadow: keyof typeof shadows): string => {
    return shadows[shadow];
  },

  // 获取圆角
  borderRadius: (radius: keyof typeof borderRadius): string => {
    return borderRadius[radius];
  },

  // 获取动画时长
  duration: (duration: keyof typeof animation.duration): string => {
    return animation.duration[duration];
  },

  // 获取动画缓动
  easing: (easing: keyof typeof animation.easing): string => {
    return animation.easing[easing];
  },
};

/**
 * CSS-in-JS 样式生成器
 */
export const createStyles = {
  // 创建按钮样式
  button: (variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary', size: 'sm' | 'md' | 'lg' = 'md') => ({
    padding: size === 'sm' ? '8px 16px' : size === 'md' ? '12px 24px' : '16px 32px',
    fontSize: theme.fontSize(size === 'sm' ? 'sm' : size === 'md' ? 'base' : 'lg'),
    fontWeight: theme.fontWeight('medium'),
    borderRadius: theme.borderRadius('md'),
    border: 'none',
    cursor: 'pointer',
    transition: `all ${theme.duration('normal')} ${theme.easing('easeInOut')}`,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    
    ...(variant === 'primary' && {
      backgroundColor: theme.color('primary.500'),
      color: theme.color('neutral.0'),
      '&:hover': {
        backgroundColor: theme.color('primary.600'),
      },
    }),
    
    ...(variant === 'secondary' && {
      backgroundColor: theme.color('neutral.100'),
      color: theme.color('neutral.900'),
      '&:hover': {
        backgroundColor: theme.color('neutral.200'),
      },
    }),
    
    ...(variant === 'outline' && {
      backgroundColor: 'transparent',
      color: theme.color('primary.500'),
      border: `1px solid ${theme.color('primary.500')}`,
      '&:hover': {
        backgroundColor: theme.color('primary.50'),
      },
    }),
    
    ...(variant === 'ghost' && {
      backgroundColor: 'transparent',
      color: theme.color('primary.500'),
      '&:hover': {
        backgroundColor: theme.color('primary.50'),
      },
    }),
  }),

  // 创建卡片样式
  card: (variant: 'outlined' | 'filled' | 'elevated' = 'outlined') => ({
    borderRadius: theme.borderRadius('lg'),
    padding: theme.spacing('lg'),
    
    ...(variant === 'outlined' && {
      border: `1px solid ${theme.color('neutral.200')}`,
      backgroundColor: theme.color('neutral.0'),
    }),
    
    ...(variant === 'filled' && {
      backgroundColor: theme.color('neutral.50'),
    }),
    
    ...(variant === 'elevated' && {
      backgroundColor: theme.color('neutral.0'),
      boxShadow: theme.shadow('md'),
    }),
  }),

  // 创建输入框样式
  input: (size: 'sm' | 'md' | 'lg' = 'md', state: 'default' | 'error' | 'success' = 'default') => ({
    width: '100%',
    padding: size === 'sm' ? '8px 12px' : size === 'md' ? '12px 16px' : '16px 20px',
    fontSize: theme.fontSize(size === 'sm' ? 'sm' : 'base'),
    borderRadius: theme.borderRadius('md'),
    border: `1px solid ${
      state === 'error' ? theme.color('semantic.error') :
      state === 'success' ? theme.color('semantic.success') :
      theme.color('neutral.300')
    }`,
    outline: 'none',
    transition: `all ${theme.duration('normal')} ${theme.easing('easeInOut')}`,
    
    '&:focus': {
      borderColor: state === 'error' ? theme.color('semantic.error') :
                   state === 'success' ? theme.color('semantic.success') :
                   theme.color('primary.500'),
      boxShadow: `0 0 0 3px ${
        state === 'error' ? theme.color('semantic.error') + '20' :
        state === 'success' ? theme.color('semantic.success') + '20' :
        theme.color('primary.500') + '20'
      }`,
    },
  }),

  // 创建模态框样式
  modal: () => ({
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1400,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
    '& .modal-backdrop': {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    
    '& .modal-content': {
      position: 'relative' as const,
      backgroundColor: theme.color('neutral.0'),
      borderRadius: theme.borderRadius('xl'),
      boxShadow: theme.shadow('2xl'),
      maxWidth: '90vw',
      maxHeight: '90vh',
      overflow: 'auto',
    },
  }),
};

/**
 * 常用的组合样式
 */
export const commonStyles = {
  // Flexbox 相关
  flexCenter: 'flex items-center justify-center',
  flexBetween: 'flex items-center justify-between',
  flexStart: 'flex items-center justify-start',
  flexEnd: 'flex items-center justify-end',
  flexCol: 'flex flex-col',
  flexColCenter: 'flex flex-col items-center justify-center',
  
  // 文本相关
  textCenter: 'text-center',
  textLeft: 'text-left',
  textRight: 'text-right',
  textTruncate: 'truncate',
  textEllipsis: 'text-ellipsis overflow-hidden',
  
  // 尺寸相关
  fullWidth: 'w-full',
  fullHeight: 'h-full',
  fullSize: 'w-full h-full',
  
  // 位置相关
  absolute: 'absolute',
  relative: 'relative',
  fixed: 'fixed',
  sticky: 'sticky',
  
  // 圆形
  circle: 'rounded-full',
  
  // 隐藏/显示
  hidden: 'hidden',
  visible: 'visible',
  
  // 响应式隐藏
  hiddenMobile: 'hidden md:block',
  hiddenDesktop: 'block md:hidden',
  
  // 过渡动画
  transition: 'transition-all duration-300 ease-in-out',
  transitionFast: 'transition-all duration-150 ease-in-out',
  transitionSlow: 'transition-all duration-500 ease-in-out',
};

/**
 * 断点工具函数
 */
export const breakpoint = {
  up: (bp: 'sm' | 'md' | 'lg' | 'xl' | '2xl') => `@media (min-width: ${
    bp === 'sm' ? '640px' :
    bp === 'md' ? '768px' :
    bp === 'lg' ? '1024px' :
    bp === 'xl' ? '1280px' :
    '1536px'
  })`,
  
  down: (bp: 'sm' | 'md' | 'lg' | 'xl' | '2xl') => `@media (max-width: ${
    bp === 'sm' ? '639px' :
    bp === 'md' ? '767px' :
    bp === 'lg' ? '1023px' :
    bp === 'xl' ? '1279px' :
    '1535px'
  })`,
};