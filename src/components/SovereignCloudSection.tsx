import React from 'react';
import {
  ShieldCheck,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { handleLiquidGelMove, handleLiquidGelLeave } from '../utils/liquidGel';

interface SovereignCloudSectionProps {
  language: Language;
}

export const SovereignCloudSection: React.FC<SovereignCloudSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].sovereign;

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto border-t border-border relative" id="ecosystem">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Editorial Content */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase backdrop-blur-md">
            {t.eyebrow}
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {t.title}
          </h2>

          <p className="text-muted text-base sm:text-lg leading-relaxed">
            {t.descPrefix} <strong className="text-on-surface">Khwarizm Systems</strong> (<a href="https://khwarizmsystems.cc.cd" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:opacity-80">khwarizmsystems.cc.cd</a>), {t.descSuffix}
          </p>

          <div className="space-y-4 pt-2 bento-grid-depth">
            {t.features.map((item, idx) => (
              <div
                key={idx}
                onMouseMove={handleLiquidGelMove}
                onMouseLeave={handleLiquidGelLeave}
                className="bento-card rounded-2xl p-4 overflow-hidden"
              >
                <div className="relative z-10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-on-surface">{item.title}</h4>
                    <p className="text-xs text-muted mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <a
              href="https://khwarizmsystems.cc.cd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-secondary px-6 py-3 rounded-full text-sm font-semibold shadow hover:opacity-95 transition-opacity"
            >
              <span>{t.portalBtn}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Enterprise Cloud Simulator Bento Card */}
        <div className="relative bento-grid-depth">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-5 -z-10 overflow-hidden rounded-[2.5rem] refraction-backdrop-grid">
            <div className="absolute top-4 end-4 w-72 h-72 rounded-full bg-emerald-400/35 dark:bg-emerald-500/26 blur-[85px]" />
            <div className="absolute -bottom-6 start-6 w-64 h-64 rounded-full bg-sky-400/30 dark:bg-teal-400/20 blur-[85px]" />
          </div>

          <div
            onMouseMove={handleLiquidGelMove}
            onMouseLeave={handleLiquidGelLeave}
            className="bento-card rounded-3xl p-8 overflow-hidden"
          >
            <div className="relative z-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-border/70">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary text-secondary flex items-center justify-center font-bold shadow-sm">
                    Ω
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{t.cloudTitle}</h3>
                    <p className="text-xs text-muted">{t.cloudSubtitle}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> {t.allOperational}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl gel-inset">
                  <span className="text-xs text-muted block">{t.isbNode}</span>
                  <span className="text-xl font-bold font-mono-code mt-1 block">99.999%</span>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold">{t.latency}: 1.2ms</span>
                </div>
                <div className="p-4 rounded-2xl gel-inset">
                  <span className="text-xs text-muted block">{t.khiNode}</span>
                  <span className="text-xl font-bold font-mono-code mt-1 block">99.998%</span>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold">{t.latency}: 2.8ms</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-muted">{t.vaultsActive}</span>
                  <span className="text-primary font-mono-code">{t.nodesCount}</span>
                </div>
                <div className="w-full bg-border/80 rounded-full h-2 overflow-hidden">
                  <div className="bg-primary h-full w-[88%]" />
                </div>
              </div>

              <div className="p-4 rounded-2xl gel-inset border border-primary/25 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <p className="font-semibold text-xs">{t.pqcTitle}</p>
                    <p className="text-[10px] text-muted">{t.pqcDesc}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-primary shrink-0">{t.secureBadge}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};
