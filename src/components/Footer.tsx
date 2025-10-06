import React from 'react';
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Youtube, Mouse as Museum } from 'lucide-react';
import { Language } from '../App';

interface FooterProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Musée des Civilisations Noires',
    description: 'Centre culturel dédié à la préservation et à la valorisation du patrimoine africain',
    quickLinks: 'Liens rapides',
    contact: 'Contact',
    followUs: 'Suivez-nous',
    address: 'Route de l\'Aéroport, Dakar, Sénégal',
    email: 'info@mcn.sn',
    phone: '+221 33 889 23 00',
    copyright: '© 2025 Musée des Civilisations Noires. Tous droits réservés.',
    links: {
      about: 'À propos',
      collections: 'Collections',
      exhibitions: 'Expositions',
      visit: 'Planifier sa visite',
      education: 'Éducation',
      research: 'Recherche',
      press: 'Presse',
      privacy: 'Confidentialité',
      terms: 'Conditions'
    }
  },
  ar: {
    title: 'متحف الحضارات السوداء',
    description: 'مركز ثقافي مخصص للحفاظ على التراث الأفريقي وتعزيزه',
    quickLinks: 'روابط سريعة',
    contact: 'اتصال',
    followUs: 'تابعنا',
    address: 'طريق المطار، داكار، السنغال',
    email: 'info@mcn.sn',
    phone: '+221 33 889 23 00',
    copyright: '© 2025 متحف الحضارات السوداء. جميع الحقوق محفوظة.',
    links: {
      about: 'حول',
      collections: 'المجموعات',
      exhibitions: 'المعارض',
      visit: 'خطط لزيارتك',
      education: 'التعليم',
      research: 'البحث',
      press: 'الصحافة',
      privacy: 'الخصوصية',
      terms: 'الشروط'
    }
  },
  wo: {
    title: 'Musée bu Civilisation yu Ñuul yi',
    description: 'Kër yallal aada bu jëfandikoo ci wallal ak yeneeni patrimoine bu Afrik',
    quickLinks: 'Lëkkaloo yu gaaw',
    contact: 'Jokkoo',
    followUs: 'Topp nu',
    address: 'Yoon bu aéroport, Dakar, Senegaal',
    email: 'info@mcn.sn',
    phone: '+221 33 889 23 00',
    copyright: '© 2025 Musée bu Civilisation yu Ñuul yi. Lépp droit na ko am.',
    links: {
      about: 'Ci biir',
      collections: 'Mbooloo yi',
      exhibitions: 'Wonewu yi',
      visit: 'Planifier yëngal',
      education: 'Jàng',
      research: 'Ceet',
      press: 'Presse',
      privacy: 'Sutura',
      terms: 'Sarax yi'
    }
  },
  en: {
    title: 'Museum of Black Civilizations',
    description: 'Cultural center dedicated to preserving and promoting African heritage',
    quickLinks: 'Quick links',
    contact: 'Contact',
    followUs: 'Follow us',
    address: 'Airport Road, Dakar, Senegal',
    email: 'info@mcn.sn',
    phone: '+221 33 889 23 00',
    copyright: '© 2025 Museum of Black Civilizations. All rights reserved.',
    links: {
      about: 'About',
      collections: 'Collections',
      exhibitions: 'Exhibitions',
      visit: 'Plan your visit',
      education: 'Education',
      research: 'Research',
      press: 'Press',
      privacy: 'Privacy',
      terms: 'Terms'
    }
  }
};

const Footer: React.FC<FooterProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-800 rounded-full flex items-center justify-center">
                <img src="/src/images/logo.jpeg" alt="Logo" className="w-11 h-11 rounded-full" />
              </div>
              <h3 className="text-2xl font-bold">{t.title}</h3>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              {t.description}
            </p>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4">{t.followUs}</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div dir={isRTL ? 'rtl' : 'ltr'}>
            <h4 className="font-semibold mb-6">{t.quickLinks}</h4>
            <ul className="space-y-3">
              {Object.entries(t.links).slice(0, 6).map(([key, value]) => (
                <li key={key}>
                  <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors">
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div dir={isRTL ? 'rtl' : 'ltr'}>
            <h4 className="font-semibold mb-6">{t.contact}</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                <a 
                href='https://www.google.com/maps/search/la+musee+de+civilisation+noire+senegal+google+ma/@14.6777845,-17.435027,328m/data=!3m1!1e3?hl=fr&entry=ttu&g_ep=EgoyMDI1MTAwMS4wIKXMDSoASAFQAw%3D%3D' 
                className="text-gray-300 text-sm">{t.address}</a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href={`mailto:${t.email}`} className="text-gray-300 hover:text-amber-400 transition-colors text-sm">
                  {t.email}
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href={`tel:${t.phone}`} className="text-gray-300 hover:text-amber-400 transition-colors text-sm">
                  {t.phone}
                </a>
              </div>
            </div>

            {/* Additional Links */}
            <div className="mt-6">
              <ul className="space-y-2">
                {Object.entries(t.links).slice(6).map(([key, value]) => (
                  <li key={key}>
                    <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                      {value}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm" dir={isRTL ? 'rtl' : 'ltr'}>
            {t.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;