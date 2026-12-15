import React, { useState, useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Download,
  ChevronDown,
  Cpu,
  Globe,
  Terminal,
  Menu,
  X,
  Store,
  BookOpen,
  ShieldCheck,
  Languages,
  Check
} from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { handleLiquidGelMove, handleLiquidGelLeave } from '../utils/liquidGel';

interface NavbarProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSelectEdition: (editionId: string) => void;
  onOpenDownloadModal: () => void;
  onNavigate: (path: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string; shortLabel: string }[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'ur', label: 'اردو', shortLabel: 'اردو' },
  { code: 'ar', label: 'العربية', shortLabel: 'العربية' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  language,
  onChangeLanguage,
  onOpenDownloadModal,
  onNavigate,
  onScrollToSection
}) => {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'editions' | 'resources' | 'marketplace'>('editions');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[language].nav;
  const currentLangOption = LANGUAGE_OPTIONS.find(l => l.code === language) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center">
        <nav className="glass-panel w-full max-w-7xl h-[58px] rounded-full px-4 sm:px-6 flex items-center justify-between shadow-lg transition-all duration-300">

          {/* Logo & Brand */}
          <div className="flex items-center gap-4 shrink-0">
            <button onClick={() => onNavigate('/')} className="flex items-center gap-2.5 group cursor-pointer border-none bg-transparent">
              <div className="w-9 h-9 rounded-full bg-white border border-border/70 flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-105 transition-transform overflow-hidden p-1">
                <svg viewBox="0 0 485 485" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M130.215 41.9086L209.054 11.8398H275.949L341.412 126.081L330.883 182.447L313.598 133.6L257.986 42.278L130.215 41.9086Z" fill="#1D62DD"/>
                  <path d="M130.215 41.9102L257.986 42.2796L313.598 133.602L330.884 182.449L292.557 147.124L242.501 72.7177L130.215 41.9102Z" fill="#164EBB"/>
                  <path d="M304.943 21.2618L381.953 55.7476L429.254 103.049L394.763 230.12L347.461 262.532L369.779 215.769L395.03 111.871L304.943 21.2618Z" fill="#17B6ED"/>
                  <path d="M304.945 21.2637L395.032 111.873L369.781 215.771L347.463 262.534L345.341 210.454L362.56 122.446L304.945 21.2637Z" fill="#1297D3"/>
                  <path d="M443.091 130.213L473.16 209.052V275.947L358.919 341.41L302.553 330.882L351.4 313.596L442.722 257.984L443.091 130.213Z" fill="#36D6C7"/>
                  <path d="M443.092 130.213L442.722 257.984L351.4 313.596L302.553 330.882L337.878 292.555L412.284 242.499L443.092 130.213Z" fill="#2BB9B2"/>
                  <path d="M463.738 304.943L429.252 381.953L381.951 429.254L254.88 394.763L222.468 347.461L269.231 369.779L373.129 395.03L463.738 304.943Z" fill="#2EC97E"/>
                  <path d="M463.736 304.941L373.127 395.028L269.229 369.777L222.466 347.46L274.546 345.337L362.554 362.556L463.736 304.941Z" fill="#28AA6D"/>
                  <path d="M354.785 443.091L275.946 473.16H209.051L143.588 358.919L154.117 302.553L171.402 351.4L227.014 442.722L354.785 443.091Z" fill="#9CD85E"/>
                  <path d="M354.785 443.092L227.014 442.722L171.402 351.4L154.116 302.553L192.443 337.878L242.499 412.284L354.785 443.092Z" fill="#84BE4F"/>
                  <path d="M180.057 463.738L103.047 429.252L55.7456 381.951L90.2369 254.88L137.539 222.468L115.221 269.231L89.9702 373.129L180.057 463.738Z" fill="#FCC94E"/>
                  <path d="M180.055 463.736L89.9682 373.127L115.219 269.229L137.537 222.466L139.659 274.546L122.44 362.554L180.055 463.736Z" fill="#F3AE3E"/>
                  <path d="M41.9086 354.787L11.8398 275.948L11.8398 209.053L126.081 143.59L182.447 154.118L133.6 171.404L42.278 227.016L41.9086 354.787Z" fill="#FC825F"/>
                  <path d="M41.9082 354.787L42.2776 227.016L133.6 171.404L182.447 154.118L147.122 192.445L72.7158 242.501L41.9082 354.787Z" fill="#EF6351"/>
                  <path d="M21.2618 180.059L55.7476 103.049L103.049 55.7476L230.12 90.2388L262.532 137.541L215.769 115.223L111.871 89.9722L21.2618 180.059Z" fill="#E42A6F"/>
                  <path d="M21.2637 180.059L111.873 89.9721L215.771 115.223L262.534 137.54L210.454 139.663L122.446 122.444L21.2637 180.059Z" fill="#C91A5E"/>
                </svg>
              </div>
              <div className="flex flex-col text-start">
                <span className="font-bold text-base tracking-tight text-on-surface">
                  DeguOS
                </span>
              </div>
            </button>
          </div>

          {/* Header Links: Overview Editions Ecosystem Resources Marketplace */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => {
                setMegaMenuOpen(false);
                onNavigate('/');
              }}
              className="px-3.5 py-2 rounded-full text-sm font-medium hover:bg-accent-soft text-on-surface transition-all rtl-hover-link bg-transparent border-none cursor-pointer whitespace-nowrap"
            >
              {t.overview}
            </button>

            <button
              onClick={() => {
                setMegaMenuOpen(!(megaMenuOpen && activeTab === 'editions'));
                setActiveTab('editions');
              }}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 rtl-hover-link whitespace-nowrap cursor-pointer ${
                megaMenuOpen && activeTab === 'editions'
                  ? 'nav-active-green bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-md'
                  : 'hover:bg-accent-soft text-on-surface'
              }`}
            >
              <span>{t.editions}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${megaMenuOpen && activeTab === 'editions' ? 'rotate-180' : ''}`} />
            </button>

            <button
              onClick={() => {
                setMegaMenuOpen(false);
                onScrollToSection('ecosystem');
              }}
              className="px-3.5 py-2 rounded-full text-sm font-medium hover:bg-accent-soft text-on-surface transition-all rtl-hover-link bg-transparent border-none cursor-pointer whitespace-nowrap"
            >
              {t.ecosystem}
            </button>

            <button
              onClick={() => {
                setMegaMenuOpen(!(megaMenuOpen && activeTab === 'resources'));
                setActiveTab('resources');
              }}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 rtl-hover-link whitespace-nowrap cursor-pointer ${
                megaMenuOpen && activeTab === 'resources'
                  ? 'nav-active-green bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-md'
                  : 'hover:bg-accent-soft text-on-surface'
              }`}
            >
              <span>{t.resources}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${megaMenuOpen && activeTab === 'resources' ? 'rotate-180' : ''}`} />
            </button>

            <button
              onClick={() => {
                setMegaMenuOpen(!(megaMenuOpen && activeTab === 'marketplace'));
                setActiveTab('marketplace');
              }}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 rtl-hover-link whitespace-nowrap cursor-pointer ${
                megaMenuOpen && activeTab === 'marketplace'
                  ? 'nav-active-green bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 shadow-md'
                  : 'hover:bg-accent-soft text-on-surface'
              }`}
            >
              <span>{t.marketplace}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${megaMenuOpen && activeTab === 'marketplace' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Right Actions: Theme Toggle, Download (/downloads/), and Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border flex items-center justify-center hover:bg-accent-soft text-on-surface transition-colors cursor-pointer"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to Emerald Dark Mode' : 'Switch to Architectural Grey Light Mode'}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-emerald-700" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>

            {/* Download button linked with /downloads/ */}
            <a
              href="/downloads/"
              onClick={(e) => {
                e.preventDefault();
                setMegaMenuOpen(false);
                onNavigate('/downloads/');
              }}
              className="hidden sm:flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 px-4 sm:px-5 py-2 rounded-full text-sm font-semibold shadow-md transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{t.download}</span>
            </a>

            {/* Language Switcher button immediately to the right of Download */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen(prev => !prev)}
                aria-label="Translate website language"
                aria-expanded={langMenuOpen}
                className="flex items-center gap-1.5 h-9 sm:h-10 px-3 rounded-full border border-border bg-surface/60 hover:bg-accent-soft text-on-surface text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Languages className="w-4 h-4 text-primary shrink-0" />
                <span>{currentLangOption.shortLabel}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  aria-label="Language options"
                  className="absolute end-0 mt-2 w-40 rounded-2xl glass-panel border border-border shadow-2xl p-1.5 z-50 animate-fadeIn"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const isActive = option.code === language;
                    return (
                      <button
                        key={option.code}
                        role="menuitemradio"
                        aria-checked={isActive}
                        onClick={() => {
                          onChangeLanguage(option.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-primary text-secondary'
                            : 'text-on-surface hover:bg-accent-soft'
                        }`}
                      >
                        <span>{option.label}</span>
                        {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-full border border-border flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </nav>
      </header>

      {/* Enterprise Mega Menu */}
      {megaMenuOpen && (
        <div className="fixed top-20 left-4 right-4 z-45 max-w-7xl mx-auto">
          <div className="glass-panel rounded-3xl p-8 shadow-2xl border border-border animate-fadeIn">
            <div className="flex items-center justify-between pb-6 border-b border-border mb-6">
              <div className="flex items-center gap-3">
                <div className="flex bg-accent-soft p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab('editions')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === 'editions'
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-emerald-950 shadow'
                        : 'text-muted hover:text-on-surface'
                    }`}
                  >
                    {t.menuEditionsTab}
                  </button>
                  <button
                    onClick={() => setActiveTab('resources')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === 'resources'
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-emerald-950 shadow'
                        : 'text-muted hover:text-on-surface'
                    }`}
                  >
                    {t.menuResourcesTab}
                  </button>
                  <button
                    onClick={() => setActiveTab('marketplace')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === 'marketplace'
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-emerald-950 shadow'
                        : 'text-muted hover:text-on-surface'
                    }`}
                  >
                    {t.menuMarketplaceTab}
                  </button>
                </div>
              </div>
              <button
                onClick={() => setMegaMenuOpen(false)}
                className="text-xs uppercase tracking-wider text-muted hover:text-on-surface font-semibold px-3 py-1.5 rounded-full border border-border"
              >
                {t.closeMenu}
              </button>
            </div>

            {/* Mega Menu Content */}
            {activeTab === 'editions' && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bento-grid-depth">
                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card rounded-2xl p-4 overflow-hidden"
                >
                  <div className="relative z-10 space-y-3">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{t.flagshipPersonal}</span>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/ultra'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors flex items-center justify-between group cursor-pointer"
                        >
                          <div>
                            <p className="font-semibold text-sm group-hover:text-primary">DeguOS Ultra</p>
                            <p className="text-xs text-muted">{t.editionShort.ultra}</p>
                          </div>
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-primary text-secondary shrink-0">{t.newBadge}</span>
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/premium'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Premium</p>
                          <p className="text-xs text-muted">{t.editionShort.premium}</p>
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/desktop'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Desktop</p>
                          <p className="text-xs text-muted">{t.editionShort.desktop}</p>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card rounded-2xl p-4 overflow-hidden"
                >
                  <div className="relative z-10 space-y-3">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{t.enterpriseCore}</span>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/server'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Server</p>
                          <p className="text-xs text-muted">{t.editionShort.server}</p>
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/core'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Core</p>
                          <p className="text-xs text-muted">{t.editionShort.core}</p>
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/organization'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Organization</p>
                          <p className="text-xs text-muted">{t.editionShort.organization}</p>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card rounded-2xl p-4 overflow-hidden"
                >
                  <div className="relative z-10 space-y-3">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{t.lightAcademic}</span>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/lite'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Lite</p>
                          <p className="text-xs text-muted">{t.editionShort.lite}</p>
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => { onNavigate('/editions/education'); setMegaMenuOpen(false); }}
                          className="w-full text-start p-2 rounded-xl hover:bg-accent-soft/70 transition-colors group cursor-pointer"
                        >
                          <p className="font-semibold text-sm group-hover:text-primary">DeguOS Education</p>
                          <p className="text-xs text-muted">{t.editionShort.education}</p>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card bento-card-flagship rounded-2xl p-6 overflow-hidden"
                >
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-primary uppercase tracking-wider">{t.khwarizmEcosystem}</span>
                      <h4 className="font-bold text-lg mt-1 mb-2">{t.sovereignCloudTitle}</h4>
                      <p className="text-xs text-muted mb-4">{t.sovereignCloudDesc}</p>
                    </div>
                    <button
                      onClick={() => { onOpenDownloadModal(); setMegaMenuOpen(false); }}
                      className="w-full py-2.5 rounded-xl bg-primary text-secondary font-semibold text-sm shadow-md hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.getIso}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bento-grid-depth">
                <button
                  onClick={() => { onNavigate('/resources/wiki'); setMegaMenuOpen(false); }}
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card text-start p-5 rounded-2xl cursor-pointer overflow-hidden"
                >
                  <div className="relative z-10">
                    <BookOpen className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-base mb-1">{t.devDocs}</h4>
                    <p className="text-xs text-muted mb-3">{t.devDocsDesc}</p>
                    <span className="text-xs font-semibold text-primary">{t.exploreDocs}</span>
                  </div>
                </button>
                <button
                  onClick={() => { onNavigate('/trust/security'); setMegaMenuOpen(false); }}
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card text-start p-5 rounded-2xl cursor-pointer overflow-hidden"
                >
                  <div className="relative z-10">
                    <ShieldCheck className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-base mb-1">{t.securityWhitepapers}</h4>
                    <p className="text-xs text-muted mb-3">{t.securityWhitepapersDesc}</p>
                    <span className="text-xs font-semibold text-primary">{t.readWhitepaper}</span>
                  </div>
                </button>
                <button
                  onClick={() => { onNavigate('/resources/'); setMegaMenuOpen(false); }}
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card text-start p-5 rounded-2xl cursor-pointer overflow-hidden"
                >
                  <div className="relative z-10">
                    <Terminal className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-base mb-1">{t.sdkToolkit}</h4>
                    <p className="text-xs text-muted mb-3">{t.sdkToolkitDesc}</p>
                    <span className="text-xs font-semibold text-primary">{t.getToolkit}</span>
                  </div>
                </button>
              </div>
            )}

            {activeTab === 'marketplace' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bento-grid-depth">
                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card p-5 rounded-2xl overflow-hidden"
                >
                  <div className="relative z-10">
                    <Store className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-base mb-1">{t.spatialApps}</h4>
                    <p className="text-xs text-muted mb-3">{t.spatialAppsDesc}</p>
                    <span className="text-xs font-semibold text-primary">{t.browseStore}</span>
                  </div>
                </div>
                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card p-5 rounded-2xl overflow-hidden"
                >
                  <div className="relative z-10">
                    <Cpu className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-base mb-1">{t.aiModels}</h4>
                    <p className="text-xs text-muted mb-3">{t.aiModelsDesc}</p>
                    <span className="text-xs font-semibold text-primary">{t.viewModels}</span>
                  </div>
                </div>
                <div
                  onMouseMove={handleLiquidGelMove}
                  onMouseLeave={handleLiquidGelLeave}
                  className="bento-card p-5 rounded-2xl overflow-hidden"
                >
                  <div className="relative z-10">
                    <Globe className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-base mb-1">{t.enterpriseExt}</h4>
                    <p className="text-xs text-muted mb-3">{t.enterpriseExtDesc}</p>
                    <span className="text-xs font-semibold text-primary">{t.exploreExt}</span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-45 bg-neutral/90 backdrop-blur-xl pt-24 px-6 lg:hidden overflow-y-auto">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <span className="font-bold text-lg">{t.mobileTitle}</span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close mobile menu" className="p-2 rounded-full border border-border">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <button
                onClick={() => { onNavigate('/'); setMobileMenuOpen(false); }}
                className="block text-lg font-semibold py-2 border-b border-border/40 text-start w-full"
              >
                {t.overview}
              </button>
              <button
                onClick={() => { onNavigate('/editions/'); setMobileMenuOpen(false); }}
                className="block text-lg font-semibold py-2 border-b border-border/40 text-start w-full"
              >
                {t.editions}
              </button>
              <button
                onClick={() => { onScrollToSection('ecosystem'); setMobileMenuOpen(false); }}
                className="block text-lg font-semibold py-2 border-b border-border/40 text-start w-full"
              >
                {t.ecosystem}
              </button>
              <button
                onClick={() => { onNavigate('/resources/'); setMobileMenuOpen(false); }}
                className="block text-lg font-semibold py-2 border-b border-border/40 text-start w-full"
              >
                {t.resources}
              </button>
              <button
                onClick={() => { onNavigate('/resources/wiki'); setMobileMenuOpen(false); }}
                className="block text-lg font-semibold py-2 border-b border-border/40 text-start w-full"
              >
                {t.marketplace}
              </button>
            </div>

            <div className="pt-2 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => {
                      onChangeLanguage(option.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                      language === option.code
                        ? 'bg-primary text-secondary border-primary'
                        : 'bg-surface border-border text-on-surface'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <a
                href="/downloads/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/downloads/');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-emerald-950 font-semibold shadow-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>{t.download}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
