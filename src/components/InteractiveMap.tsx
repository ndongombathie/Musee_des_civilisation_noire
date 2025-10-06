import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Phone, ZoomIn, ZoomOut, Mouse as Museum } from 'lucide-react';
import { Language } from '../App';

interface InteractiveMapProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Localisation et Accès',
    subtitle: 'Trouvez-nous et planifiez votre visite',
    getDirections: 'Obtenir l\'itinéraire',
    openHours: 'Horaires d\'ouverture',
    contact: 'Contact',
    viewDetails: 'Voir les détails',
    parking: 'Parking disponible',
    accessibility: 'Accès handicapés',
    publicTransport: 'Transport public'
  },
  ar: {
    title: 'الموقع والوصول',
    subtitle: 'اعثر علينا وخطط لزيارتك',
    getDirections: 'الحصول على الاتجاهات',
    openHours: 'ساعات العمل',
    contact: 'اتصال',
    viewDetails: 'عرض التفاصيل',
    parking: 'موقف سيارات متاح',
    accessibility: 'إمكانية الوصول للمعاقين',
    publicTransport: 'النقل العام'
  },
  wo: {
    title: 'Kaw ak dugg',
    subtitle: 'Gis nu te planifier sa yëngal',
    getDirections: 'Am yoon',
    openHours: 'Waxtu ubbi',
    contact: 'Jokkoo',
    viewDetails: 'Gis li ci biir',
    parking: 'Kaw parking am na',
    accessibility: 'Dugg bu ñu am moom',
    publicTransport: 'Transport public'
  },
  en: {
    title: 'Location and Access',
    subtitle: 'Find us and plan your visit',
    getDirections: 'Get directions',
    openHours: 'Opening hours',
    contact: 'Contact',
    viewDetails: 'View details',
    parking: 'Parking available',
    accessibility: 'Wheelchair accessible',
    publicTransport: 'Public transport'
  }
};

const locations = [
  {
    id: 1,
    name: 'Musée des Civilisations Noires',
    lat: 14.7167,
    lng: -17.4677,
    type: 'museum',
    description: 'Musée principal dédié aux civilisations africaines et à la diaspora',
    address: 'Route de l\'Aéroport, Dakar, Sénégal',
    hours: 'Mar-Dim: 9h00 - 18h00',
    phone: '+221 33 889 23 00',
    features: ['parking', 'accessibility', 'publicTransport']
  },
  {
    id: 2,
    name: 'Annexe Gorée',
    lat: 14.6667,
    lng: -17.3985,
    type: 'annex',
    description: 'Annexe du musée située sur l\'île historique de Gorée',
    address: 'Île de Gorée, Dakar, Sénégal',
    hours: 'Mar-Dim: 8h00 - 17h00',
    phone: '+221 33 822 25 69',
    features: ['accessibility']
  },
  {
    id: 3,
    name: 'Centre de Documentation',
    lat: 14.7200,
    lng: -17.4600,
    type: 'center',
    description: 'Centre de recherche et documentation sur les civilisations africaines',
    address: 'Plateau, Dakar, Sénégal',
    hours: 'Lun-Ven: 8h00 - 16h00',
    phone: '+221 33 821 74 18',
    features: ['parking']
  }
];

const InteractiveMap: React.FC<InteractiveMapProps> = ({ currentLanguage }) => {
  const [selectedLocation, setSelectedLocation] = useState<number | null>(null);
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  const getLocationIcon = (type: string) => {
    switch (type) {
      case 'museum': return Museum;
      case 'annex': return MapPin;
      case 'center': return MapPin;
      default: return MapPin;
    }
  };

  const getLocationColor = (type: string) => {
    switch (type) {
      case 'museum': return 'bg-amber-600 hover:bg-amber-700';
      case 'annex': return 'bg-orange-600 hover:bg-orange-700';
      case 'center': return 'bg-red-600 hover:bg-red-700';
      default: return 'bg-gray-600 hover:bg-gray-700';
    }
  };

  return (
    <section id="map" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" dir={isRTL ? 'rtl' : 'ltr'}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <div className="relative bg-white rounded-xl shadow-xl overflow-hidden">
              {/* Map Placeholder with interactive elements */}
              <div className="relative h-[500px] bg-gradient-to-br from-amber-100 to-orange-100">
                <img
                  src="https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg"
                  alt="Carte de Dakar"
                  className="w-full h-full object-cover opacity-80"
                />
                
                {/* Map Pins */}
                {locations.map((location, index) => {
                  const IconComponent = getLocationIcon(location.type);
                  return (
                    <button
                      key={location.id}
                      onClick={() => setSelectedLocation(location.id)}
                      className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                        selectedLocation === location.id ? 'scale-125' : 'hover:scale-110'
                      }`}
                      style={{
                        left: `${25 + index * 30}%`,
                        top: `${35 + index * 20}%`
                      }}
                    >
                      <div className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center ${getLocationColor(location.type)}`}>
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                    </button>
                  );
                })}

                {/* Map Controls */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md hover:bg-white transition-colors">
                    <Navigation className="w-5 h-5 text-gray-700" />
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md hover:bg-white transition-colors">
                    <ZoomIn className="w-5 h-5 text-gray-700" />
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md hover:bg-white transition-colors">
                    <ZoomOut className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-md">
                  <h4 className="font-semibold text-gray-800 mb-2">Légende</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-amber-600 rounded-full"></div>
                      <span>Musée principal</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
                      <span>Annexe</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                      <span>Centre</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {locations.map((location) => {
                const IconComponent = getLocationIcon(location.type);
                return (
                  <div
                    key={location.id}
                    className={`bg-white rounded-xl p-6 shadow-lg transition-all duration-300 cursor-pointer ${
                      selectedLocation === location.id 
                        ? 'ring-2 ring-amber-500 shadow-xl' 
                        : 'hover:shadow-xl hover:-translate-y-1'
                    }`}
                    onClick={() => setSelectedLocation(location.id)}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getLocationColor(location.type).split(' ')[0]}`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-2">
                          {location.name}
                        </h4>
                        <p className="text-gray-600 text-sm mb-4">
                          {location.description}
                        </p>
                        
                        <div className="space-y-3 mb-4">
                          <div className="flex items-start space-x-2 text-sm text-gray-500">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{location.address}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Clock className="w-4 h-4 flex-shrink-0" />
                            <span>{location.hours}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            <span>{location.phone}</span>
                          </div>
                        </div>

                        {/* Features */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {location.features.map((feature) => (
                            <span
                              key={feature}
                              className="bg-amber-50 text-amber-700 px-2 py-1 rounded-full text-xs font-medium"
                            >
                              {t[feature as keyof typeof t]}
                            </span>
                          ))}
                        </div>

                        <div className="flex space-x-3">
                          <button className="flex-1 bg-amber-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors">
                            {t.getDirections}
                          </button>
                          <button className="flex-1 border border-amber-600 text-amber-600 py-2 px-4 rounded-lg text-sm font-medium hover:bg-amber-50 transition-colors">
                            {t.viewDetails}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Visit Information */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Horaires</h3>
              <p className="text-gray-600">
                Mardi - Dimanche<br />
                9h00 - 18h00<br />
                <span className="text-sm text-amber-600">Fermé le lundi</span>
              </p>
            </div>
            
            <div>
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Adresse</h3>
              <p className="text-gray-600">
                Route de l'Aéroport<br />
                Dakar, Sénégal<br />
                <span className="text-sm text-orange-600">Près de l'aéroport LSS</span>
              </p>
            </div>
            
            <div>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Contact</h3>
              <p className="text-gray-600">
                +221 33 889 23 00<br />
                info@mcn.sn<br />
                <span className="text-sm text-red-600">Réservations groupes</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;