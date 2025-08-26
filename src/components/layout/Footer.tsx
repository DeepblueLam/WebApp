import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer 组件
 */
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: '关于我们', href: '/about' },
    { label: '隐私政策', href: '/privacy' },
    { label: '服务条款', href: '/terms' },
    { label: '联系我们', href: '/contact' },
    { label: '帮助中心', href: '/help' },
  ];

  return (
    <footer className="bg-white border-t border-neutral-200 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo和简介 */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold text-neutral-900">教授连接</span>
            </div>
            <p className="text-neutral-600 text-sm">
              连接学者，分享知识。为教师和学生搭建沟通桥梁的专业平台。
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">快速链接</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href} 
                    className="text-neutral-600 hover:text-primary-600 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系信息 */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-4">联系我们</h3>
            <div className="space-y-2 text-sm text-neutral-600">
              <p>📧 support@professor-connect.com</p>
              <p>📞 400-123-4567</p>
              <p>📍 北京市海淀区中关村大街1号</p>
            </div>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="border-t border-neutral-200 mt-8 pt-6 text-center">
          <p className="text-neutral-500 text-sm">
            © {currentYear} 教授连接平台. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;