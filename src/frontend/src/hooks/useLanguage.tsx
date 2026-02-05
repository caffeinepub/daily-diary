import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, getBrowserLanguage } from '../lib/i18n';
import { useGetCallerUserProfile } from './useQueries';
import { LanguagePreference } from '../backend';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function backendLanguageToFrontend(backendLang: LanguagePreference): Language {
  switch (backendLang) {
    case LanguagePreference.japanese:
      return 'ja';
    case LanguagePreference.english:
      return 'en';
    case LanguagePreference.spanish:
      return 'es';
    case LanguagePreference.french:
      return 'fr';
    case LanguagePreference.chinese:
      return 'zh';
    case LanguagePreference.korean:
      return 'ko';
    default:
      return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { data: userProfile } = useGetCallerUserProfile();
  const [language, setLanguageState] = useState<Language>(() => {
    // Try to get from localStorage first
    const stored = localStorage.getItem('app-language');
    if (stored === 'ja' || stored === 'en' || stored === 'es' || stored === 'fr' || stored === 'zh' || stored === 'ko') {
      return stored;
    }
    // Otherwise detect from browser
    return getBrowserLanguage();
  });

  // Update language when user profile loads
  useEffect(() => {
    if (userProfile?.language) {
      const profileLang = backendLanguageToFrontend(userProfile.language);
      setLanguageState(profileLang);
      localStorage.setItem('app-language', profileLang);
    }
  }, [userProfile]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app-language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
