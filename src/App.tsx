import React, { useState, useEffect, useCallback } from 'react';
import { ThemeMode, Edition, Language } from './types';
import { Navbar } from './components/Navbar';
import { LiveDesktopStage } from './components/LiveDesktopStage';
import { EditionsMatrix } from './components/EditionsMatrix';
import { SovereignCloudSection } from './components/SovereignCloudSection';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { PageView } from './components/PageView';
import { SpatialBackdrop } from './components/SpatialBackdrop';
import { parseStoredLanguage, getLanguageDirection } from './utils/i18nRouting';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return parseStoredLanguage(window.localStorage.getItem('deguos_lang'));
    } catch {
      return 'en';
    }
  });
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [selectedEditionId, setSelectedEditionId] = useState<string>('ultra');
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const pathname = window.location.pathname || '/';
    if (window.location.hash) {
      window.history.replaceState({}, '', pathname);
    }
    return pathname;
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = getLanguageDirection(language);
    try {
      window.localStorage.setItem('deguos_lang', language);
    } catch {
      // ignore storage failures
    }
  }, [language]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleNavigate = useCallback((path: string) => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname !== cleanPath || window.location.hash) {
      window.history.pushState({}, '', cleanPath);
    }
    setCurrentPath(cleanPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleScrollToSection = useCallback((sectionId: string) => {
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState({}, '', '/');
    }
    if (currentPath !== '/') {
      setCurrentPath('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentPath]);

  const handleSelectEditionForDownload = (edition: Edition) => {
    setSelectedEditionId(edition.id);
    setDownloadModalOpen(true);
  };

  const handleOpenDownload = (editionId?: string) => {
    if (editionId) {
      setSelectedEditionId(editionId);
    }
    setDownloadModalOpen(true);
  };

  return (
    <div className="min-h-screen selection:bg-primary selection:text-secondary relative overflow-x-clip">
      {/* Global Spatial Liquid Gel Background Canvas Across All Pages */}
      <SpatialBackdrop theme={theme} routeKey={currentPath} />

      {/* Floating Navigation */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        language={language}
        onChangeLanguage={setLanguage}
        onSelectEdition={(editionId) => {
          handleNavigate(`/editions/${editionId}`);
        }}
        onOpenDownloadModal={() => handleOpenDownload()}
        onNavigate={handleNavigate}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content or Subpage Route */}
      <main>
        {currentPath === '/' ? (
          <>
            <LiveDesktopStage
              theme={theme}
              language={language}
              onOpenDownloadModal={() => handleOpenDownload()}
              onExploreEditions={() => handleScrollToSection('editions')}
            />

            <EditionsMatrix
              language={language}
              onSelectEditionForDownload={handleSelectEditionForDownload}
              onNavigate={handleNavigate}
              selectedEditionId={selectedEditionId}
            />

            <SovereignCloudSection language={language} />
          </>
        ) : (
          <PageView
            path={currentPath}
            language={language}
            onNavigate={handleNavigate}
            onOpenDownload={handleOpenDownload}
            onScrollToSection={handleScrollToSection}
          />
        )}
      </main>

      {/* Footer */}
      <Footer language={language} onNavigate={handleNavigate} />

      {/* Secure ISO Download Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        initialEditionId={selectedEditionId}
        language={language}
      />
    </div>
  );
}
