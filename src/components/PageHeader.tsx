import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  backgroundGradient?: string;
  showButtons?: boolean;
  buttons?: {
    primary?: {
      text: string;
      href: string;
      onClick?: () => void;
    };
    secondary?: {
      text: string;
      href: string;
      onClick?: () => void;
    };
  };
  showStats?: boolean;
  stats?: {
    value: string;
    label: string;
  }[];
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  backgroundGradient = 'from-blue-600 to-blue-800',
  showButtons = false,
  buttons,
  showStats = false,
  stats
}) => {
  const handleButtonClick = (button: { href: string; onClick?: () => void }) => {
    if (button.onClick) {
      button.onClick();
    } else if (button.href.startsWith('#')) {
      // 平滑滚动到锚点
      const element = document.querySelector(button.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (button.href.startsWith('http')) {
      // 外部链接
      window.open(button.href, '_blank', 'noopener noreferrer');
    } else {
      // 内部路由
      window.location.href = button.href;
    }
  };

  return (
    <section className={`relative bg-gradient-to-r ${backgroundGradient} text-white py-20 pt-24`}>
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-20"></div>
      
      {/* 内容 */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          
          {/* 按钮组 */}
          {showButtons && buttons && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              {buttons.primary && (
                <button
                  onClick={() => handleButtonClick(buttons.primary!)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  {buttons.primary.text}
                </button>
              )}
              {buttons.secondary && (
                <button
                  onClick={() => handleButtonClick(buttons.secondary!)}
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  {buttons.secondary.text}
                </button>
              )}
            </div>
          )}
          
          {/* 统计数据 */}
          {showStats && stats && (
            <div className="flex flex-wrap justify-center gap-8 text-center mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 min-w-[120px]">
                  <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-blue-200 text-sm md:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* 底部装饰 - 方案1: 现代几何设计 */}
      <div className="absolute bottom-0 left-0 right-0">
        {/* 主要分割线 */}
        <div className="h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        
        {/* 几何装饰元素 */}
        <div className="relative h-8 overflow-hidden">
          {/* 左侧三角形 */}
          <div className="absolute left-0 bottom-0 w-0 h-0 border-l-[60px] border-l-transparent border-b-[32px] border-b-gray-50 opacity-90"></div>
          <div className="absolute left-12 bottom-0 w-0 h-0 border-l-[40px] border-l-transparent border-b-[20px] border-b-gray-50 opacity-70"></div>
          
          {/* 右侧三角形 */}
          <div className="absolute right-0 bottom-0 w-0 h-0 border-r-[60px] border-r-transparent border-b-[32px] border-b-gray-50 opacity-90"></div>
          <div className="absolute right-12 bottom-0 w-0 h-0 border-r-[40px] border-r-transparent border-b-[20px] border-b-gray-50 opacity-70"></div>
          
          {/* 中央装饰点 */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-2 flex space-x-2">
            <div className="w-2 h-2 bg-white/40 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full mt-0.5"></div>
            <div className="w-2 h-2 bg-white/40 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;