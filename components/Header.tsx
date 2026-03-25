import React from 'react';
import { Translation, Language } from '../types';

interface HeaderProps {
  t: Translation;
  lang: Language;
  onToggleLanguage: () => void;
}

const Header: React.FC<HeaderProps> = ({ t, lang, onToggleLanguage }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-lg border-b-4 border-pink-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="text-3xl">🍬</span>
              <span className="font-bold text-2xl text-pink-600 tracking-tight">CandySaga<span className="text-blue-500">Remix</span></span>
            </div>
          </div>
          {/* Changed space-x-8 to gap-8 for better RTL support */}
          <nav className="hidden md:flex gap-8">
            <a href="#editor" className="text-gray-600 hover:text-pink-600 font-medium transition-colors">{t.navAiStudio}</a>
            <a href="#features" className="text-gray-600 hover:text-pink-600 font-medium transition-colors">{t.navFeatures}</a>
            <a href="#about" className="text-gray-600 hover:text-pink-600 font-medium transition-colors">{t.navAbout}</a>
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={onToggleLanguage}
              className="text-gray-500 hover:text-pink-600 font-medium transition-colors text-sm"
            >
              {lang === 'en' ? '🇮🇶 العربية' : '🇺🇸 English'}
            </button>
            <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full font-bold shadow-md transform hover:scale-105 transition-transform btn-shine">
              {t.navPlay}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
