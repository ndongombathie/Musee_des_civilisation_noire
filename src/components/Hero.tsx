import React from 'react';
import { Play } from 'lucide-react';
import { Language } from '../App';
import VideoPlayer from './VideoPlayer';


interface HeroProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Découvrez le Musée des Civilisations Noires',
    subtitle: 'Un voyage immersif à travers l\'héritage culturel africain et de la diaspora',
    description: 'Explorez les richesses artistiques, historiques et culturelles de l\'Afrique et de sa diaspora grâce à notre plateforme interactive multilingue.',
    startTour: 'Commencer la visite',
    watchVideo: 'Voir la vidéo',
    stats: {
      visitors: 'Visiteurs virtuels',
      languages: 'Langues supportées',
      rating: 'Note moyenne'
    }
  },
  ar: {
    title: 'اكتشف متحف الحضارات السوداء',
    subtitle: 'رحلة غامرة عبر التراث الثقافي الأفريقي والشتات',
    description: 'استكشف الثروات الفنية والتاريخية والثقافية لأفريقيا وشتاتها من خلال منصتنا التفاعلية متعددة اللغات.',
    startTour: 'ابدأ الجولة',
    watchVideo: 'شاهد الفيديو',
    stats: {
      visitors: 'الزوار الافتراضيون',
      languages: 'اللغات المدعومة',
      rating: 'التقييم المتوسط'
    }
  },
  wo: {
    title: 'Gis Musée bu Civilisation yu Ñuul yi',
    subtitle: 'Yoon bu njëkk ci patrimoine bu aada bu Afrik ak diaspora',
    description: 'Xam-xam mbir yu rafet, taariix ak aada yu Afrik ak diaspora bi ak plateforme bu njëkk yi ñuy def.',
    startTour: 'Tampak yëngal',
    watchVideo: 'Xool widéo bi',
    stats: {
      visitors: 'Yëngalekat yu njëkk',
      languages: 'Làkk yu njëkk',
      rating: 'Nota bu njëkk'
    }
  },
  en: {
    title: 'Discover the Museum of Black Civilizations',
    subtitle: 'An immersive journey through African cultural heritage and diaspora',
    description: 'Explore the artistic, historical and cultural riches of Africa and its diaspora through our interactive multilingual platform.',
    startTour: 'Start Tour',
    watchVideo: 'Watch Video',
    stats: {
      visitors: 'Virtual visitors',
      languages: 'Languages supported',
      rating: 'Average rating'
    }
  }
};

const Hero: React.FC<HeroProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  return (
    <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`space-y-8 ${isRTL ? 'text-right' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {t.title}
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                {t.subtitle}
              </p>
              
              <p className="text-lg text-gray-500 leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href='#virtual-tour' className="group bg-gradient-to-r from-amber-600 to-orange-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                <span className="flex items-center justify-center space-x-3">
                  <Play className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  <span>{t.startTour}</span>
                </span>
              </a>
              
              <button className="group border-2 border-amber-600 text-amber-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-amber-600 hover:text-white transition-all duration-300">
                <span className="flex items-center justify-center space-x-3">
                  <Play className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  <span>{t.watchVideo}</span>
                </span>
              </button>
            </div>

            {/* Stats */}
           
          </div>

          {/* Hero Image */}
          <div className="relative h-[450px]">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500 w-full h-full   bg-black/30 to-transparent">
              <VideoPlayer/>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;