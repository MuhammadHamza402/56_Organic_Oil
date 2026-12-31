import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { uiTranslations, type Language } from '../config/translations'

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem('hb-language') === 'ur' ? 'ur' : 'en',
  )

  useEffect(() => {
    localStorage.setItem('hb-language', language)
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en'
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr'
  }, [language])

  const t = (key: string) => uiTranslations[language][key] ?? key
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
