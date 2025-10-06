import React, { useState } from 'react';
import { Calendar, MapPin, Users, Ticket, ArrowRight } from 'lucide-react';
import { Language } from '../App';
import royaume from '../images/royaumes.jpg';
import diaspora from '../images/Diaspora Africaine.jpg';
import Art_Contemporain from '../images/Art Contemporain Africain.png';
import masque_rituels from '../images/Masques et Rituels.jpg';

interface ExhibitionsProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Expositions et Événements',
    subtitle: 'Découvrez nos expositions temporaires et événements culturels',
    current: 'En cours',
    upcoming: 'À venir',
    past: 'Passées',
    all: 'Toutes',
    bookTicket: 'Réserver',
    learnMore: 'En savoir plus',
    virtualVisit: 'Visite virtuelle',
    free: 'Gratuit',
    date: 'Date',
    duration: 'Durée',
    location: 'Lieu',
    visitors: 'visiteurs'
  },
  ar: {
    title: 'المعارض والأحداث',
    subtitle: 'اكتشف معارضنا المؤقتة وأحداثنا الثقافية',
    current: 'الحالية',
    upcoming: 'القادمة',
    past: 'الماضية',
    all: 'الكل',
    bookTicket: 'حجز',
    learnMore: 'اعرف المزيد',
    virtualVisit: 'زيارة افتراضية',
    free: 'مجاني',
    date: 'التاريخ',
    duration: 'المدة',
    location: 'المكان',
    visitors: 'زائر'
  },
  wo: {
    title: 'Wonewu yi ak taasu yi',
    subtitle: 'Gis wonewu yu waxtu ak taasu yu aada',
    current: 'Ñu ngi def',
    upcoming: 'Ñuy ñëw',
    past: 'Ñu dem',
    all: 'Lépp',
    bookTicket: 'Bind',
    learnMore: 'Xam lu gën',
    virtualVisit: 'Yëngal bu njëkk',
    free: 'Amul xaalis',
    date: 'Bès',
    duration: 'Waxtu',
    location: 'Kaw',
    visitors: 'yëngalekat'
  },
  en: {
    title: 'Exhibitions and Events',
    subtitle: 'Discover our temporary exhibitions and cultural events',
    current: 'Current',
    upcoming: 'Upcoming',
    past: 'Past',
    all: 'All',
    bookTicket: 'Book ticket',
    learnMore: 'Learn more',
    virtualVisit: 'Virtual visit',
    free: 'Free',
    date: 'Date',
    duration: 'Duration',
    location: 'Location',
    visitors: 'visitors'
  }
};

const exhibitions = [
  {
    id: 1,
    title: 'Royaumes d\'Afrique',
    subtitle: 'L\'art du pouvoir à travers les siècles',
    status: 'current',
    startDate: '2024-12-01',
    endDate: '2025-03-15',
    location: 'Salle principale',
    price: 'Gratuit',
    visitors: 1250,
    image: royaume,
    description: 'Une exposition exceptionnelle présentant les objets royaux et les symboles de pouvoir des grands royaumes africains.',
    highlights: ['Couronnes royales', 'Sceptres traditionnels', 'Tissus de cour', 'Bijoux royaux']
  },
  {
    id: 2,
    title: 'Diaspora Africaine',
    subtitle: 'Traces et influences dans le monde',
    status: 'current',
    startDate: '2025-04-01',
    endDate: '2025-07-30',
    location: 'Galerie temporaire',
    price: '5000 FCFA',
    visitors: 0,
    image: diaspora,
    description: 'Exploration de l\'influence de la culture africaine dans les Amériques, les Caraïbes et l\'Europe.',
    highlights: ['Art afro-américain', 'Musique et danse', 'Traditions culinaires', 'Religions syncrétiques']
  },
  {
    id: 3,
    title: 'Art Contemporain Africain',
    subtitle: 'Nouvelles expressions créatives',
    status: 'current',
    startDate: '2024-11-15',
    endDate: '2025-02-28',
    location: 'Espace moderne',
    price: '3000 FCFA',
    visitors: 890,
    image: Art_Contemporain,
    description: 'Découvrez les œuvres d\'artistes contemporains africains qui redéfinissent l\'art moderne.',
    highlights: ['Peintures modernes', 'Installations', 'Art numérique', 'Sculptures contemporaines']
  },
  {
    id: 4,
    title: 'Masques et Rituels',
    subtitle: 'Spiritualité et traditions',
    status: 'past',
    startDate: '2024-06-01',
    endDate: '2024-10-31',
    location: 'Salle des traditions',
    price: 'Gratuit',
    visitors: 2100,
    image: masque_rituels,
    description: 'Une plongée dans l\'univers spirituel africain à travers les masques rituels et cérémonies traditionnelles.',
    highlights: ['Masques Dogon', 'Rituels Yoruba', 'Cérémonies d\'initiation', 'Objets sacrés']
  }
];

const Exhibitions: React.FC<ExhibitionsProps> = ({ currentLanguage }) => {
  const [filter, setFilter] = useState('all');
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  const filteredExhibitions = filter === 'all' 
    ? exhibitions 
    : exhibitions.filter(exhibition => exhibition.status === filter);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(currentLanguage === 'ar' ? 'ar-SA' : 'fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'bg-green-500';
      case 'upcoming': return 'bg-blue-500';
      case 'past': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <section id="exhibitions" className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" dir={isRTL ? 'rtl' : 'ltr'}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-xl p-2 inline-flex">
            {['all', 'current', 'upcoming', 'past'].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  filter === filterType
                    ? 'bg-white text-amber-600 shadow-md'
                    : 'text-gray-600 hover:text-amber-600'
                }`}
              >
                {t[filterType as keyof typeof t] as string}
              </button>
            ))}
          </div>
        </div>

        {/* Exhibitions Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredExhibitions.map((exhibition) => (
            <div
              key={exhibition.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-gray-100"
            >
              {/* Exhibition Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={exhibition.image}
                  alt={exhibition.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                {/* Status Badge */}
                <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'}`}>
                  <span className={`${getStatusColor(exhibition.status)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                    {t[exhibition.status as keyof typeof t] as string}
                  </span>
                </div>

                {/* Price Badge */}
                <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'}`}>
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {exhibition.price}
                  </span>
                </div>

                {/* Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-2xl font-bold mb-2" dir={isRTL ? 'rtl' : 'ltr'}>
                    {exhibition.title}
                  </h3>
                  <p className="text-white/90 text-sm" dir={isRTL ? 'rtl' : 'ltr'}>
                    {exhibition.subtitle}
                  </p>
                </div>
              </div>

              {/* Exhibition Content */}
              <div className="p-6" dir={isRTL ? 'rtl' : 'ltr'}>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {exhibition.description}
                </p>

                {/* Exhibition Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    <span className="text-sm">
                      {formatDate(exhibition.startDate)} - {formatDate(exhibition.endDate)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    <span className="text-sm">{exhibition.location}</span>
                  </div>
                  
                  {exhibition.visitors > 0 && (
                    <div className="flex items-center space-x-3 text-gray-600">
                      <Users className="w-5 h-5 text-green-600" />
                      <span className="text-sm">{exhibition.visitors} {t.visitors}</span>
                    </div>
                  )}
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Points forts:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exhibition.highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  {exhibition.status === 'current' && (
                    <button className="flex-1 bg-amber-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors">
                      <span className="flex items-center justify-center space-x-2">
                        <Ticket className="w-4 h-4" />
                        <span>{t.bookTicket}</span>
                      </span>
                    </button>
                  )}
                  
                  {exhibition.status === 'upcoming' && (
                    <button className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                      <span className="flex items-center justify-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Programmer</span>
                      </span>
                    </button>
                  )}
                  
                  {exhibition.status === 'past' && (
                    <a href='#virtual-tour' className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
                      <span className="flex items-center justify-center space-x-2">
                        <ArrowRight className="w-4 h-4" />
                        <span>{t.virtualVisit}</span>
                      </span>
                    </a>
                  )}
                  
                  <button className="border border-amber-600 text-amber-600 py-3 px-4 rounded-lg font-semibold hover:bg-amber-50 transition-colors">
                    {t.learnMore}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4" dir={isRTL ? 'rtl' : 'ltr'}>
            Restez informé de nos expositions
          </h3>
          <p className="mb-6 opacity-90" dir={isRTL ? 'rtl' : 'ltr'}>
            Inscrivez-vous à notre newsletter pour recevoir les dernières actualités du musée
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Exhibitions;