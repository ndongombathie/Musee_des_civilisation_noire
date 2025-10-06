import React, { useState } from 'react';
import { QrCode, X, Camera, Play, Pause, Volume2, Clock, BookOpen } from 'lucide-react';
import { Language } from '../App';

interface QRScannerProps {
  currentLanguage: Language;
  isVisible: boolean;
  onToggle: () => void;
}

const translations = {
  fr: {
    title: 'Scanner QR Code',
    scanQR: 'Scanner QR Code',
    scanInstruction: 'Pointez votre caméra vers le QR Code de l\'œuvre',
    noCamera: 'Caméra non disponible',
    scanning: 'Scan en cours...',
    close: 'Fermer',
    found: 'Œuvre trouvée !',
    notFound: 'QR Code non reconnu',
    viewArtwork: 'Voir l\'œuvre',
    playAudio: 'Écouter la description',
    pauseAudio: 'Mettre en pause',
    history: 'Histoire',
    cultural: 'Informations culturelles',
    backToScan: 'Scanner une autre œuvre'
  },
  ar: {
    title: 'مسح رمز الاستجابة السريعة',
    scanQR: 'مسح رمز الاستجابة السريعة',
    scanInstruction: 'وجه الكاميرا نحو رمز الاستجابة السريعة للعمل',
    noCamera: 'الكاميرا غير متوفرة',
    scanning: 'جاري المسح...',
    close: 'إغلاق',
    found: 'تم العثور على العمل!',
    notFound: 'رمز الاستجابة السريعة غير معروف',
    viewArtwork: 'عرض العمل',
    playAudio: 'استمع للوصف',
    pauseAudio: 'إيقاف مؤقت',
    history: 'التاريخ',
    cultural: 'المعلومات الثقافية',
    backToScan: 'مسح عمل آخر'
  },
  wo: {
    title: 'Scan QR Code',
    scanQR: 'Scan QR Code',
    scanInstruction: 'Jël sa kamera ci QR Code bu liggéey bi',
    noCamera: 'Kamera amul',
    scanning: 'Dafay scan...',
    close: 'Tëj',
    found: 'Liggéey bi gis na ko!',
    notFound: 'QR Code xamul ko',
    viewArtwork: 'Gis liggéey bi',
    playAudio: 'Dégg wax bi',
    pauseAudio: 'Taxawal',
    history: 'Taariix',
    cultural: 'Xibaar yu aada',
    backToScan: 'Scan beneen liggéey'
  },
  en: {
    title: 'Scan QR Code',
    scanQR: 'Scan QR Code',
    scanInstruction: 'Point your camera at the artwork\'s QR Code',
    noCamera: 'Camera not available',
    scanning: 'Scanning...',
    close: 'Close',
    found: 'Artwork found!',
    notFound: 'QR Code not recognized',
    viewArtwork: 'View artwork',
    playAudio: 'Listen to description',
    pauseAudio: 'Pause',
    history: 'History',
    cultural: 'Cultural information',
    backToScan: 'Scan another artwork'
  }
};

// Œuvre d'exemple trouvée après scan
const scannedArtwork = {
  id: 1,
  title: 'Masque Dogon Traditionnel',
  category: 'Masques rituels',
  origin: 'Mali - Région de Bandiagara',
  image: '/src/images/Masque Dogon Traditionnel.jpg',
  description: 'Ce masque rituel traditionnel du peuple Dogon était utilisé lors des cérémonies funéraires et des rituels d\'initiation. Sculpté dans le bois de baobab, il représente l\'esprit ancestral Awa et joue un rôle central dans la cosmogonie Dogon.',
  audioUrl: '/audio/dogon-mask-description.mp3',
  history: 'Les masques Dogon sont sculptés selon des traditions millénaires transmises de génération en génération. Cette pièce date du XVe siècle et provient de la falaise de Bandiagara, site classé au patrimoine mondial de l\'UNESCO. Les Dogon utilisent ces masques lors de la danse des masques (Dama) qui accompagne les défunts vers l\'au-delà.',
  culturalInfo: 'Dans la cosmogonie Dogon, les masques servent d\'intermédiaires entre le monde des vivants et celui des ancêtres. Chaque masque incarne un esprit spécifique et possède ses propres chants, danses et rituels. Le masque Awa représente la première femme créée par Amma, le dieu créateur, et symbolise la fertilité et la continuité de la vie.',
  year: 'XVe siècle',
  material: 'Bois de baobab, pigments naturels (ocre, kaolin)',
  dimensions: '45 x 30 x 15 cm',
  acquisitionDate: '1987',
  donatedBy: 'Mission ethnographique Marcel Griaule'
};

const QRScanner: React.FC<QRScannerProps> = ({ currentLanguage, isVisible, onToggle }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [showArtwork, setShowArtwork] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);
  const t = translations[currentLanguage];
  const isRTL = currentLanguage === 'ar';

  const startScanning = () => {
    setIsScanning(true);
    setShowArtwork(false);
    
    // Simulate QR code scanning
    setTimeout(() => {
      setIsScanning(false);
      setShowArtwork(true);
    }, 1500);
  };

  const toggleAudio = () => {
    setPlayingAudio(!playingAudio);
    // Simulate audio playback
    if (!playingAudio) {
      setTimeout(() => setPlayingAudio(false), 5000);
    }
  };

  const resetScanner = () => {
    setShowArtwork(false);
    setIsScanning(false);
    setPlayingAudio(false);
  };

  return (
    <>
      {/* QR Scanner Toggle Button */}
      <button
        onClick={onToggle}
        className={`fixed bottom-24 ${isRTL ?  'left-6' : 'right-6'} z-50 bg-gradient-to-r from-orange-600 to-amber-600 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110`}
      >
        <QrCode className="w-6 h-6" />
      </button>

      {/* QR Scanner Modal */}
      {isVisible && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className={`bg-white rounded-2xl shadow-2xl w-full ${showArtwork ? 'max-w-4xl' : 'max-w-md'} max-h-[95vh] overflow-y-auto`}>
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-6 rounded-t-2xl relative">
              <button
                onClick={() => {
                  resetScanner();
                  onToggle();
                }}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-center" dir={isRTL ? 'rtl' : 'ltr'}>
                <QrCode className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold">{showArtwork ? t.viewArtwork : t.title}</h3>
              </div>
            </div>

            {/* Content */}
            <div className={`p-8 ${!showArtwork ? 'text-center' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
              {!isScanning && !showArtwork && (
                <>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {t.scanInstruction}
                  </p>
                  <button
                    onClick={startScanning}
                    className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    <span className="flex items-center justify-center space-x-3">
                      <Camera className="w-6 h-6" />
                      <span>{t.scanQR}</span>
                    </span>
                  </button>
                </>
              )}

              {isScanning && (
                <div className="space-y-6">
                  <div className="bg-gray-900 rounded-xl p-8 mx-auto max-w-xs">
                    <div className="w-48 h-48 bg-gray-800 rounded-lg mx-auto mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="w-32 h-32 border-4 border-amber-400 rounded-lg animate-pulse"></div>
                      {/* Scanning line animation */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-amber-400 animate-bounce"></div>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">{t.scanning}</p>
                </div>
              )}

              {showArtwork && (
                <div className="space-y-8">
                  {/* Artwork Image */}
                  <div className="relative h-64 md:h-80 overflow-hidden rounded-xl">
                    <img
                      src={scannedArtwork.image}
                      alt={scannedArtwork.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {scannedArtwork.category}
                      </span>
                    </div>

                    {/* Origin Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {scannedArtwork.origin}
                      </span>
                    </div>

                    {/* Title Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">
                        {scannedArtwork.title}
                      </h3>
                      <p className="text-white/90 text-sm">
                        {scannedArtwork.year} • {scannedArtwork.material}
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Description et Audio */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-4">Description</h4>
                        <p className="text-gray-600 leading-relaxed">
                          {scannedArtwork.description}
                        </p>
                      </div>

                      {/* Informations techniques */}
                      <div className="bg-amber-50 rounded-xl p-6">
                        <h5 className="font-semibold text-amber-800 mb-4">Informations techniques</h5>
                        <div className="space-y-2 text-sm text-amber-700">
                          <div><strong>Dimensions:</strong> {scannedArtwork.dimensions}</div>
                          <div><strong>Matériau:</strong> {scannedArtwork.material}</div>
                          <div><strong>Acquisition:</strong> {scannedArtwork.acquisitionDate}</div>
                          <div><strong>Don de:</strong> {scannedArtwork.donatedBy}</div>
                        </div>
                      </div>

                      {/* Audio Player */}
                      <div className="bg-orange-50 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h5 className="font-semibold text-orange-800">Description audio</h5>
                          <Volume2 className="w-5 h-5 text-orange-600" />
                        </div>
                        
                        <button
                          onClick={toggleAudio}
                          className={`w-full flex items-center justify-center space-x-3 py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                            playingAudio
                              ? 'bg-orange-600 text-white'
                              : 'bg-white text-orange-600 hover:bg-orange-100'
                          }`}
                        >
                          {playingAudio ? (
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
                    </div>

                    {/* Histoire et Culture */}
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center space-x-3 mb-4">
                          <Clock className="w-6 h-6 text-amber-600" />
                          <h4 className="text-xl font-bold text-gray-900">{t.history}</h4>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {scannedArtwork.history}
                        </p>
                      </div>
                      
                      <div>
                        <div className="flex items-center space-x-3 mb-4">
                          <BookOpen className="w-6 h-6 text-orange-600" />
                          <h4 className="text-xl font-bold text-gray-900">{t.cultural}</h4>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {scannedArtwork.culturalInfo}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="text-center pt-6 border-t border-gray-200">
                    <button
                      onClick={resetScanner}
                      className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      {t.backToScan}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QRScanner;