import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../types';
import {
  applyBackdropTelemetry,
  computeBackdropTelemetry,
  DEFAULT_BACKDROP_TELEMETRY,
} from '../utils/spatialBackdrop';

interface SpatialBackdropProps {
  theme: ThemeMode;
  routeKey: string;
}

export const SpatialBackdrop: React.FC<SpatialBackdropProps> = ({ theme, routeKey }) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const pointerPos = useRef<{ x: number; y: number }>({ x: 720, y: 260 });

  useEffect(() => {
    const el = backdropRef.current;
    if (!el) return;

    applyBackdropTelemetry(el, DEFAULT_BACKDROP_TELEMETRY);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let rafId: number | null = null;

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!backdropRef.current) return;
        const telemetry = computeBackdropTelemetry(
          window.scrollY,
          window.innerHeight,
          document.documentElement.scrollHeight,
          pointerPos.current.x,
          pointerPos.current.y,
          window.innerWidth
        );
        applyBackdropTelemetry(backdropRef.current, telemetry);
      });
    };

    const onScroll = () => scheduleUpdate();
    const onPointerMove = (e: PointerEvent) => {
      pointerPos.current = { x: e.clientX, y: e.clientY };
      scheduleUpdate();
    };
    const onResize = () => scheduleUpdate();

    scheduleUpdate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
    };
  }, [routeKey]);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      data-theme={theme}
      className="spatial-backdrop-root pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: Base Architectural Refraction Mesh & Diagonal Prism Wash */}
      <div className="spatial-canvas-mesh absolute inset-0" />

      {/* Layer 2: Far-Plane Deeply Diffused Atmospheric Liquid Gel Clouds */}
      <div
        className="spatial-orb-layer"
        style={{
          transform: 'translate3d(0, var(--bg-parallax-slow, 0px), 0) scale(var(--bg-depth-scale, 1))',
          opacity: 'var(--bg-far-opacity, 0.62)',
        }}
      >
        <div
          className="absolute -top-48 -start-40 w-[860px] h-[860px] rounded-full"
          style={{
            background:
              theme === 'light'
                ? 'radial-gradient(circle, rgba(125,211,252,0.52) 0%, rgba(186,230,253,0.28) 38%, rgba(226,232,240,0.10) 64%, transparent 76%)'
                : 'radial-gradient(circle, rgba(16,185,129,0.34) 0%, rgba(5,150,105,0.16) 40%, rgba(6,78,59,0.06) 64%, transparent 76%)',
          }}
        />
        <div
          className="absolute top-[24%] -end-48 w-[900px] h-[900px] rounded-full"
          style={{
            background:
              theme === 'light'
                ? 'radial-gradient(circle, rgba(110,231,183,0.44) 0%, rgba(167,243,208,0.24) 40%, rgba(226,232,240,0.08) 66%, transparent 78%)'
                : 'radial-gradient(circle, rgba(20,184,166,0.30) 0%, rgba(6,78,59,0.18) 44%, transparent 76%)',
          }}
        />
        <div
          className="absolute top-[58%] start-[10%] w-[780px] h-[640px] rounded-full"
          style={{
            background:
              theme === 'light'
                ? 'radial-gradient(circle, rgba(196,181,253,0.36) 0%, rgba(186,230,253,0.22) 42%, transparent 74%)'
                : 'radial-gradient(circle, rgba(52,211,153,0.22) 0%, rgba(4,120,87,0.12) 48%, transparent 76%)',
          }}
        />
      </div>

      {/* Layer 3: Near-Plane Crisper Parallax Optical Prism Ribbons */}
      <div
        className="spatial-orb-layer"
        style={{
          transform: 'translate3d(0, var(--bg-parallax-mid, 0px), 0)',
          opacity: 'var(--bg-near-opacity, 0.78)',
        }}
      >
        <div className="spatial-prism-ribbon absolute -top-20 inset-x-0 h-[520px]" />
        <div className="spatial-prism-ribbon-secondary absolute top-[54%] inset-x-0 h-[440px]" />
      </div>

      {/* Layer 4: Pointer-Reactive Optical Caustic Refraction Spotlight */}
      <div className="spatial-pointer-caustic absolute inset-0" />

      {/* Layer 5: Specular Edge Fresnel Wash (compositor-only, zero full-screen backdrop pass) */}
      <div className="spatial-refraction-veil absolute inset-0" />
    </div>
  );
};
