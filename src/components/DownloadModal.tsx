import React, { useState, useEffect } from 'react';
import { EDITIONS } from '../data/editions';
import { Edition, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  X,
  Download,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEditionId?: string;
  language: Language;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  onClose,
  initialEditionId = 'ultra',
  language
}) => {
  const [selectedEdition, setSelectedEdition] = useState<Edition>(
    EDITIONS.find(e => e.id === initialEditionId) || EDITIONS[0]
  );
  const [architecture, setArchitecture] = useState<'x86_64' | 'arm64_server' | 'riscv64'>('x86_64');
  const [uiSkin, setUiSkin] = useState<'glass_studio' | 'zen_performance' | 'enterprise_core'>('glass_studio');
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const found = EDITIONS.find(e => e.id === initialEditionId);
      if (found) setSelectedEdition(found);
      setDownloadStarted(false);
    }
  }, [initialEditionId, isOpen]);

  if (!isOpen) return null;

  const t = TRANSLATIONS[language].downloadModal;
  const editionItems = TRANSLATIONS[language].editionsSection.items;
  const currentTr = editionItems[selectedEdition.id];

  const handleCopyChecksum = () => {
    navigator.clipboard.writeText(selectedEdition.checksum);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStartDownload = () => {
    setDownloadStarted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral/85 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-3xl p-8 shadow-2xl border border-border relative max-h-[90vh] overflow-y-auto">

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close download modal"
          className="absolute top-6 end-6 w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-accent-soft transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">{t.eyebrow}</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">{t.title}</h2>
            <p className="text-sm text-muted mt-1">{t.subtitle}</p>
          </div>

          {/* Select Edition Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted block">{t.selectEdition}</label>
            <select
              value={selectedEdition.id}
              onChange={(e) => {
                const found = EDITIONS.find(ed => ed.id === e.target.value);
                if (found) setSelectedEdition(found);
              }}
              className="w-full bg-surface border border-border rounded-2xl px-4 py-3 text-sm font-semibold outline-none focus:border-primary transition-colors text-on-surface"
            >
              {EDITIONS.map(ed => {
                const tr = editionItems[ed.id];
                return (
                  <option key={ed.id} value={ed.id}>
                    {tr?.name || ed.name} — {tr?.tagline || ed.tagline}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Architecture & UI Skin options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block">{t.architecture}</label>
              <select
                value={architecture}
                onChange={(e) => setArchitecture(e.target.value as 'x86_64' | 'arm64_server' | 'riscv64')}
                className="w-full bg-surface border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-primary text-on-surface"
              >
                <option value="x86_64">{t.archOptions.x86}</option>
                <option value="arm64_server">{t.archOptions.arm}</option>
                <option value="riscv64">{t.archOptions.riscv}</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block">{t.desktopExperience}</label>
              <select
                value={uiSkin}
                onChange={(e) => setUiSkin(e.target.value as 'glass_studio' | 'zen_performance' | 'enterprise_core')}
                className="w-full bg-surface border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-primary text-on-surface"
              >
                <option value="glass_studio">{t.uiOptions.pear}</option>
                <option value="zen_performance">{t.uiOptions.garuda}</option>
                <option value="enterprise_core">{t.uiOptions.core}</option>
              </select>
            </div>
          </div>

          {/* Edition Summary Card */}
          <div className="p-5 rounded-2xl gel-inset space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-base">{currentTr?.name || selectedEdition.name}</span>
              <span className="text-xs font-mono-code bg-primary text-secondary px-2.5 py-1 rounded-full">{selectedEdition.size}</span>
            </div>
            <p className="text-xs text-muted leading-relaxed">{currentTr?.description || selectedEdition.description}</p>

            <div className="pt-2 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono-code text-muted">
              <span className="truncate">ISO: {selectedEdition.isoFilename}</span>
              <button
                onClick={handleCopyChecksum}
                className="flex items-center gap-1.5 text-primary font-semibold hover:underline shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.copied : t.copyChecksum}</span>
              </button>
            </div>
          </div>

          {downloadStarted && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-medium text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t.initiatedMsg}</span>
            </div>
          )}

          {/* Download Action */}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full text-sm font-semibold border border-border hover:bg-accent-soft transition-colors cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              onClick={handleStartDownload}
              disabled={downloadStarted}
              className="px-8 py-3 rounded-full bg-primary text-secondary text-sm font-semibold shadow-lg hover:opacity-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              {downloadStarted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 animate-bounce" />
                  <span>{t.downloading}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{t.startDownload}</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
