import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../../store/hooks';
import { loginSuccess } from '../../../store/slices/authSlice';
import { useRegisterMutation } from '../../../store/api';
import { addNotification } from '../../../store/slices/uiSlice';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { RegisterForm as RegisterFormData } from '../../../shared/types';

/**
 * 用户图标
 */
const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

/**
 * 学校图标
 */
const SchoolIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

/**
 * 专业图标
 */
const BookIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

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
 * 注册表单组件
 */
const RegisterForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  const [registerMutation, { isLoading }] = useRegisterMutation();
  
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    university: '',
    major: '',
    level: 'undergraduate',
  });
  
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleInputChange = (field: keyof RegisterFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // 清除对应的错误信息
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = '请输入姓名';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = '姓名至少需要2个字符';
    }

    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    if (!formData.password.trim()) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码长度不能少于6位';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = '密码必须包含大小写字母和数字';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = '请确认密码';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }

    if (!formData.university.trim()) {
      newErrors.university = '请输入学校名称';
    }

    if (!formData.major.trim()) {
      newErrors.major = '请输入专业名称';
    }

    if (!agreeToTerms) {
      dispatch(addNotification({
        type: 'warning',
        title: '请同意服务条款',
        message: '请阅读并同意用户服务协议和隐私政策',
        duration: 3000,
      }));
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const result = await registerMutation(formData).unwrap();

      dispatch(loginSuccess({
        user: result.data.user,
        token: result.data.token,
        rememberMe: true,
      }));

      dispatch(addNotification({
        type: 'success',
        title: '注册成功',
        message: `欢迎加入教授连接平台，${result.data.user.name}！`,
        duration: 5000,
      }));

      navigate('/', { replace: true });
    } catch (error: any) {
      const errorMessage = error?.data?.message || '注册失败，请重试';
      
      dispatch(addNotification({
        type: 'error',
        title: '注册失败',
        message: errorMessage,
        duration: 5000,
      }));
    }
  };

  const levelOptions = [
    { value: 'undergraduate', label: '本科生' },
    { value: 'graduate', label: '研究生' },
    { value: 'phd', label: '博士生' },
    { value: 'postdoc', label: '博士后' },
    { value: 'faculty', label: '教职人员' },
  ];

  return (
    <Card className="w-full max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">创建账户</h2>
        <p className="text-neutral-600 mt-2">加入教授连接平台</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 姓名输入 */}
        <Input
          label="姓名"
          type="text"
          placeholder="请输入您的姓名"
          prefix={<UserIcon />}
          value={formData.name}
          onChange={handleInputChange('name')}
          error={errors.name}
          disabled={isLoading}
          block
        />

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
          placeholder="请输入密码（至少6位，包含大小写字母和数字）"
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

        {/* 确认密码输入 */}
        <Input
          label="确认密码"
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="请再次输入密码"
          prefix={<PasswordIcon />}
          suffix={
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="text-neutral-500 hover:text-neutral-700"
            >
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          }
          value={formData.confirmPassword}
          onChange={handleInputChange('confirmPassword')}
          error={errors.confirmPassword}
          disabled={isLoading}
          block
        />

        {/* 学校输入 */}
        <Input
          label="学校"
          type="text"
          placeholder="请输入您的学校名称"
          prefix={<SchoolIcon />}
          value={formData.university}
          onChange={handleInputChange('university')}
          error={errors.university}
          disabled={isLoading}
          block
        />

        {/* 专业输入 */}
        <Input
          label="专业"
          type="text"
          placeholder="请输入您的专业"
          prefix={<BookIcon />}
          value={formData.major}
          onChange={handleInputChange('major')}
          error={errors.major}
          disabled={isLoading}
          block
        />

        {/* 学历层次选择 */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            学历层次
          </label>
          <select
            value={formData.level}
            onChange={handleInputChange('level')}
            disabled={isLoading}
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          >
            {levelOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* 同意条款 */}
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="agreeToTerms"
            checked={agreeToTerms}
            onChange={(e) => setAgreeToTerms(e.target.checked)}
            disabled={isLoading}
            className="mt-1 rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
          />
          <label htmlFor="agreeToTerms" className="text-sm text-neutral-700 cursor-pointer">
            我已阅读并同意
            <Link to="/terms" className="text-primary-500 hover:text-primary-600 mx-1">
              用户服务协议
            </Link>
            和
            <Link to="/privacy" className="text-primary-500 hover:text-primary-600 ml-1">
              隐私政策
            </Link>
          </label>
        </div>

        {/* 注册按钮 */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isLoading}
          block
        >
          {isLoading ? '注册中...' : '创建账户'}
        </Button>

        {/* 登录链接 */}
        <div className="text-center pt-4 border-t border-neutral-200">
          <span className="text-neutral-600">已有账户？</span>
          <Link
            to="/auth/login"
            className="ml-1 text-primary-500 hover:text-primary-600 font-medium"
          >
            立即登录
          </Link>
        </div>
      </form>
    </Card>
  );
};

export default RegisterForm;