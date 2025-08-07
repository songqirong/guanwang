import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaLightbulb, FaGlobe } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const menuItems = [
    { path: '/', label: t('nav.home') },
    { path: '/products', label: t('nav.products') },
    { path: '/about', label: t('nav.about') },
    { path: '/custom', label: t('nav.customService') },
    { path: '/news', label: t('nav.news') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm py-4 transition-all duration-300 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={closeMenu}>
            <FaLightbulb className="text-orange-500 text-3xl mr-3" />
            <span className="text-xl font-bold text-gray-900">{t('nav.companyName')}</span>
          </Link>

          {/* 桌面端导航 */}
          <div className="hidden md:flex items-center space-x-10">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-medium transition-colors duration-300 ${
                  isActive(item.path)
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* 语言切换和获取报价按钮 */}
          <div className="hidden md:flex items-center space-x-4">
            {/* 语言切换按钮 */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors duration-300"
              aria-label="Switch language"
            >
              <FaGlobe className="text-lg" />
              <span className="font-medium">{language === 'zh' ? 'EN' : 'ZH'}</span>
            </button>
            
            {/* 获取报价按钮 */}
            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg"
            >
              {t('nav.getQuote')}
            </Link>
          </div>

          {/* 移动端菜单按钮 */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 移动端菜单 */}
      <div
        className={`md:hidden bg-white py-4 absolute w-full shadow-lg transition-all duration-300 ${
          isMenuOpen ? 'block' : 'hidden'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={`font-medium transition-colors duration-300 py-2 ${
                  isActive(item.path)
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {/* 移动端语言切换按钮 */}
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2"
              aria-label="Switch language"
            >
              <FaGlobe className="text-lg" />
              <span className="font-medium">{language === 'zh' ? 'English' : 'Chinese'}</span>
            </button>
            
            <Link
              to="/contact"
              onClick={closeMenu}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg text-center mt-4 inline-block w-1/2 mx-auto"
            >
              {t('nav.getQuote')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;