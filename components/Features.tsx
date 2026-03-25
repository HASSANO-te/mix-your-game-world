import React from 'react';
import { Translation } from '../types';

interface FeaturesProps {
  t: Translation;
}

const Features: React.FC<FeaturesProps> = ({ t }) => {
  return (
    <section id="features" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-pink-600 font-semibold tracking-wide uppercase">{t.featuresTitle}</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {t.featuresSubtitle}
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            {t.featuresDesc}
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {t.featureItems.map((feature) => (
              <div key={feature.title} className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-br from-pink-400 to-purple-500 text-white text-2xl shadow-lg">
                    {feature.icon}
                  </div>
                  {/* Changed ml-16 to ms-16 for RTL support */}
                  <p className="ms-16 text-lg leading-6 font-bold text-gray-900">{feature.title}</p>
                </dt>
                {/* Changed ml-16 to ms-16 for RTL support */}
                <dd className="mt-2 ms-16 text-base text-gray-500">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Features;
