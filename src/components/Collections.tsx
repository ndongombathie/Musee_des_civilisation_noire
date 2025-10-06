import React, { useState } from 'react';
import { Search, Filter, Eye, Heart, Share2, Download } from 'lucide-react';
import { Language } from '../App';

interface CollectionsProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Collections Numériques',
    subtitle: 'Explorez notre riche patrimoine culturel africain',
    search: 'Rechercher dans les collections...',
    filter: 'Filtrer',
    viewDetails: 'Voir les détails',
    addToFavorites: 'Ajouter aux favoris',
    share: 'Partager',
    download: 'Télécharger',
    categories: {
      all: 'Toutes',
      art: 'Art traditionnel',
      sculpture: 'Sculptures',
      textile: 'Textiles',
      jewelry: 'Bijoux',
      masks: 'Masques',
      contemporary: 'Art contemporain'
    },
    periods: {
      ancient: 'Antiquité',
      medieval: 'Médiéval',
      colonial: 'Période coloniale',
      modern: 'Moderne',
      contemporary: 'Contemporain'
    }
  },
  ar: {
    title: 'المجموعات الرقمية',
    subtitle: 'استكشف تراثنا الثقافي الأفريقي الغني',
    search: 'البحث في المجموعات...',
    filter: 'تصفية',
    viewDetails: 'عرض التفاصيل',
    addToFavorites: 'إضافة للمفضلة',
    share: 'مشاركة',
    download: 'تحميل',
    categories: {
      all: 'الكل',
      art: 'الفن التقليدي',
      sculpture: 'المنحوتات',
      textile: 'المنسوجات',
      jewelry: 'المجوهرات',
      masks: 'الأقنعة',
      contemporary: 'الفن المعاصر'
    },
    periods: {
      ancient: 'العصور القديمة',
      medieval: 'العصور الوسطى',
      colonial: 'الفترة الاستعمارية',
      modern: 'الحديث',
      contemporary: 'المعاصر'
    }
  },
  wo: {
    title: 'Mbooloo yu njëkk',
    subtitle: 'Gis patrimoine bu aada bu Afrik bu am solo',
    search: 'Ceet ci mbooloo yi...',
    filter: 'Fexe',
    viewDetails: 'Gis li ci biir',
    addToFavorites: 'Yokk ci bëgg-bëgg',
    share: 'Weccee',
    download: 'Télécharger',
    categories: {
      all: 'Lépp',
      art: 'Art bu cosaan',
      sculpture: 'Sculpture yi',
      textile: 'Dëkk yi',
      jewelry: 'Bijou yi',
      masks: 'Masque yi',
      contemporary: 'Art bu leegi'
    },
    periods: {
      ancient: 'Yàgg yi',
      medieval: 'Waxtu bu diggu',
      colonial: 'Waxtu colonial',
      modern: 'Bu bees',
      contemporary: 'Bu leegi'
    }
  },
  en: {
    title: 'Digital Collections',
    subtitle: 'Explore our rich African cultural heritage',
    search: 'Search collections...',
    filter: 'Filter',
    viewDetails: 'View details',
    addToFavorites: 'Add to favorites',
    share: 'Share',
    download: 'Download',
    categories: {
      all: 'All',
      art: 'Traditional art',
      sculpture: 'Sculptures',
      textile: 'Textiles',
      jewelry: 'Jewelry',
      masks: 'Masks',
      contemporary: 'Contemporary art'
    },
    periods: {
      ancient: 'Ancient',
      medieval: 'Medieval',
      colonial: 'Colonial period',
      modern: 'Modern',
      contemporary: 'Contemporary'
    }
  }
};

const collections = [
  {
    id: 1,
    title: 'Masque Dogon',
    category: 'masks',
    period: 'ancient',
    origin: 'Mali',
    image: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg',
    description: 'Masque rituel traditionnel du peuple Dogon, utilisé lors des cérémonies funéraires.',
    year: 'XVe siècle',
    material: 'Bois, pigments naturels',
    dimensions: '45 x 30 x 15 cm'
  },
  {
    id: 2,
    title: 'Sculpture Yoruba',
    category: 'sculpture',
    period: 'medieval',
    origin: 'Nigeria',
    image: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg',
    description: 'Sculpture représentant une divinité Yoruba, témoignage de l\'art religieux traditionnel.',
    year: 'XIIe siècle',
    material: 'Bronze, cuivre',
    dimensions: '60 x 25 x 20 cm'
  },
  {
    id: 3,
    title: 'Textile Kente',
    category: 'textile',
    period: 'modern',
    origin: 'Ghana',
    image: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg',
    description: 'Tissu traditionnel Kente aux motifs géométriques colorés, symbole de prestige.',
    year: 'XIXe siècle',
    material: 'Coton, soie',
    dimensions: '200 x 120 cm'
  },
  {
    id: 4,
    title: 'Bijoux Berbères',
    category: 'jewelry',
    period: 'ancient',
    origin: 'Maroc',
    image: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg',
    description: 'Parure traditionnelle berbère en argent, ornée de pierres semi-précieuses.',
    year: 'VIIIe siècle',
    material: 'Argent, corail, ambre',
    dimensions: 'Collier: 40 cm'
  },
  {
    id: 5,
    title: 'Art Contemporain',
    category: 'contemporary',
    period: 'contemporary',
    origin: 'Sénégal',
    image: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg',
    description: 'Œuvre contemporaine explorant les thèmes de l\'identité africaine moderne.',
    year: '2020',
    material: 'Acrylique sur toile',
    dimensions: '120 x 80 cm'
  },
  {
    id: 6,
    title: 'Sculpture Makonde',
    category: 'sculpture',
    period: 'modern',
    origin: 'Tanzanie',
    image: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg',
    description: 'Sculpture Makonde représentant l\'arbre de vie, symbole de continuité.',
    year: 'XXe siècle',
    material: 'Bois d\'ébène',
    dimensions: '80 x 30 x 25 cm'
  }
];

const Collections: React.FC<CollectionsProps> = ({ currentLanguage }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  const filteredCollections = collections.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesPeriod = selectedPeriod === 'all' || item.period === selectedPeriod;
    
    return matchesSearch && matchesCategory && matchesPeriod;
  });

  return (
    <section id="collections" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" dir={isRTL ? 'rtl' : 'ltr'}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.search}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>{t.filter}</span>
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Category Filter */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3" dir={isRTL ? 'rtl' : 'ltr'}>
                    Catégories
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(t.categories).map(([key, value]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedCategory(key)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          selectedCategory === key
                            ? 'bg-amber-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Period Filter */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3" dir={isRTL ? 'rtl' : 'ltr'}>
                    Périodes
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedPeriod('all')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        selectedPeriod === 'all'
                          ? 'bg-amber-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                      }`}
                    >
                      Toutes
                    </button>
                    {Object.entries(t.periods).map(([key, value]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedPeriod(key)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          selectedPeriod === key
                            ? 'bg-amber-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCollections.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Item Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {t.categories[item.category as keyof typeof t.categories]}
                  </span>
                </div>

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="bg-white/90 backdrop-blur-sm p-2 rounded-lg hover:bg-white transition-colors" title={t.addToFavorites}>
                    <Heart className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm p-2 rounded-lg hover:bg-white transition-colors" title={t.share}>
                    <Share2 className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              </div>

              {/* Item Content */}
              <div className="p-6" dir={isRTL ? 'rtl' : 'ltr'}>
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-sm text-amber-600 font-semibold">
                    {item.year}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {item.description}
                </p>

                <div className="space-y-2 mb-6 text-sm text-gray-500">
                  <div><strong>Origine:</strong> {item.origin}</div>
                  <div><strong>Matériau:</strong> {item.material}</div>
                  <div><strong>Dimensions:</strong> {item.dimensions}</div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-amber-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors">
                    <span className="flex items-center justify-center space-x-2">
                      <Eye className="w-4 h-4" />
                      <span>{t.viewDetails}</span>
                    </span>
                  </button>
                  <button className="bg-gray-100 text-gray-700 p-3 rounded-lg hover:bg-gray-200 transition-colors" title={t.download}>
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl">
            Voir plus de collections
          </button>
        </div>
      </div>
    </section>
  );
};

export default Collections;