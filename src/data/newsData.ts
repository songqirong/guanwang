export interface NewsArticle {
  id: string;
  titleKey: string;
  summaryKey: string;
  contentKey: string;
  category: string;
  publishDate: string;
  authorKey: string;
  thumbnail: string;
  tagsKeys: string[];
}

export interface NewsCategory {
  id: string;
  nameKey: string;
}

export const newsCategories: NewsCategory[] = [
  { id: 'all', nameKey: 'news.categories.all' },
  { id: 'product-intro', nameKey: 'news.categories.productIntro' },
  { id: 'application-guide', nameKey: 'news.categories.applicationGuide' },
  { id: 'tech-info', nameKey: 'news.categories.techInfo' },
  { id: 'installation', nameKey: 'news.categories.installation' },
  { id: 'selection-guide', nameKey: 'news.categories.selectionGuide' }
];

export const newsData: NewsArticle[] = [
  {
    id: '1',
    titleKey: 'news.articles.1.title',
    summaryKey: 'news.articles.1.summary',
    contentKey: 'news.articles.1.content',
    category: 'product-intro',
    publishDate: '2022-02-26',
    authorKey: 'news.articles.1.author',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20hard%20strip%20lights%20on%20PCB%20board%20professional%20lighting%20technology&image_size=landscape_4_3',
    tagsKeys: ['news.articles.1.tags.0', 'news.articles.1.tags.1', 'news.articles.1.tags.2', 'news.articles.1.tags.3']
  },
  {
    id: '2',
    titleKey: 'news.articles.2.title',
    summaryKey: 'news.articles.2.summary',
    contentKey: 'news.articles.2.content',
    category: 'application-guide',
    publishDate: '2021-09-26',
    authorKey: 'news.articles.2.author',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=advertising%20lightbox%20with%20LED%20strips%20commercial%20display%20lighting&image_size=landscape_4_3',
    tagsKeys: ['news.articles.2.tags.0', 'news.articles.2.tags.1', 'news.articles.2.tags.2', 'news.articles.2.tags.3']
  },
  {
    id: '3',
    titleKey: 'news.articles.3.title',
    summaryKey: 'news.articles.3.summary',
    contentKey: 'news.articles.3.content',
    category: 'tech-info',
    publishDate: '2021-07-17',
    authorKey: 'news.articles.3.author',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20wall%20washer%20lights%20building%20facade%20lighting%20colorful%20architectural%20illumination&image_size=landscape_4_3',
    tagsKeys: ['news.articles.3.tags.0', 'news.articles.3.tags.1', 'news.articles.3.tags.2', 'news.articles.3.tags.3']
  },
  {
    id: '4',
    titleKey: 'news.articles.4.title',
    summaryKey: 'news.articles.4.summary',
    contentKey: 'news.articles.4.content',
    category: 'selection-guide',
    publishDate: '2021-07-17',
    authorKey: 'news.articles.4.author',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20linear%20lights%20selection%20guide%20professional%20lighting%20comparison&image_size=landscape_4_3',
    tagsKeys: ['news.articles.4.tags.0', 'news.articles.4.tags.1', 'news.articles.4.tags.2', 'news.articles.4.tags.3']
  },
  {
    id: '5',
    titleKey: 'news.articles.5.title',
    summaryKey: 'news.articles.5.summary',
    contentKey: 'news.articles.5.content',
    category: 'installation',
    publishDate: '2021-07-17',
    authorKey: 'news.articles.5.author',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20hard%20strip%20installation%20process%20professional%20lighting%20setup&image_size=landscape_4_3',
    tagsKeys: ['news.articles.5.tags.0', 'news.articles.5.tags.1', 'news.articles.5.tags.2', 'news.articles.5.tags.3']
  },
  {
    id: '6',
    titleKey: 'news.articles.6.title',
    summaryKey: 'news.articles.6.summary',
    contentKey: 'news.articles.6.content',
    category: 'selection-guide',
    publishDate: '2021-07-17',
    authorKey: 'news.articles.6.author',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=LED%20wall%20washer%20quality%20inspection%20professional%20lighting%20testing&image_size=landscape_4_3',
    tagsKeys: ['news.articles.6.tags.0', 'news.articles.6.tags.1', 'news.articles.6.tags.2', 'news.articles.6.tags.3']
  }
];

// 根据分类筛选新闻
export const getNewsByCategory = (category: string): NewsArticle[] => {
  if (category === 'all') {
    return newsData;
  }
  return newsData.filter(news => news.category === category);
};

// 根据关键词搜索新闻（需要传入翻译函数）
export const searchNews = (keyword: string, t: (key: string) => string): NewsArticle[] => {
  const lowerKeyword = keyword.toLowerCase();
  return newsData.filter(news => {
    const title = t(news.titleKey).toLowerCase();
    const summary = t(news.summaryKey).toLowerCase();
    const tags = news.tagsKeys.map(tagKey => t(tagKey).toLowerCase());
    
    return title.includes(lowerKeyword) ||
           summary.includes(lowerKeyword) ||
           tags.some(tag => tag.includes(lowerKeyword));
  });
};

// 获取相关新闻
export const getRelatedNews = (currentId: string, limit: number = 3): NewsArticle[] => {
  const currentNews = newsData.find(news => news.id === currentId);
  if (!currentNews) return [];
  
  return newsData
    .filter(news => news.id !== currentId && news.category === currentNews.category)
    .slice(0, limit);
};

// 辅助函数：获取分类名称
export const getCategoryName = (categoryId: string, t: (key: string) => string): string => {
  const category = newsCategories.find(cat => cat.id === categoryId);
  return category ? t(category.nameKey) : categoryId;
};