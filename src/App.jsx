import React, { useState } from 'react';
import PasswordScreen from './components/PasswordScreen';
import LoadingScreen from './components/LoadingScreen';
import HeroSection from './components/HeroSection';
import DuaSection from './components/DuaSection';
import PhotoGallery from './components/PhotoGallery';
import MemoryTimeline from './components/MemoryTimeline';
import SpecialMessage from './components/SpecialMessage';
import WishesWall from './components/WishesWall';
import SurpriseSection from './components/SurpriseSection';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';

function App() {
  const [accessGranted, setAccessGranted] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);

  if (!accessGranted) {
    return <PasswordScreen onAccessGranted={() => setAccessGranted(true)} />;
  }

  if (!loadingComplete) {
    return <LoadingScreen onLoadingComplete={() => setLoadingComplete(true)} />;
  }

  return (
    <div className="min-h-screen bg-dark-slate text-white selection:bg-gold/30 selection:text-gold-light">
      <HeroSection />
      <DuaSection />
      <PhotoGallery />
      {/* <MemoryTimeline /> */}
      <SpecialMessage />
      <WishesWall />
      <SurpriseSection />
      <Footer />
      <AudioPlayer />
    </div>
  );
}

export default App;
