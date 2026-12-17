import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  language: Language;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language].footer;

  return (
    <footer className="border-t border-border/80 spatial-footer-glass py-16 px-4 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">

        {/* Brand Column with DeguOS Logo SVG */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white border border-border/70 flex items-center justify-center font-bold text-lg shadow-md overflow-hidden p-1">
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
            <span className="font-bold text-lg tracking-tight">DeguOS</span>
          </div>
          <p className="text-xs text-muted leading-relaxed">
            {t.brandDesc}
          </p>
        </div>

        {/* 1. Khwarizm Systems */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">{t.khwarizmTitle}</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><a href="https://khwarizmsystems.cc.cd" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.aboutUs}</a></li>
            <li><button onClick={() => onNavigate('/resources/wiki')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.ecosystem}</button></li>
            <li><a href="https://khwarizmsystems.cc.cd" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.careers}</a></li>
            <li><a href="https://khwarizmsystems.cc.cd" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.newsroom}</a></li>
          </ul>
        </div>

        {/* 2. Editions */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">{t.editionsTitle}</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><button onClick={() => onNavigate('/editions/core')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.core}</button></li>
            <li><button onClick={() => onNavigate('/editions/server')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.server}</button></li>
            <li><button onClick={() => onNavigate('/editions/lite')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.lite}</button></li>
            <li><button onClick={() => onNavigate('/editions/desktop')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.desktop}</button></li>
            <li><button onClick={() => onNavigate('/editions/education')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.education}</button></li>
            <li><button onClick={() => onNavigate('/editions/premium')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.premium}</button></li>
            <li><button onClick={() => onNavigate('/editions/ultra')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.ultra}</button></li>
            <li><button onClick={() => onNavigate('/editions/organization')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.editionsLinks.organization}</button></li>
          </ul>
        </div>

        {/* 3. Resources */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">{t.resourcesTitle}</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><button onClick={() => onNavigate('/resources/videos')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.videos}</button></li>
            <li><button onClick={() => onNavigate('/resources/blog')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.blog}</button></li>
            <li><button onClick={() => onNavigate('/resources/wiki')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.wiki}</button></li>
            <li><button onClick={() => onNavigate('/resources/')} className="hover:text-primary transition-colors text-start rtl-hover-link">{t.support}</button></li>
            <li><button onClick={() => onNavigate('/downloads/')} className="hover:text-primary transition-colors text-start font-semibold text-primary rtl-hover-link">{t.downloadCenter}</button></li>
          </ul>
        </div>

        {/* 4. Communication */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">{t.communicationTitle}</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><a href="https://socioon.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.socioon}</a></li>
            <li><a href="https://asani.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.asani}</a></li>
            <li><a href="https://bsky.app" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.bluesky}</a></li>
            <li><a href="https://joinmastodon.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.mastodon}</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.facebook}</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.instagram}</a></li>
            <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors rtl-hover-link">{t.communicationLinks.youtube}</a></li>
          </ul>
        </div>

      </div>

      {/* Other (Legal & Trust pages list with clickable links) */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">{t.otherTitle}</h4>
          <p className="text-xs text-muted">{t.copyright}</p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
          <button onClick={() => onNavigate('/legal/')} className="hover:text-primary font-semibold text-primary rtl-hover-link">{t.legalLinks.hub}</button>
          <button onClick={() => onNavigate('/legal/terms')} className="hover:text-primary rtl-hover-link">{t.legalLinks.terms}</button>
          <button onClick={() => onNavigate('/legal/privacy')} className="hover:text-primary rtl-hover-link">{t.legalLinks.privacy}</button>
          <button onClick={() => onNavigate('/legal/cookies')} className="hover:text-primary rtl-hover-link">{t.legalLinks.cookies}</button>
          <button onClick={() => onNavigate('/legal/buyer')} className="hover:text-primary rtl-hover-link">{t.legalLinks.buyer}</button>
          <button onClick={() => onNavigate('/legal/organization')} className="hover:text-primary rtl-hover-link">{t.legalLinks.organization}</button>
          <button onClick={() => onNavigate('/legal/licenses')} className="hover:text-primary rtl-hover-link">{t.legalLinks.licenses}</button>
          <button onClick={() => onNavigate('/legal/copyright')} className="hover:text-primary rtl-hover-link">{t.legalLinks.copyright}</button>
          <button onClick={() => onNavigate('/legal/trademark')} className="hover:text-primary rtl-hover-link">{t.legalLinks.trademark}</button>
          <button onClick={() => onNavigate('/legal/legal-notice')} className="hover:text-primary rtl-hover-link">{t.legalLinks.legalNotice}</button>
          <span className="text-border">|</span>
          <button onClick={() => onNavigate('/trust/')} className="hover:text-primary font-semibold text-primary rtl-hover-link">{t.trustLinks.center}</button>
          <button onClick={() => onNavigate('/trust/security')} className="hover:text-primary rtl-hover-link">{t.trustLinks.security}</button>
          <button onClick={() => onNavigate('/trust/code-signing')} className="hover:text-primary rtl-hover-link">{t.trustLinks.codeSigning}</button>
          <button onClick={() => onNavigate('/trust/support-lifecycle')} className="hover:text-primary rtl-hover-link">{t.trustLinks.supportLifecycle}</button>
          <button onClick={() => onNavigate('/trust/products&editions')} className="hover:text-primary rtl-hover-link">{t.trustLinks.productsEditions}</button>
        </div>
      </div>
    </footer>
  );
};
