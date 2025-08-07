// 中文翻译
import zhNav from './zh/nav';
import zhHome from './zh/home';
import zhProducts from './zh/products';
import zhNews from './zh/news';
import zhCommon from './zh/common';
import zhAbout from './zh/about';
import zhContact from './zh/contact';
import zhCustomService from './zh/customService';

// 英文翻译
import enNav from './en/nav';
import enHome from './en/home';
import enProducts from './en/products';
import enNews from './en/news';
import enCommon from './en/common';
import enAbout from './en/about';
import enContact from './en/contact';
import enCustomService from './en/customService';

export const translations = {
  zh: {
    nav: zhNav,
    home: zhHome,
    products: zhProducts,
    news: zhNews,
    common: zhCommon,
    about: zhAbout,
    contact: zhContact,
    customService: zhCustomService
  },
  en: {
    nav: enNav,
    home: enHome,
    products: enProducts,
    news: enNews,
    common: enCommon,
    about: enAbout,
    contact: enContact,
    customService: enCustomService
  }
};

export type Language = 'zh' | 'en';
export type TranslationKey = keyof typeof translations.zh;

// 辅助函数：获取嵌套翻译值
export function getNestedTranslation(obj: Record<string, unknown>, path: string): string {
  const result = path.split('.').reduce((current: unknown, key: string) => {
    if (current && typeof current === 'object' && current !== null && key in current) {
      return (current as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
  
  return typeof result === 'string' ? result : path;
}

// 辅助函数：检查翻译键是否存在
export function hasTranslation(language: Language, path: string): boolean {
  const keys = path.split('.');
  let current: unknown = translations[language];
  
  for (const key of keys) {
    if (current && typeof current === 'object' && current !== null && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return false;
    }
  }
  
  return typeof current === 'string';
}