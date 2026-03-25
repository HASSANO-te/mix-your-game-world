import React from 'react';
import { Translation } from '../types';

interface HeroProps {
  t: Translation;
}

const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <div id="about" className="relative overflow-hidden bg-pink-50">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-pink-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-start">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                {t.heroTitle}
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                {t.heroDesc}
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <a href="#editor" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 md:py-4 md:text-lg md:px-10 transition-colors">
                    {t.heroBtnEditor}
                  </a>
                </div>
                {/* Changed sm:ml-3 to sm:ms-3 for RTL support */}
                <div className="mt-3 sm:mt-0 sm:ms-3">
                  <a href="#features" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-pink-700 bg-pink-100 hover:bg-pink-200 md:py-4 md:text-lg md:px-10 transition-colors">
                    {t.heroBtnFeatures}
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-yellow-200 flex items-center justify-center p-8">
        <div className="relative w-full h-full max-w-md mx-auto transform rotate-3 hover:rotate-0 transition-transform duration-500">
           {/* Placeholder for a game screenshot - styled nicely */}
           <div className="w-full h-full bg-white rounded-3xl shadow-2xl border-8 border-white overflow-hidden relative">
              <img 
                src="https://picsum.photos/800/1200?random=1" 
                alt="Game Screenshot" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow rtl:right-4 rtl:left-auto">
                {t.heroLevel}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
