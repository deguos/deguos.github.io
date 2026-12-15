import React, { useState } from 'react';
import { EDITIONS } from '../data/editions';
import { Edition, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { handleLiquidGelMove, handleLiquidGelLeave } from '../utils/liquidGel';
import {
  Download,
  CheckCircle,
  ArrowRight,
  Layers
} from 'lucide-react';

interface EditionsMatrixProps {
  language: Language;
  onSelectEditionForDownload: (edition: Edition) => void;
  onNavigate: (path: string) => void;
  selectedEditionId?: string;
}

type FilterKey = 'All' | 'Flagship & Personal' | 'Enterprise & Core' | 'Academic';

export const EditionsMatrix: React.FC<EditionsMatrixProps> = ({
  language,
  onSelectEditionForDownload,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');
  const t = TRANSLATIONS[language].editionsSection;

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: 'All', label: t.filters.all },
    { key: 'Flagship & Personal', label: t.filters.flagship },
    { key: 'Enterprise & Core', label: t.filters.enterprise },
    { key: 'Academic', label: t.filters.academic },
  ];

  const filteredEditions = activeFilter === 'All'
    ? EDITIONS
    : EDITIONS.filter(e => e.category === activeFilter);

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto relative" id="editions">

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase backdrop-blur-md">
          <Layers className="w-3.5 h-3.5" />
          {t.eyebrow}
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
          {t.title}
        </h2>
        <p className="text-muted text-base sm:text-lg">
          {t.subtitle}
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {filterTabs.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === filter.key
                  ? 'bg-primary text-secondary shadow-lg'
                  : 'gel-inset hover:bg-border/60 text-on-surface'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid with Behind-Glass Architectural Prism Field & Dynamic Depth-of-Field */}
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-6 -z-10 overflow-hidden rounded-[3rem] refraction-backdrop-grid">
          <div className="absolute top-6 start-10 w-80 h-80 rounded-full bg-sky-400/35 dark:bg-emerald-500/24 blur-[90px]" />
          <div className="absolute top-1/2 end-8 w-96 h-96 rounded-full bg-emerald-300/35 dark:bg-teal-400/22 blur-[105px]" />
          <div className="absolute bottom-4 start-1/3 w-80 h-72 rounded-full bg-indigo-300/30 dark:bg-emerald-600/22 blur-[95px]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 bento-grid-depth">
          {filteredEditions.map((edition) => {
            const isUltra = edition.id === 'ultra';
            const tr = t.items[edition.id];
            const displayName = tr?.name || edition.name;
            const displayBadge = tr?.badge || edition.badge;
            const displayTagline = tr?.tagline || edition.tagline;
            const displayDescription = tr?.description || edition.description;
            const displayHighlights = tr?.highlights || edition.highlights;
            const displayMemory = tr?.memoryMin || edition.specs.memoryMin;

            return (
              <div
                key={edition.id}
                onMouseMove={handleLiquidGelMove}
                onMouseLeave={handleLiquidGelLeave}
                className={`bento-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group ${
                  isUltra ? 'lg:col-span-2 bento-card-flagship' : ''
                }`}
              >
                {isUltra && (
                  <div className="absolute top-0 end-0 z-20 bg-primary text-secondary text-xs font-bold px-4 py-1.5 rounded-es-2xl uppercase tracking-widest shadow-md">
                    {t.flagshipBadge}
                  </div>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full gel-inset text-primary">
                      {displayBadge}
                    </span>
                    <span className="text-xs font-mono-code text-muted">{edition.size} {t.isoLabel}</span>
                  </div>

                  <button
                    onClick={() => onNavigate(`/editions/${edition.id}`)}
                    className="text-start group/title block w-full cursor-pointer bg-transparent border-none p-0"
                  >
                    <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover/title:text-primary group-hover:text-primary transition-colors flex items-center gap-2">
                      <span>{displayName}</span>
                      <ArrowRight className="w-5 h-5 opacity-0 -translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all rtl:rotate-180" />
                    </h3>
                  </button>
                  <p className="text-sm font-semibold text-primary mb-3">{displayTagline}</p>
                  <p className="text-sm text-muted leading-relaxed mb-6">{displayDescription}</p>

                  {/* Highlights List */}
                  <div className="space-y-2.5 mb-8 border-t border-border/70 pt-6">
                    {displayHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-on-surface">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specs & Actions Footer */}
                <div className="relative z-10 border-t border-border/70 pt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-xs text-muted font-mono-code gel-inset rounded-2xl p-3.5">
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-on-surface/75 mb-0.5">{t.kernelLabel}</span>
                      {edition.specs.kernel}
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-on-surface/75 mb-0.5">{t.requirementsLabel}</span>
                      {displayMemory}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      onClick={() => onNavigate(`/editions/${edition.id}`)}
                      className="px-4 py-3 rounded-xl gel-inset hover:bg-border/60 text-on-surface font-semibold text-sm transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <span>{t.exploreBtn}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                    <button
                      onClick={() => onSelectEditionForDownload(edition)}
                      className="flex-1 py-3 px-4 rounded-xl bg-primary text-secondary font-semibold text-sm shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.downloadBtn}</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
};
