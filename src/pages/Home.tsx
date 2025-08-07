import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  FaLightbulb, 
  FaShieldAlt, 
  FaCog, 
  FaUsers, 
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight
} from 'react-icons/fa';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface Review {
  id: string;
  name: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

const getProducts = (t: (key: string) => string): Product[] => [
  {
    id: '1',
    name: t('home.products.product1.name'),
    description: t('home.products.product1.description'),
    price: 8.80,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20strip%20light%20waterproof%20with%20switch%20professional%20product%20photo&image_size=square',
    category: t('home.products.product1.category')
  },
  {
    id: '2',
    name: t('home.products.product2.name'),
    description: t('home.products.product2.description'),
    price: 15.60,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20tube%20light%20fluorescent%20replacement%20professional%20product%20photo&image_size=square',
    category: t('home.products.product2.category')
  },
  {
    id: '3',
    name: t('home.products.product3.name'),
    description: t('home.products.product3.description'),
    price: 25.80,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20panel%20light%20ultra%20thin%20design%20professional%20product%20photo&image_size=square',
    category: t('home.products.product3.category')
  },
  {
    id: '4',
    name: t('home.products.product4.name'),
    description: t('home.products.product4.description'),
    price: 12.50,
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20cabinet%20light%20strip%20under%20cabinet%20lighting%20professional%20product%20photo&image_size=square',
    category: t('home.products.product4.category')
  }
];

const getReviews = (t: (key: string) => string): Review[] => [
  {
    id: '1',
    name: t('home.reviews.review1.name'),
    company: t('home.reviews.review1.company'),
    content: t('home.reviews.review1.content'),
    rating: 5,
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20manager%20avatar%20chinese%20male&image_size=square'
  },
  {
    id: '2',
    name: t('home.reviews.review2.name'),
    company: t('home.reviews.review2.company'),
    content: t('home.reviews.review2.content'),
    rating: 5,
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20executive%20avatar%20chinese%20male&image_size=square'
  },
  {
    id: '3',
    name: t('home.reviews.review3.name'),
    company: t('home.reviews.review3.company'),
    content: t('home.reviews.review3.content'),
    rating: 5,
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20woman%20avatar%20chinese%20female&image_size=square'
  }
];

const getAdvantages = (t: (key: string) => string) => [
  {
    icon: FaLightbulb,
    title: t('home.advantages.innovation.title'),
    description: t('home.advantages.innovation.description'),
    color: 'bg-blue-500'
  },
  {
    icon: FaShieldAlt,
    title: t('home.advantages.quality.title'),
    description: t('home.advantages.quality.description'),
    color: 'bg-orange-500'
  },
  {
    icon: FaCog,
    title: t('home.advantages.customization.title'),
    description: t('home.advantages.customization.description'),
    color: 'bg-green-500'
  },
  {
    icon: FaUsers,
    title: t('home.advantages.team.title'),
    description: t('home.advantages.team.description'),
    color: 'bg-purple-500'
  }
];

const getStatistics = (t: (key: string) => string) => [
  { label: t('home.statistics.years.label'), value: 15, suffix: t('home.statistics.years.suffix') },
  { label: t('home.statistics.products.label'), value: 200, suffix: t('home.statistics.products.suffix') },
  { label: t('home.statistics.clients.label'), value: 1000, suffix: t('home.statistics.clients.suffix') },
  { label: t('home.statistics.production.label'), value: 500, suffix: t('home.statistics.production.suffix') }
];

export default function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [currentReview, setCurrentReview] = useState(0);
  
  const products = getProducts(t);
  const reviews = getReviews(t);
  const advantages = getAdvantages(t);
  const statistics = getStatistics(t);
  
  const [animatedStats, setAnimatedStats] = useState(statistics.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  // 客户评价轮播
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  // 数字动画
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          statistics.forEach((stat, index) => {
            let current = 0;
            const increment = stat.value / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                current = stat.value;
                clearInterval(timer);
              }
              setAnimatedStats(prev => {
                const newStats = [...prev];
                newStats[index] = Math.floor(current);
                return newStats;
              });
            }, 40);
          });
        }
      },
      { threshold: 0.5 }
    );

    const statsElement = document.getElementById('statistics-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, [hasAnimated, statistics]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="min-h-screen">
      {/* 英雄区域 */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white pt-32 pb-20 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                {t('home.hero.title')}
                <span className="text-orange-400">{t('home.hero.titleHighlight')}</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-blue-100">
                {t('home.hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => navigate('/products')}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {t('home.hero.viewProducts')}
                  <FaArrowRight className="inline ml-2" />
                </button>
                <button 
                  onClick={() => navigate('/contact')}
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
                >
                  {t('home.hero.contactUs')}
                </button>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img 
                  src="https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20LED%20lighting%20products%20showcase%20professional%20photography%20blue%20theme&image_size=landscape_4_3" 
                  alt={t('home.hero.imageAlt')} 
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-orange-400 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-64 h-64 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
            </motion.div>
          </div>
         </div>
       </section>

      {/* 公司优势 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('home.advantages.title')}</h2>
            <p className="text-xl text-gray-600">{t('home.advantages.subtitle')}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => {
              const IconComponent = advantage.icon;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
                >
                  <div className={`${advantage.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="text-3xl text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 数据统计 */}
      <section id="statistics-section" className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">{t('home.statistics.title')}</h2>
            <p className="text-xl text-blue-100">{t('home.statistics.subtitle')}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl lg:text-6xl font-bold text-orange-400 mb-2">
                  {animatedStats[index]}{stat.suffix}
                </div>
                <div className="text-xl text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 客户评价轮播 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('home.reviews.title')}</h2>
            <p className="text-xl text-gray-600">{t('home.reviews.subtitle')}</p>
          </motion.div>
          <div className="max-w-4xl mx-auto relative">
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <img 
                    src={reviews[currentReview].avatar} 
                    alt={reviews[currentReview].name}
                    className="w-24 h-24 rounded-full object-cover shadow-lg"
                  />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start mb-4">
                    {[...Array(reviews[currentReview].rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-xl" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 mb-6 italic">
                    "{reviews[currentReview].content}"
                  </p>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">{reviews[currentReview].name}</h4>
                    <p className="text-gray-600">{reviews[currentReview].company}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 轮播控制按钮 */}
            <button 
              onClick={prevReview}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-700 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <FaChevronLeft className="text-xl" />
            </button>
            <button 
              onClick={nextReview}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-700 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <FaChevronRight className="text-xl" />
            </button>
            
            {/* 指示器 */}
            <div className="flex justify-center mt-8 space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentReview ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 产品概览 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('home.products.title')}</h2>
            <p className="text-xl text-gray-600">{t('home.products.subtitle')}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm h-10 leading-5 overflow-hidden" style={{display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'}}>{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600">¥{product.price}</span>
                    <button 
                      onClick={() => navigate(`/products/${product.id}`)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
                    >
                      {t('common.viewDetails')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}