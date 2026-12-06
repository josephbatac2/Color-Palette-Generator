import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { ColorPaletteGenerator } from './components/ColorPaletteGenerator';
import { Changelog } from './pages/Changelog';
import { ColorConverter } from './pages/ColorConverter';
import { CuratedPalettesInfo, HarmonyTypesInfo, VisionTypesInfo } from './pages/StatInfoPages';
import { BackToTop } from './components/ui/back-to-top';

function App() {
  const [showApp, setShowApp] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Simple routing for changelog and converter
  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (currentPath === '/changelog') {
    return (
      <>
        <Changelog
          onBack={() => {
            window.history.pushState({}, '', '/');
            setCurrentPath('/');
          }}
        />
        <BackToTop />
      </>
    );
  }

  if (currentPath === '/converter') {
    return (
      <>
        <ColorConverter
          onBack={() => {
            window.history.pushState({}, '', '/');
            setCurrentPath('/');
          }}
        />
        <BackToTop />
      </>
    );
  }

  if (currentPath === '/curated-palettes') {
    return (
      <CuratedPalettesInfo
        onBack={() => {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
        }}
      />
    );
  }

  if (currentPath === '/harmony-types') {
    return (
      <HarmonyTypesInfo
        onBack={() => {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
        }}
      />
    );
  }

  if (currentPath === '/vision-types') {
    return (
      <VisionTypesInfo
        onBack={() => {
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
        }}
      />
    );
  }

  if (!showApp) {
    return (
      <>
        <LandingPage onGetStarted={() => setShowApp(true)} />
        <BackToTop />
      </>
    );
  }

  return (
    <>
      <ColorPaletteGenerator />
      <BackToTop />
    </>
  );
}

export default App;