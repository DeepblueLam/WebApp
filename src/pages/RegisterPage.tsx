import React from 'react';

/**
 * 注册页面组件 - 简化测试版本
 */
const RegisterPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">简化测试页面</h2>
          <p className="mt-2 text-gray-600">这是一个测试页面来检查样式是否正常</p>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-lg font-medium text-gray-900 mb-4">测试组件</h3>
          
          {/* 测试基础样式 */}
          <div className="space-y-4">
            <div className="p-4 bg-blue-100 rounded-md">
              <p className="text-blue-800">这是一个蓝色背景的测试区域</p>
            </div>
            
            <button className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors">
              测试按钮
            </button>
            
            <input 
              type="text" 
              placeholder="测试输入框"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <div className="flex space-x-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">标签1</span>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">标签2</span>
              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">标签3</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;