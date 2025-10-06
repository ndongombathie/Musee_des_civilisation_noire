import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Exhibitions from './components/Exhibitions';
import Chatbot from './components/Chatbot';

import HeritageWorks from './components/HeritageWorks';
import Footer from './components/Footer';
import QRScanner from './components/QRScanner';
import VirtualTour from './components/VirtualTour';

export type Language = 'fr' | 'ar' | 'wo' | 'en';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('fr');
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50">
      <Header 
        currentLanguage={currentLanguage}
        setCurrentLanguage={setCurrentLanguage}
      />
      
      <main>
        <Hero currentLanguage={currentLanguage} />
        <VirtualTour currentLanguage={currentLanguage} />
          
        <HeritageWorks currentLanguage={currentLanguage} />
        
        <Exhibitions currentLanguage={currentLanguage} />
        
      </main>

      <Footer currentLanguage={currentLanguage} />
     
      
      
      <Chatbot 
        currentLanguage={currentLanguage}
        isVisible={showChatbot}
        onToggle={() => setShowChatbot(!showChatbot)}
      />

      <QRScanner 
        currentLanguage={currentLanguage}
        isVisible={showQRScanner}
        onToggle={() => setShowQRScanner(!showQRScanner)}
      />
    </div>
  );
}

export default App;