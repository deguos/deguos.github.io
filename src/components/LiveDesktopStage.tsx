import React, { useState } from 'react';
import {
  Terminal,
  Folder,
  Settings,
  Sparkles,
  ShieldCheck,
  Wifi,
  Battery,
  Download,
  HardDrive
} from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { handleLiquidGelMove, handleLiquidGelLeave } from '../utils/liquidGel';

interface LiveDesktopStageProps {
  theme: ThemeMode;
  language: Language;
  onOpenDownloadModal: () => void;
  onExploreEditions: () => void;
}

export const LiveDesktopStage: React.FC<LiveDesktopStageProps> = ({
  theme,
  language,
  onOpenDownloadModal,
  onExploreEditions
}) => {
  const [activeWindow, setActiveWindow] = useState<'terminal' | 'files' | 'ai' | 'settings'>('terminal');
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'DeguOS v7.2.0-Flagship (x86_64-v4) [Khwarizm Kernel]',
    'Connected to Islamabad Enterprise Cluster #PK-ISB-01',
    'Encrypted Secure Enclave: ACTIVE (AES-256-GCM + Post-Quantum)',
    'Type "help" for available DeguOS commands or click dock apps below.'
  ]);

  const t = TRANSLATIONS[language].hero;

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim().toLowerCase();
    const newLogs = [...terminalLogs, `$ ${terminalInput}`];

    if (cmd === 'help') {
      newLogs.push('Available commands: uname, neofetch, status, update, clear, ai-sync');
    } else if (cmd === 'uname' || cmd === 'neofetch') {
      newLogs.push('OS: DeguOS Flagship Luxury Edition');
      newLogs.push('Kernel: 7.2.0-degu-rt (Khwarizm Systems)');
      newLogs.push('Desktop: DeguOS Glass Compositor v4.2');
      newLogs.push('Uptime: 42 days, 7 hours, 12 minutes');
    } else if (cmd === 'status') {
      newLogs.push('Node: Islamabad Data Center (Primary Node 01)');
      newLogs.push('Security: Zero Telemetry, Hardware Enclave Locked');
      newLogs.push('Memory: 8.4 GB / 32 GB (26%)');
    } else if (cmd === 'update') {
      newLogs.push('Checking Khwarizm Secure Repository...');
      newLogs.push('System is fully up to date with DeguOS flagship patch.');
    } else if (cmd === 'clear') {
      setTerminalLogs(['DeguOS v7.2.0 Terminal ready.']);
      setTerminalInput('');
      return;
    } else if (cmd === 'ai-sync') {
      newLogs.push('Initiating quantum-secure neural synchronization...');
      newLogs.push('Sync complete with Khwarizm Cloud Vault.');
    } else {
      newLogs.push(`command not found: ${cmd}. Type "help" for available commands.`);
    }

    setTerminalLogs(newLogs);
    setTerminalInput('');
  };

  return (
    <section className="pt-32 pb-20 px-4 max-w-7xl mx-auto" id="desktop-stage">

      {/* Hero Header */}
      <div className="text-center max-w-4xl mx-auto mb-12 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          {t.eyebrow}
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-[54px] font-bold tracking-tight leading-[1.12]">
          {t.headlineStart} <br className="hidden sm:inline" />
          <span className="text-primary italic font-serif">{t.headlineAccent}</span>
        </h1>

        <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>

        {/* Dual Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenDownloadModal}
            className="flex items-center gap-2.5 bg-primary text-secondary px-8 py-3.5 rounded-full text-base font-semibold shadow-xl hover:opacity-95 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Download className="w-5 h-5" />
            <span>{t.downloadFlagship}</span>
          </button>

          <button
            onClick={onExploreEditions}
            className="flex items-center gap-2.5 bg-accent-soft hover:bg-border text-on-surface px-8 py-3.5 rounded-full text-base font-semibold border border-border transition-all cursor-pointer"
          >
            <span>{t.exploreEditions}</span>
          </button>
        </div>
      </div>

      {/* Interactive Live DeguOS Desktop Stage */}
      <div className="mt-12 rounded-3xl overflow-hidden shadow-2xl border border-border glass-panel relative">

        {/* Top Window Titlebar */}
        <div className="px-6 py-4 bg-surface/80 border-b border-border flex items-center justify-between select-none">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="h-4 w-[1px] bg-border mx-1" />
            <span className="text-xs font-semibold text-muted tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
              {t.workstationTitle} — {theme === 'light' ? t.themeLight : t.themeDark}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-muted">
            <span className="flex items-center gap-1">
              <Wifi className="w-3.5 h-3.5 text-primary" /> {t.meshLabel}
            </span>
            <span className="flex items-center gap-1">
              <Battery className="w-3.5 h-3.5 text-primary" /> {t.powerLabel}
            </span>
            <span className="font-mono-code bg-accent-soft px-2 py-0.5 rounded text-on-surface">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        {/* Desktop Stage Content Area */}
        <div className="min-h-[460px] sm:min-h-[520px] bg-surface/35 backdrop-blur-xl p-6 relative flex flex-col justify-between overflow-hidden">

          {/* Subtle background branding watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
            <span className="text-9xl sm:text-[180px] font-extrabold tracking-tighter">DEGUOS</span>
          </div>

          {/* Active Window Display */}
          <div className="max-w-4xl mx-auto w-full z-10 my-auto">

            {activeWindow === 'terminal' && (
              <div dir="ltr" className="rounded-2xl bg-surface/95 border border-border shadow-xl overflow-hidden font-mono-code text-sm text-left">
                <div className="px-4 py-3 bg-accent-soft/50 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-xs text-on-surface">degu@workstation:~</span>
                  </div>
                  <span className="text-[10px] text-muted bg-primary/10 px-2 py-0.5 rounded">Bash / Zsh</span>
                </div>
                <div className="p-5 h-72 overflow-y-auto space-y-2 text-on-surface/90 text-xs sm:text-sm">
                  {terminalLogs.map((log, idx) => (
                    <div key={idx} className={log.startsWith('$') ? 'text-primary font-semibold' : ''}>
                      {log}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleTerminalSubmit} className="px-4 py-3 bg-accent-soft/30 border-t border-border flex items-center gap-2">
                  <span className="text-primary font-bold">$</span>
                  <input
                    type="text"
                    dir={language === 'en' ? 'ltr' : 'rtl'}
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder={t.terminalPlaceholder}
                    className="w-full bg-transparent border-none outline-none text-on-surface text-xs sm:text-sm placeholder:text-muted"
                  />
                  <button type="submit" className="px-3 py-1 bg-primary text-secondary rounded text-xs font-semibold shrink-0 cursor-pointer">
                    {t.run}
                  </button>
                </form>
              </div>
            )}

            {activeWindow === 'files' && (
              <div className="rounded-2xl bg-surface/95 border border-border shadow-xl overflow-hidden">
                <div className="px-4 py-3 bg-accent-soft/50 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-xs text-on-surface">{t.vaultTitle}</span>
                  </div>
                  <span className="text-[10px] text-muted">{t.encryptedLabel}</span>
                </div>
                <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 bento-grid-depth">
                  {[
                    { name: 'Khwarizm_AI_Core', size: '1.4 GB', type: 'Model' },
                    { name: 'Enclave_Keys', size: '48 KB', type: 'Keyring' },
                    { name: 'Design_System_Core', size: '320 MB', type: 'Archive' },
                    { name: 'Research_Papers_PK', size: '84 MB', type: 'PDF' },
                  ].map((file, i) => (
                    <div
                      key={i}
                      onMouseMove={handleLiquidGelMove}
                      onMouseLeave={handleLiquidGelLeave}
                      className="bento-card p-4 rounded-xl cursor-pointer group overflow-hidden"
                    >
                      <div className="relative z-10">
                        <HardDrive className="w-8 h-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
                        <p className="font-semibold text-xs truncate">{file.name}</p>
                        <p className="text-[10px] text-muted mt-0.5">{file.size} • {file.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeWindow === 'ai' && (
              <div className="rounded-2xl bg-surface/95 border border-border shadow-xl overflow-hidden p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary animate-spin" />
                    <h3 className="font-bold text-base">{t.aiTitle}</h3>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold">{t.aiOnline}</span>
                </div>
                <p className="text-sm text-muted">
                  {t.aiDesc}
                </p>
                <div className="p-4 rounded-xl gel-inset font-mono-code text-xs space-y-2">
                  <p className="text-primary font-semibold">{t.telemetryHeader}</p>
                  <p>Model: Khwarizm-Neural-7B-Instruct</p>
                  <p>Inference Latency: 4.2ms per token (NPU Accelerated)</p>
                </div>
              </div>
            )}

            {activeWindow === 'settings' && (
              <div className="rounded-2xl bg-surface/95 border border-border shadow-xl overflow-hidden p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-base">{t.settingsTitle}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bento-grid-depth">
                  <div
                    onMouseMove={handleLiquidGelMove}
                    onMouseLeave={handleLiquidGelLeave}
                    className="bento-card p-4 rounded-xl overflow-hidden"
                  >
                    <div className="relative z-10">
                      <p className="font-semibold text-xs text-muted">{t.parentOrg}</p>
                      <p className="text-base font-bold mt-1">Khwarizm Systems</p>
                      <a href="https://khwarizmsystems.cc.cd" target="_blank" rel="noopener noreferrer" className="text-xs text-primary underline mt-1 inline-block">khwarizmsystems.cc.cd</a>
                    </div>
                  </div>
                  <div
                    onMouseMove={handleLiquidGelMove}
                    onMouseLeave={handleLiquidGelLeave}
                    className="bento-card p-4 rounded-xl overflow-hidden"
                  >
                    <div className="relative z-10">
                      <p className="font-semibold text-xs text-muted">{t.headquarters}</p>
                      <p className="text-base font-bold mt-1">{t.hqLocation}</p>
                      <p className="text-xs text-muted mt-1">{t.hqSub}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* DeguOS Floating Dock */}
          <div className="flex justify-center z-20 pt-6">
            <div className="glass-panel px-4 py-2.5 rounded-full flex items-center gap-3 shadow-2xl border border-border">

              <button
                onClick={() => setActiveWindow('terminal')}
                className={`p-3 rounded-2xl transition-all flex flex-col items-center group relative cursor-pointer ${
                  activeWindow === 'terminal' ? 'bg-primary text-secondary shadow-lg scale-110' : 'hover:bg-accent-soft text-on-surface'
                }`}
                aria-label={t.dockTerminal}
                title={t.dockTerminal}
              >
                <Terminal className="w-5 h-5" />
                <span className={`absolute -bottom-1 w-1 h-1 rounded-full ${activeWindow === 'terminal' ? 'bg-secondary' : 'bg-primary'}`} />
              </button>

              <button
                onClick={() => setActiveWindow('files')}
                className={`p-3 rounded-2xl transition-all flex flex-col items-center group relative cursor-pointer ${
                  activeWindow === 'files' ? 'bg-primary text-secondary shadow-lg scale-110' : 'hover:bg-accent-soft text-on-surface'
                }`}
                aria-label={t.dockFiles}
                title={t.dockFiles}
              >
                <Folder className="w-5 h-5" />
                <span className={`absolute -bottom-1 w-1 h-1 rounded-full ${activeWindow === 'files' ? 'bg-secondary' : 'bg-primary'}`} />
              </button>

              <button
                onClick={() => setActiveWindow('ai')}
                className={`p-3 rounded-2xl transition-all flex flex-col items-center group relative cursor-pointer ${
                  activeWindow === 'ai' ? 'bg-primary text-secondary shadow-lg scale-110' : 'hover:bg-accent-soft text-on-surface'
                }`}
                aria-label={t.dockAi}
                title={t.dockAi}
              >
                <Sparkles className="w-5 h-5" />
                <span className={`absolute -bottom-1 w-1 h-1 rounded-full ${activeWindow === 'ai' ? 'bg-secondary' : 'bg-primary'}`} />
              </button>

              <button
                onClick={() => setActiveWindow('settings')}
                className={`p-3 rounded-2xl transition-all flex flex-col items-center group relative cursor-pointer ${
                  activeWindow === 'settings' ? 'bg-primary text-secondary shadow-lg scale-110' : 'hover:bg-accent-soft text-on-surface'
                }`}
                aria-label={t.dockSettings}
                title={t.dockSettings}
              >
                <Settings className="w-5 h-5" />
                <span className={`absolute -bottom-1 w-1 h-1 rounded-full ${activeWindow === 'settings' ? 'bg-secondary' : 'bg-primary'}`} />
              </button>

              <div className="h-6 w-[1px] bg-border mx-1" />

              <button
                onClick={onOpenDownloadModal}
                className="px-4 py-2 rounded-xl bg-primary text-secondary text-xs font-semibold shadow hover:opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.dockIso}</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
