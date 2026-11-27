import { useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import { LanguageContext } from './languageContextObject';

const USD_TO_IDR = 16000;

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang');
    return saved === 'en' ? 'en' : 'id';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  function formatPrice(usdAmount) {
    const numeric = Number(usdAmount) || 0;
    if (lang === 'id') {
      const idr = Math.round(numeric * USD_TO_IDR);
      return `Rp ${idr.toLocaleString('id-ID')}`;
    }
    return `$${numeric.toLocaleString('en-US')}`;
  }

  const value = {
    lang,
    setLang,
    t: translations[lang],
    formatPrice,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
