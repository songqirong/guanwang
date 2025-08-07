import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, getNestedTranslation, type Language } from '../locales';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // 从本地存储中读取语言偏好，默认为中文
    const savedLanguage = localStorage.getItem('language') as Language;
    return savedLanguage && ['zh', 'en'].includes(savedLanguage) ? savedLanguage : 'zh';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    // 保存语言偏好到本地存储
    localStorage.setItem('language', lang);
  };

  // 监听语言变化，确保本地存储同步
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // 翻译函数
  const t = (key: string): string => {
    return getNestedTranslation(translations[language], key);
  };

  const value: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};