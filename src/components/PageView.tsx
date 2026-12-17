import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Download,
  Copy,
  Check,
  CheckCircle2
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { getTranslatedPageDetails } from '../utils/i18nRouting';
import { EDITIONS } from '../data/editions';
import { handleLiquidGelMove, handleLiquidGelLeave } from '../utils/liquidGel';

interface PageViewProps {
  path: string;
  language: Language;
  onNavigate: (path: string) => void;
  onOpenDownload: (editionId?: string) => void;
  onScrollToSection?: (sectionId: string) => void;
}

export const PageView: React.FC<PageViewProps> = ({
  path,
  language,
  onNavigate,
  onOpenDownload,
  onScrollToSection
}) => {
  const page = getTranslatedPageDetails(language, path);
  const pagesT = TRANSLATIONS[language].pages;
  const dm = TRANSLATIONS[language].downloadModal;
  const editionItems = TRANSLATIONS[language].editionsSection.items;

  const [selectedIsoId, setSelectedIsoId] = useState<string>('ultra');
  const [arch, setArch] = useState<'x86_64' | 'arm64_server' | 'riscv64'>('x86_64');
  const [uiSkin, setUiSkin] = useState<'glass_studio' | 'zen_performance' | 'enterprise_core'>('glass_studio');
  const [copiedChecksum, setCopiedChecksum] = useState(false);
  const [inlineDownloadStarted, setInlineDownloadStarted] = useState(false);

  const editionSectionT = TRANSLATIONS[language].editionsSection;
  const selectedEdition = EDITIONS.find(e => e.id === selectedIsoId) || EDITIONS[0];
  const selectedEditionTr = editionItems[selectedEdition.id];
  const matchedEdition = page.matchedEditionId
    ? EDITIONS.find(e => e.id === page.matchedEditionId)
    : undefined;
  const matchedEditionTr = matchedEdition ? editionItems[matchedEdition.id] : undefined;

  const handleCopyInlineChecksum = () => {
    navigator.clipboard.writeText(selectedEdition.checksum);
    setCopiedChecksum(true);
    setTimeout(() => setCopiedChecksum(false), 2000);
  };

  const comingSoonEditions = ['server', 'lite', 'education', 'premium', 'ultra'];
  const isComingSoon = page.matchedEditionId && comingSoonEditions.includes(page.matchedEditionId);

  if (isComingSoon) {
    return (
      <div className="min-h-[80vh] pt-32 pb-20 px-4 max-w-3xl mx-auto flex flex-col items-center justify-center animate-fadeIn relative text-center">
        <div className="absolute top-16 start-4">
          <button
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full gel-inset hover:bg-border/60 transition-colors text-on-surface cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{pagesT.backHome}</span>
          </button>
        </div>

        <div className="bento-card rounded-3xl p-12 sm:p-16 space-y-6 w-full max-w-xl mx-auto relative overflow-hidden shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full gel-inset text-primary text-xs font-bold uppercase tracking-wider">
            {page.title}
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Coming Soon
          </h1>
          <p className="text-muted text-base">
            This edition is currently in active architecture and refinement. Check back soon for official ISO releases and release notes.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('/')}
              className="px-8 py-3.5 rounded-full bg-primary text-secondary font-semibold text-sm shadow-lg hover:opacity-95 transition-all cursor-pointer"
            >
              {pagesT.backHome}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 max-w-5xl mx-auto animate-fadeIn relative">
      {/* Back Button */}
      <button
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full gel-inset hover:bg-border/60 transition-colors mb-8 text-on-surface cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{pagesT.backHome}</span>
      </button>

      {/* Page Header Card with Spatial Liquid Gel Refraction */}
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-5 -z-10 overflow-hidden rounded-[2.5rem] refraction-backdrop-grid">
          <div className="absolute -top-8 start-8 w-72 h-72 rounded-full bg-sky-400/35 dark:bg-emerald-500/24 blur-[90px]" />
          <div className="absolute bottom-0 end-8 w-80 h-72 rounded-full bg-emerald-300/35 dark:bg-teal-400/22 blur-[95px]" />
        </div>

        <div
          onMouseMove={handleLiquidGelMove}
          onMouseLeave={handleLiquidGelLeave}
          className="bento-card rounded-3xl p-8 sm:p-12 space-y-6 relative overflow-hidden"
        >
          <div className="absolute top-0 end-0 p-8 opacity-10 pointer-events-none z-0">
            <ShieldCheck className="w-32 h-32 text-primary" />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gel-inset text-primary text-xs font-bold uppercase tracking-wider">
              {page.category} • Khwarizm Systems
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {page.title}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-primary">
              {page.desc}
            </p>

            <div className="border-t border-border/70 pt-6 space-y-4 text-on-surface/90 leading-relaxed text-base">
              <p>{page.content}</p>
              <p>{pagesT.sovereignNote}</p>
            </div>



            {page.cleanPath === '/editions' && (
              <div className="pt-4 flex flex-wrap gap-2">
                {['core', 'server', 'lite', 'desktop', 'education', 'premium', 'ultra', 'organization'].map((ed) => (
                  <button
                    key={ed}
                    onClick={() => onNavigate(`/editions/${ed}`)}
                    className="px-4 py-2 rounded-full gel-inset hover:bg-primary hover:text-secondary text-xs font-semibold transition-colors capitalize cursor-pointer"
                  >
                    DeguOS {ed}
                  </button>
                ))}
              </div>
            )}

            {/* Interactive ISO Download Center on /downloads/ */}
            {page.cleanPath === '/downloads' && (
              <div className="mt-6 p-6 rounded-2xl gel-inset space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">{dm.eyebrow}</span>
                  <span className="text-xs font-mono-code bg-primary text-secondary px-3 py-1 rounded-full">
                    {selectedEdition.size}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted block">{dm.selectEdition}</label>
                    <select
                      value={selectedIsoId}
                      onChange={(e) => {
                        setSelectedIsoId(e.target.value);
                        setInlineDownloadStarted(false);
                      }}
                      className="w-full bg-surface/80 backdrop-blur-md border border-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary text-on-surface"
                    >
                      {EDITIONS.map(ed => (
                        <option key={ed.id} value={ed.id}>
                          {editionItems[ed.id]?.name || ed.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted block">{dm.architecture}</label>
                    <select
                      value={arch}
                      onChange={(e) => {
                        setArch(e.target.value as 'x86_64' | 'arm64_server' | 'riscv64');
                        setInlineDownloadStarted(false);
                      }}
                      className="w-full bg-surface/80 backdrop-blur-md border border-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary text-on-surface"
                    >
                      <option value="x86_64">{dm.archOptions.x86}</option>
                      <option value="arm64_server">{dm.archOptions.arm}</option>
                      <option value="riscv64">{dm.archOptions.riscv}</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted block">{dm.desktopExperience}</label>
                    <select
                      value={uiSkin}
                      onChange={(e) => {
                        setUiSkin(e.target.value as 'glass_studio' | 'zen_performance' | 'enterprise_core');
                        setInlineDownloadStarted(false);
                      }}
                      className="w-full bg-surface/80 backdrop-blur-md border border-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-primary text-on-surface"
                    >
                      <option value="glass_studio">{dm.uiOptions.pear}</option>
                      <option value="zen_performance">{dm.uiOptions.garuda}</option>
                      <option value="enterprise_core">{dm.uiOptions.core}</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-surface/75 backdrop-blur-md border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-bold text-sm">{selectedEditionTr?.name || selectedEdition.name}</p>
                    <p className="text-xs font-mono-code text-muted">ISO: {selectedEdition.isoFilename}</p>
                  </div>
                  <button
                    onClick={handleCopyInlineChecksum}
                    className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer shrink-0"
                  >
                    {copiedChecksum ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedChecksum ? dm.copied : dm.copyChecksum}</span>
                  </button>
                </div>

                {inlineDownloadStarted && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-medium text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{dm.initiatedMsg}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    onClick={() => setInlineDownloadStarted(true)}
                    className="flex items-center gap-2 bg-primary text-secondary px-7 py-3 rounded-full text-sm font-semibold shadow-lg hover:opacity-95 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{inlineDownloadStarted ? dm.downloading : dm.startDownload}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenDownload(page.matchedEditionId)}
                className="flex items-center gap-2 bg-primary text-secondary px-8 py-3.5 rounded-full text-sm font-semibold shadow-lg hover:opacity-95 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{page.action}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
