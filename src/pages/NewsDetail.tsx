import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, User, Tag, ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { newsData, getRelatedNews, getCategoryName } from '../data/newsData';
import { useLanguage } from '../contexts/LanguageContext';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  
  // 查找当前新闻
  const currentNews = newsData.find(news => news.id === id);
  
  // 如果新闻不存在，重定向到新闻列表
  if (!currentNews) {
    return <Navigate to="/news" replace />;
  }
  
  // 获取相关新闻
  const relatedNews = getRelatedNews(currentNews.id, 3);
  
  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  

  
  // 分享功能
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: t(currentNews.titleKey),
        text: t(currentNews.summaryKey),
        url: window.location.href,
      });
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href);
      alert(t('news.linkCopied'));
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 返回按钮 */}
      <div className="bg-white border-b pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/news"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('news.backToList')}
          </Link>
        </div>
      </div>
      
      {/* 文章内容 */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 文章头部 */}
        <header className="bg-white rounded-lg shadow-sm p-8 mb-8">
          {/* 分类标签 */}
          <div className="flex items-center mb-4">
            <Tag className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-blue-600 font-medium">
              {getCategoryName(currentNews.category, t)}
            </span>
          </div>
          
          {/* 文章标题 */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            {t(`news.articles.${currentNews.id}.title`)}
          </h1>
          
          {/* 文章摘要 */}
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            {t(`news.articles.${currentNews.id}.summary`)}
          </p>
          
          {/* 文章信息 */}
          <div className="flex flex-wrap items-center justify-between text-sm text-gray-500 border-t pt-6">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{formatDate(currentNews.publishDate)}</span>
              </div>
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                <span>{t(`news.articles.${currentNews.id}.author`)}</span>
              </div>
            </div>
            
            {/* 分享按钮 */}
            <button
              onClick={handleShare}
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            >
              <Share2 className="w-4 h-4 mr-1" />
              {t('news.share')}
            </button>
          </div>
        </header>
        
        {/* 文章主图 */}
        <div className="mb-8">
          <img
            src={currentNews.thumbnail}
            alt={t(`news.articles.${currentNews.id}.title`)}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-sm"
          />
        </div>
        
        {/* 文章正文 */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: t(`news.articles.${currentNews.id}.content`) }}
            style={{
              lineHeight: '1.8',
              fontSize: '16px'
            }}
          />
        </div>
        
        {/* 文章标签 */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('news.relatedTags')}</h3>
          <div className="flex flex-wrap gap-2">
            {currentNews.tagsKeys.map((tagKey, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full border border-blue-200"
              >
                {t(tagKey)}
              </span>
            ))}
          </div>
        </div>
      </article>
      
      {/* 相关新闻 */}
      {relatedNews.length > 0 && (
        <section className="bg-white border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              {t('news.relatedNews')}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedNews.map((news) => (
                <article
                  key={news.id}
                  className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
                >
                  {/* 缩略图 */}
                  <div className="aspect-w-16 aspect-h-9">
                    <img
                      src={news.thumbnail}
                      alt={t(`news.articles.${news.id}.title`)}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    {/* 分类 */}
                    <div className="flex items-center mb-3">
                      <Tag className="w-4 h-4 text-blue-600 mr-1" />
                      <span className="text-sm text-blue-600 font-medium">
                        {getCategoryName(news.category, t)}
                      </span>
                    </div>
                    
                    {/* 标题 */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                      {t(`news.articles.${news.id}.title`)}
                    </h3>
                    
                    {/* 摘要 */}
                    <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                      {t(`news.articles.${news.id}.summary`)}
                    </p>
                    
                    {/* 发布日期 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{formatDate(news.publishDate)}</span>
                      </div>
                      
                      {/* 阅读链接 */}
                      <Link
                        to={`/news/${news.id}`}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                      >
                        {t('news.read')}
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default NewsDetail;