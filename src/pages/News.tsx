import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Tag, ArrowRight } from 'lucide-react';
import { newsCategories, getNewsByCategory, searchNews, getCategoryName } from '../data/newsData';
import { useLanguage } from '../contexts/LanguageContext';

const News: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  // 筛选和搜索新闻
  const filteredNews = useMemo(() => {
    let result = getNewsByCategory(selectedCategory);
    
    if (searchKeyword.trim()) {
      result = searchNews(searchKeyword, t);
      // 如果有分类筛选，再次过滤
      if (selectedCategory !== 'all') {
        result = result.filter(news => news.category === selectedCategory);
      }
    }
    
    return result;
  }, [selectedCategory, searchKeyword, t]);

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };



  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{t('news.title')}</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              {t('news.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 搜索和筛选区域 */}
        <div className="mb-8">
          {/* 搜索框 */}
          <div className="mb-6">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('news.search.placeholder')}
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* 分类筛选 */}
          <div className="flex flex-wrap justify-center gap-2">
            {newsCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                } border border-gray-200`}
              >
                {getCategoryName(category.id, t)}
              </button>
            ))}
          </div>
        </div>

        {/* 新闻列表 */}
        {filteredNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <article
                key={news.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {/* 新闻缩略图 */}
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={news.thumbnail}
                    alt={t(news.titleKey)}
                    className="w-full h-48 object-cover"
                  />
                </div>

                <div className="p-6">
                  {/* 分类标签 */}
                  <div className="flex items-center mb-3">
                    <Tag className="w-4 h-4 text-blue-600 mr-1" />
                    <span className="text-sm text-blue-600 font-medium">
                      {getCategoryName(news.category, t)}
                    </span>
                  </div>

                  {/* 新闻标题 */}
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {t(news.titleKey)}
                  </h2>

                  {/* 新闻摘要 */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {t(news.summaryKey)}
                  </p>

                  {/* 发布信息 */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{formatDate(news.publishDate)}</span>
                    </div>
                    <span>{t(news.authorKey)}</span>
                  </div>

                  {/* 标签 */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {news.tagsKeys.slice(0, 3).map((tagKey, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {t(tagKey)}
                      </span>
                    ))}
                  </div>

                  {/* 阅读更多链接 */}
                  <Link
                    to={`/news/${news.id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    {t('news.readMore')}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* 无结果提示 */
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">{t('news.search.noResults')}</h3>
            <p className="text-gray-600">
              {searchKeyword ? t('news.search.noResultsWithKeyword').replace('{keyword}', searchKeyword) : t('news.search.noResults')}
            </p>
            {(searchKeyword || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearchKeyword('');
                  setSelectedCategory('all');
                }}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('news.viewAll')}
              </button>
            )}
          </div>
        )}

        {/* 分页提示（如果需要的话） */}
        {filteredNews.length > 0 && (
          <div className="mt-12 text-center">
            <p className="text-gray-600">
              {t('news.search.totalResults').replace('{count}', filteredNews.length.toString())}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;