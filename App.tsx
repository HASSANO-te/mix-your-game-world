import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ImageEditor from './components/ImageEditor';
import { translations } from './translations';
import { Translation, Language } from './types';

const Footer: React.FC<{ t: Translation }> = ({ t }) => (
  <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
              <h3 className="text-2xl font-bold text-pink-500 mb-4">CandySaga Remix</h3>
              <p className="text-gray-400 text-sm">
                  {t.footerDesc}
              </p>
          </div>
          <div>
              <h4 className="font-bold text-lg mb-4">{t.footerQuickLinks}</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white">{t.footerHome}</a></li>
                  <li><a href="#editor" className="hover:text-white">{t.navAiStudio}</a></li>
                  <li><a href="#features" className="hover:text-white">{t.navFeatures}</a></li>
                  <li><a href="#" className="hover:text-white">{t.footerSupport}</a></li>
              </ul>
          </div>
          <div>
              <h4 className="font-bold text-lg mb-4">{t.footerGetGame}</h4>
              <div className="flex gap-4">
                  <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded border border-gray-600 text-sm">
                      {t.footerGetGame} (App Store)
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded border border-gray-600 text-sm">
                      {t.footerGetGame} (Play Store)
                  </button>
              </div>
              <p className="mt-4 text-xs text-gray-500">
                  {t.footerDisclaimer}
              </p>
          </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          © 2024 King.com Ltd. King, the King crown logo, Candy Crush, the Tiffi character, Candy Crush Saga and related marks are trademarks of King.com Ltd or related entities.
      </div>
  </footer>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  useEffect(() => {
    // Update the document direction and language attribute
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-white">
      <Header t={t} lang={lang} onToggleLanguage={toggleLanguage} />
      <Hero t={t} />
      <ImageEditor t={t} />
      <Features t={t} />
      <Footer t={t} />
    </div>
  );
};

export default App;
