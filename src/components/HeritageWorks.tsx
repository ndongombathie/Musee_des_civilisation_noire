import React, { useState } from 'react';
import jsPDF from 'jspdf';
import { QrCode, Play, Pause, Volume2, Eye, Clock, BookOpen, Download } from 'lucide-react';
import { Language } from '../App';
import masque_dogon from '../images/Masque Dogon.jpg';
import sculpture_yoruba from '../images/Sculpture Yoruba.jpg';
import textile from '../images/Textile Kente.jpg';
import Art_Contemporain_Sénégalais from '../images/Art Contemporain Sénégalais.png';
import Bijoux from '../images/Bijoux Berbères.jpg';
import sculpture_makonde from '../images/Sculpture Makonde.jpg';

interface HeritageWorksProps {
  currentLanguage: Language;
}

const translations = {
  fr: {
    title: 'Œuvres du Patrimoine',
    subtitle: 'Découvrez les trésors culturels africains',
    scanQR: 'Scanner QR Code',
    viewDetails: 'Voir les détails',
    playAudio: 'Écouter la description',
    pauseAudio: 'Mettre en pause',
    history: 'Histoire',
    cultural: 'Informations culturelles',
    audioDescription: 'Description audio',
    download: 'Télécharger',
    scanInstruction: 'Pointez votre caméra vers le QR Code de l\'œuvre',
    noCamera: 'Caméra non disponible',
    scanning: 'Scan en cours...',
    categories: {
      art: 'Art traditionnel',
      sculpture: 'Sculptures',
      textile: 'Textiles',
      jewelry: 'Bijoux',
      masks: 'Masques',
      contemporary: 'Art contemporain'
    }
  },
  ar: {
    title: 'أعمال التراث',
    subtitle: 'اكتشف الكنوز الثقافية الأفريقية والشتات',
    scanQR: 'مسح رمز الاستجابة السريعة',
    viewDetails: 'عرض التفاصيل',
    playAudio: 'استمع للوصف',
    pauseAudio: 'إيقاف مؤقت',
    history: 'التاريخ',
    cultural: 'المعلومات الثقافية',
    audioDescription: 'الوصف الصوتي',
    download: 'تحميل',
    scanInstruction: 'وجه الكاميرا نحو رمز الاستجابة السريعة للعمل',
    noCamera: 'الكاميرا غير متوفرة',
    scanning: 'جاري المسح...',
    categories: {
      art: 'الفن التقليدي',
      sculpture: 'المنحوتات',
      textile: 'المنسوجات',
      jewelry: 'المجوهرات',
      masks: 'الأقنعة',
      contemporary: 'الفن المعاصر'
    }
  },
  wo: {
    title: 'Liggéey patrimoine yi',
    subtitle: 'Gis mbir yu rafet yu Afrik ak diaspora',
    scanQR: 'Scan QR Code',
    viewDetails: 'Gis li ci biir',
    playAudio: 'Dégg wax bi',
    pauseAudio: 'Taxawal',
    history: 'Taariix',
    cultural: 'Xibaar yu aada',
    audioDescription: 'Wax bu dégg',
    download: 'Télécharger',
    scanInstruction: 'Jël sa kamera ci QR Code bu liggéey bi',
    noCamera: 'Kamera amul',
    scanning: 'Dafay scan...',
    categories: {
      art: 'Art bu cosaan',
      sculpture: 'Sculpture yi',
      textile: 'Dëkk yi',
      jewelry: 'Bijou yi',
      masks: 'Masque yi',
      contemporary: 'Art bu leegi'
    }
  },
  en: {
    title: 'Heritage Works',
    subtitle: 'Discover African cultural treasures and diaspora',
    scanQR: 'Scan QR Code',
    viewDetails: 'View details',
    playAudio: 'Listen to description',
    pauseAudio: 'Pause',
    history: 'History',
    cultural: 'Cultural information',
    audioDescription: 'Audio description',
    download: 'Download',
    scanInstruction: 'Point your camera at the artwork\'s QR Code',
    noCamera: 'Camera not available',
    scanning: 'Scanning...',
    categories: {
      art: 'Traditional art',
      sculpture: 'Sculptures',
      textile: 'Textiles',
      jewelry: 'Jewelry',
      masks: 'Masks',
      contemporary: 'Contemporary art'
    }
  }
};

const heritageWorks = [
  {
    id: 1,
    title: 'Masque Dogon',
    category: 'masks',
    origin: 'Mali',
    image: masque_dogon,
    qrCode: 'QR_MASK_DOGON_001',
    description: 'Masque rituel traditionnel du peuple Dogon, utilisé lors des cérémonies funéraires et des rituels d\'initiation.',
    audioUrl: '/audio/dogon-mask-description.mp3',
    history: 'Les masques Dogon sont sculptés dans le bois et représentent des esprits ancestraux. Cette tradition remonte au XIIe siècle.',
    culturalInfo: 'Dans la cosmogonie Dogon, les masques servent d\'intermédiaires entre le monde des vivants et celui des ancêtres.'
  },
  {
    id: 2,
    title: 'Sculpture Yoruba',
    category: 'sculpture',
    origin: 'Nigeria',
    image: sculpture_yoruba,
    qrCode: 'QR_SCULPTURE_YORUBA_002',
    description: 'Sculpture en bronze représentant une divinité Yoruba, témoignage de l\'art religieux traditionnel.',
    audioUrl: '/audio/yoruba-sculpture-description.mp3',
    history: 'L\'art Yoruba du bronze atteint son apogée entre le XIIe et XVe siècle, notamment à Ifé et Benin.',
    culturalInfo: 'Les sculptures Yoruba incarnent les orishas, divinités du panthéon religieux yoruba.'
  },
  {
    id: 3,
    title: 'Textile Kente',
    category: 'textile',
    origin: 'Ghana',
    image: textile,
    qrCode: 'QR_TEXTILE_KENTE_003',
    description: 'Tissu traditionnel Kente aux motifs géométriques colorés, symbole de prestige et d\'identité culturelle.',
    audioUrl: '/audio/kente-textile-description.mp3',
    history: 'Le Kente est né au XVIIe siècle dans la région d\'Ashanti au Ghana, tissé exclusivement pour la royauté.',
    culturalInfo: 'Chaque motif et couleur du Kente a une signification symbolique précise dans la culture akan.'
  },
  {
    id: 4,
    title: 'Art Contemporain Sénégalais',
    category: 'contemporary',
    origin: 'Sénégal',
    image: Art_Contemporain_Sénégalais,
    qrCode: 'QR_CONTEMPORARY_SEN_004',
    description: 'Œuvre contemporaine explorant les thèmes de l\'identité africaine moderne et de la diaspora.',
    audioUrl: '/audio/contemporary-senegal-description.mp3',
    history: 'L\'art contemporain sénégalais émerge dans les années 1960 avec l\'École de Dakar.',
    culturalInfo: 'Cette œuvre reflète les questionnements identitaires de l\'Afrique post-coloniale.'
  },
  {
    id: 5,
    title: 'Bijoux Berbères',
    category: 'jewelry',
    origin: 'Maroc',
    image: Bijoux,
    qrCode: 'QR_JEWELRY_BERBER_005',
    description: 'Parure traditionnelle berbère en argent, ornée de pierres semi-précieuses et de motifs géométriques.',
    audioUrl: '/audio/berber-jewelry-description.mp3',
    history: 'L\'orfèvrerie berbère remonte à l\'Antiquité, influencée par les échanges trans-sahariens.',
    culturalInfo: 'Les bijoux berbères sont des talismans protecteurs et des marqueurs d\'identité tribale.'
  },
  {
    id: 6,
    title: 'Sculpture Makonde',
    category: 'sculpture',
    origin: 'Tanzanie',
    image: sculpture_makonde,
    qrCode: 'QR_SCULPTURE_MAKONDE_006',
    description: 'Sculpture Makonde représentant l\'arbre de vie, symbole de continuité et de connexion spirituelle.',
    audioUrl: '/audio/makonde-sculpture-description.mp3',
    history: 'L\'art Makonde se développe au XXe siècle, passant de l\'art rituel à l\'art contemporain.',
    culturalInfo: 'L\'arbre de vie Makonde symbolise la généalogie et la transmission des savoirs ancestraux.'
  }
];

const HeritageWorks: React.FC<HeritageWorksProps> = ({ currentLanguage }) => {
  const [selectedWork, setSelectedWork] = useState<number | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [speakingWork, setSpeakingWork] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  const filteredWorks = selectedCategory === 'all' 
    ? heritageWorks 
    : heritageWorks.filter(work => work.category === selectedCategory);

  const downloadArtwork = async (work: typeof heritageWorks[0]) => {
    // Dynamically import jsPDF
    const { default: jsPDF } = await import('jspdf');
    
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - (2 * margin);
    
    // Header with background
    doc.setFillColor(251, 146, 60); // Orange color
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    // Museum name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('Musée des Civilisations Noires', pageWidth / 2, 15, { align: 'center' });
    
    // Title
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text(work.title, pageWidth / 2, 30, { align: 'center' });
    
    // Reset text color
    doc.setTextColor(0, 0, 0);
    
    let yPosition = 50;
    
    // Category and Origin
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Catégorie: ${t.categories[work.category as keyof typeof t.categories]}`, margin, yPosition);
    doc.text(`Origine: ${work.origin}`, pageWidth - margin, yPosition, { align: 'right' });
    yPosition += 15;
    
    // Try to load and add image
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        img.onload = () => {
          const imgWidth = contentWidth;
          const imgHeight = (img.height * imgWidth) / img.width;
          const maxHeight = 80;
          const finalHeight = Math.min(imgHeight, maxHeight);
          const finalWidth = (img.width * finalHeight) / img.height;
          
          doc.addImage(img, 'JPEG', margin, yPosition, finalWidth, finalHeight);
          yPosition += finalHeight + 15;
          resolve(true);
        };
        img.onerror = () => {
          // If image fails to load, just continue without it
          resolve(false);
        };
        img.src = work.image;
      });
    } catch (error) {
      // Continue without image if there's an error
      console.log('Could not load image:', error);
    }
    
    // Description section
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Description', margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const descLines = doc.splitTextToSize(work.description, contentWidth);
    doc.text(descLines, margin, yPosition);
    yPosition += (descLines.length * 5) + 10;
    
    // Check if we need a new page
    if (yPosition > pageHeight - 60) {
      doc.addPage();
      yPosition = 20;
    }
    
    // History section
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(t.history, margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const historyLines = doc.splitTextToSize(work.history, contentWidth);
    doc.text(historyLines, margin, yPosition);
    yPosition += (historyLines.length * 5) + 10;
    
    // Check if we need a new page
    if (yPosition > pageHeight - 60) {
      doc.addPage();
      yPosition = 20;
    }
    
    // Cultural Info section
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(t.cultural, margin, yPosition);
    yPosition += 8;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const culturalLines = doc.splitTextToSize(work.culturalInfo, contentWidth);
    doc.text(culturalLines, margin, yPosition);
    yPosition += (culturalLines.length * 5) + 15;
    
    // Footer
    const footerY = pageHeight - 15;
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(`QR Code: ${work.qrCode}`, margin, footerY);
    doc.text(`Téléchargé le: ${new Date().toLocaleDateString('fr-FR')}`, pageWidth - margin, footerY, { align: 'right' });
    
    // Save the PDF
    doc.save(`${work.title.replace(/[^a-zA-Z0-9]/g, '_')}_MCN.pdf`);
  };
  const startScanning = () => {
    setIsScanning(true);
    // Simulate QR code scanning
    setTimeout(() => {
      setIsScanning(false);
      setSelectedWork(1); // Simulate finding first work
    }, 3000);
  };

  const toggleSpeech = (workId: number) => {
    const work = heritageWorks.find(w => w.id === workId);
    if (!work) return;

    if (speakingWork === workId) {
      // Arrêter la synthèse vocale
      window.speechSynthesis.cancel();
      setSpeakingWork(null);
    } else {
      // Arrêter toute synthèse en cours
      window.speechSynthesis.cancel();
      
      // Démarrer la synthèse vocale
      const textToSpeak = `${work.title}. ${work.description}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      // Configuration de la voix selon la langue
      const voices = window.speechSynthesis.getVoices();
      let selectedVoice = null;
      
      switch (currentLanguage) {
        case 'fr':
          selectedVoice = voices.find(voice => voice.lang.startsWith('fr'));
          break;
        case 'ar':
          selectedVoice = voices.find(voice => voice.lang.startsWith('ar'));
          break;
        case 'en':
          selectedVoice = voices.find(voice => voice.lang.startsWith('en'));
          break;
        default:
          selectedVoice = voices.find(voice => voice.lang.startsWith('fr'));
      }
      
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      
      utterance.lang = currentLanguage === 'ar' ? 'ar-SA' : 
                     currentLanguage === 'en' ? 'en-US' : 'fr-FR';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      utterance.onstart = () => setSpeakingWork(workId);
      utterance.onend = () => setSpeakingWork(null);
      utterance.onerror = () => setSpeakingWork(null);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section id="heritage" className="py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" dir={isRTL ? 'rtl' : 'ltr'}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-xl p-2 shadow-lg inline-flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === 'all'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
              }`}
            >
              Toutes
            </button>
            {Object.entries(t.categories).map(([key, value]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === key
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        {/* Heritage Works Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredWorks.map((work) => (
            <div
              key={work.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Work Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* QR Code Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                  <QrCode className="w-5 h-5 text-gray-700" />
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {t.categories[work.category as keyof typeof t.categories]}
                  </span>
                </div>

                {/* Origin Badge */}
                <div className="absolute bottom-4 right-4">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {work.origin}
                  </span>
                </div>
              </div>

              {/* Work Content */}
              <div className="p-6" dir={isRTL ? 'rtl' : 'ltr'}>
                <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {work.title}
                </h4>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {work.description}
                </p>

                {/* Audio Controls */}
                <div className="flex items-center space-x-4 mb-6">
                  <button
                    onClick={() => toggleSpeech(work.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      speakingWork === work.id
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                    }`}
                  >
                    {speakingWork === work.id ? (
                      <>
                        <Pause className="w-4 h-4" />
                        <span className="text-sm font-medium">{t.pauseAudio}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span className="text-sm font-medium">{t.playAudio}</span>
                      </>
                    )}
                  </button>
                  
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Volume2 className={`w-4 h-4 ${speakingWork === work.id ? 'animate-pulse text-red-500' : ''}`} />
                    <span className="text-xs">{t.audioDescription}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedWork(work.id)}
                    className="flex-1 bg-amber-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <Eye className="w-4 h-4" />
                      <span>{t.viewDetails}</span>
                    </span>
                  </button>
                  <button 
                    onClick={() => downloadArtwork(work)}
                    className="bg-gray-100 text-gray-700 p-3 rounded-lg hover:bg-gray-200 transition-colors" 
                    title={t.download}
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed View Modal */}
        {selectedWork && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const work = heritageWorks.find(w => w.id === selectedWork);
                if (!work) return null;
                
                return (
                  <>
                    {/* Modal Header */}
                    <div className="relative h-64 overflow-hidden rounded-t-2xl">
                      <img
                        src={work.image}
                        alt={work.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      <button
                        onClick={() => setSelectedWork(null)}
                        className="absolute top-4 right-4 bg-red-800 backdrop-blur-md text-lg text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        ×
                      </button>
                      
                      <div className="absolute bottom-6 left-6 text-white">
                        <h3 className="text-3xl font-bold mb-2" dir={isRTL ? 'rtl' : 'ltr'}>
                          {work.title}
                        </h3>
                        <div className="flex space-x-3">
                          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                            {t.categories[work.category as keyof typeof t.categories]}
                          </span>
                          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                            {work.origin}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Modal Content */}
                    <div className="p-8" dir={isRTL ? 'rtl' : 'ltr'}>
                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Description */}
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 mb-4">Description</h4>
                          <p className="text-gray-600 leading-relaxed mb-6">
                            {work.description}
                          </p>
                          
                          {/* Audio Player */}
                          <div className="bg-amber-50 rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                              <h5 className="font-semibold text-amber-800">{t.audioDescription}</h5>
                              <Volume2 className={`w-5 h-5 text-amber-600 ${speakingWork === work.id ? 'animate-pulse' : ''}`} />
                            </div>
                            
                            <button
                              onClick={() => toggleSpeech(work.id)}
                              className={`w-full flex items-center justify-center space-x-3 py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                                speakingWork === work.id
                                  ? 'bg-red-600 text-white animate-pulse'
                                  : 'bg-amber-600 text-white hover:bg-amber-700'
                              }`}
                            >
                              {speakingWork === work.id ? (
                                <>
                                  <Pause className="w-5 h-5" />
                                  <span>{t.pauseAudio}</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-5 h-5" />
                                  <span>{t.playAudio}</span>
                                </>
                              )}
                            </button>
                          </div>
                          
                          {speakingWork === work.id && (
                            <div className="text-center mt-4">
                              <div className="inline-flex items-center space-x-2 text-amber-600 text-sm">
                                <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                <span className="ml-2">Lecture en cours...</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* History & Cultural Info */}
                        <div className="space-y-6">
                          <div>
                            <div className="flex items-center space-x-3 mb-4">
                              <Clock className="w-6 h-6 text-amber-600" />
                              <h4 className="text-xl font-bold text-gray-900">{t.history}</h4>
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                              {work.history}
                            </p>
                          </div>
                          
                          <div>
                            <div className="flex items-center space-x-3 mb-4">
                              <BookOpen className="w-6 h-6 text-orange-600" />
                              <h4 className="text-xl font-bold text-gray-900">{t.cultural}</h4>
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                              {work.culturalInfo}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeritageWorks;