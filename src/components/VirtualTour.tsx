import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { Language } from '../App';
import VisiteVirtuelle from './VisiteVirtuelle';
import salle_peinture from '../images/salle des peinture.jpg';
import salle_oeuvre from '../images/000_1be1xp.jpg';
import royaume from '../images/Salle des Royaumes.jpg';
import galerie from '../images/Galerie des Arts.jpg';
import arbre from '../images/arbre humanite.jpg'

interface VirtualTourProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Visite Virtuelle 360°',
    subtitle: 'Explorez les salles et collections du musée',
    zones: [['Salle des peintures',salle_peinture],['Salle des oeuvres',salle_oeuvre], ['Salle des Royaumes',royaume], ['Galerie des Arts',galerie], ["Arbre de l'humanité",arbre]],
    controls: {
      rotate: 'Rotation',
      zoomIn: 'Zoom avant',
      zoomOut: 'Zoom arrière',
      fullscreen: 'Plein écran',
      info: 'Informations'
    }
  },
  ar: {
    title: 'جولة افتراضية 360°',
    subtitle: 'استكشف قاعات ومجموعات المتحف',
    zones: [['القاعة المؤقتة',salle_peinture],['قاعة الاستقبال',salle_oeuvre], ['قاعة الممالك',royaume], ['معرض الفنون',galerie], ['مساحة الشتات',arbre]],
    controls: {
      rotate: 'دوران',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      fullscreen: 'ملء الشاشة',
      info: 'معلومات'
    }
  },
  wo: {
    title: 'Yëngal 360°',
    subtitle: 'Gis kër yi ak mbooloo yi ci musée bi',
    zones: [['Kër bu waxtu',salle_peinture],['Kër dalal',salle_oeuvre], ['Kër réew yi',royaume], ['Galerie bu art',galerie], ['Kaw diaspora',arbre] ],
    controls: {
      rotate: 'Jiital',
      zoomIn: 'Yaatal',
      zoomOut: 'Woyofal',
      fullscreen: 'Écran bu tollof',
      info: 'Xibaar'
    }
  },
  en: {
    title: 'Virtual Tour 360°',
    subtitle: 'Explore the museum halls and collections',
    zones: [['Temporary Hall',salle_peinture],['Welcome Hall',salle_oeuvre], ['Kingdoms Room',royaume],[ 'Arts Gallery',galerie], ['Diaspora Space',arbre]],
    controls: {
      rotate: 'Rotate',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      fullscreen: 'Fullscreen',
      info: 'Information'
    }
  }
};

const VirtualTour: React.FC<VirtualTourProps> = ({ currentLanguage }) => {
  const [selectedZone, setSelectedZone] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  return (
    <section id="virtual-tour" className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" dir={isRTL ? 'rtl' : 'ltr'}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Zone Selection */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-800 mb-4" dir={isRTL ? 'rtl' : 'ltr'}>
                Espaces à explorer
              </h3>
              <div className="space-y-3">
                {t.zones.map((zone, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedZone(index)}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                      selectedZone === index
                        ? 'bg-amber-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600'
                    }`}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  >
                    <div className="flex items-center space-x-3">
                      <Camera className="w-5 h-5" />
                      <span className="font-medium">{zone[0]}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Virtual Tour Viewer */}
          <div className="lg:col-span-3">
            <div className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
              {/* Panoramic Image */}
              <div className="relative h-[600px] bg-gradient-to-br from-amber-900 to-orange-900">
                <VisiteVirtuelle image={t.zones[selectedZone][1]}/>
    
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20"></div>
              </div>

              
              {/* Information Panel */}
              {showInfo && (
                <div className="absolute top-20 right-4 bg-white/95 backdrop-blur-md rounded-xl p-6 shadow-xl max-w-sm">
                  <h5 className="font-semibold text-gray-800 mb-3" dir={isRTL ? 'rtl' : 'ltr'}>
                    {t.zones[selectedZone]}
                  </h5>
                  <p className="text-gray-600 text-sm leading-relaxed" dir={isRTL ? 'rtl' : 'ltr'}>
                    Cet espace présente des œuvres exceptionnelles qui témoignent de la richesse des civilisations africaines et de leur influence mondiale.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTour;