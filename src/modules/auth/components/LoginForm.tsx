import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch } from '../../../store/hooks';
import { loginStart, loginSuccess, loginFailure } from '../../../store/slices/authSlice';
import { useLoginMutation } from '../../../store/api';
import { addNotification } from '../../../store/slices/uiSlice';
import { Button } from '../../../components/ui/Button/Button';
import { Input } from '../../../components/ui/Input/Input';
import { Card } from '../../../components/ui/Card/Card';
import { cn } from '../../../shared/utils/theme';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

/**
 * 邮箱图标
 */
const EmailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
  </svg>
);

/**
 * 密码图标
 */
const PasswordIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

/**
 * 登录表单组件
 */
const LoginForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [loginMutation, { isLoading }] = useLoginMutation();
  
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  
  const [errors, setErrors] = useState<Partial<LoginFormData>>({});
  const [showPassword, setShowPassword] = useState(false);

  // 从location state获取重定向路径
  const from = (location.state as any)?.from || '/';

  const handleInputChange = (field: keyof LoginFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // 清除对应的错误信息
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginFormData> = {};

    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    if (!formData.password.trim()) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码长度不能少于6位';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    dispatch(loginStart());

    try {
      const result = await loginMutation({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      }).unwrap();

      dispatch(loginSuccess({
        user: result.data.user,
        token: result.data.token,
        rememberMe: formData.rememberMe,
      }));

      dispatch(addNotification({
        type: 'success',
        title: '登录成功',
        message: `欢迎回来，${result.data.user.name}！`,
        duration: 3000,
      }));

      navigate(from, { replace: true });
    } catch (error: any) {
      const errorMessage = error?.data?.message || '登录失败，请检查邮箱和密码';
      dispatch(loginFailure(errorMessage));
      
      dispatch(addNotification({
        type: 'error',
        title: '登录失败',
        message: errorMessage,
        duration: 5000,
      }));
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">登录账户</h2>
        <p className="text-neutral-600 mt-2">欢迎回到教授连接平台</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 邮箱输入 */}
        <Input
          label="邮箱地址"
          type="email"
          placeholder="请输入邮箱地址"
          prefix={<EmailIcon />}
          value={formData.email}
          onChange={handleInputChange('email')}
          error={errors.email}
          disabled={isLoading}
          block
        />

        {/* 密码输入 */}
        <Input
          label="密码"
          type={showPassword ? 'text' : 'password'}
          placeholder="请输入密码"
          prefix={<PasswordIcon />}
          suffix={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-neutral-500 hover:text-neutral-700"
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          }
          value={formData.password}
          onChange={handleInputChange('password')}
          error={errors.password}
          disabled={isLoading}
          block
        />

        {/* 记住登录和忘记密码 */}
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={handleInputChange('rememberMe')}
              disabled={isLoading}
              className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
            />
            <span className="text-sm text-neutral-700">记住登录状态</span>
          </label>
          
          <Link
            to="/auth/forgot-password"
            className="text-sm text-primary-500 hover:text-primary-600"
          >
            忘记密码？
          </Link>
        </div>

        {/* 登录按钮 */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isLoading}
          block
        >
          {isLoading ? '登录中...' : '登录'}
        </Button>

        {/* 注册链接 */}
        <div className="text-center pt-4 border-t border-neutral-200">
          <span className="text-neutral-600">还没有账户？</span>
          <Link
            to="/auth/register"
            className="ml-1 text-primary-500 hover:text-primary-600 font-medium"
          >
            立即注册
          </Link>
        </div>
      </form>

      {/* 社交登录 */}
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-neutral-500">或者使用以下方式登录</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="md"
            disabled={isLoading}
            onClick={() => {
              dispatch(addNotification({
                type: 'info',
                title: '功能开发中',
                message: '微信登录功能正在开发中',
                duration: 3000,
              }));
            }}
          >
            <span className="mr-2">📱</span>
            微信登录
          </Button>
          
          <Button
            variant="outline"
            size="md"
            disabled={isLoading}
            onClick={() => {
              dispatch(addNotification({
                type: 'info',
                title: '功能开发中',
                message: 'QQ登录功能正在开发中',
                duration: 3000,
              }));
            }}
          >
            <span className="mr-2">🐧</span>
            QQ登录
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default LoginForm;