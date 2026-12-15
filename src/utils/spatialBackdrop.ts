export interface BackdropTelemetry {
  mouseX: string;
  mouseY: string;
  scrollProgress: number;
  parallaxSlowPx: string;
  parallaxMidPx: string;
  nearOpacity: string;
  farOpacity: string;
  depthScale: string;
}

export const DEFAULT_BACKDROP_TELEMETRY: BackdropTelemetry = {
  mouseX: '50.0%',
  mouseY: '28.0%',
  scrollProgress: 0,
  parallaxSlowPx: '0.0px',
  parallaxMidPx: '0.0px',
  nearOpacity: '0.78',
  farOpacity: '0.62',
  depthScale: '1.000',
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeBackdropTelemetry(
  scrollY: number,
  viewportHeight: number,
  documentHeight: number,
  pointerX: number,
  pointerY: number,
  viewportWidth: number
): BackdropTelemetry {
  const maxScroll = Math.max(1, documentHeight - viewportHeight);
  const progress = clamp(scrollY / maxScroll, 0, 1);

  const normX = viewportWidth > 0 ? clamp(pointerX / viewportWidth, 0, 1) : 0.5;
  const normY = viewportHeight > 0 ? clamp(pointerY / viewportHeight, 0, 1) : 0.28;

  const parallaxSlow = progress === 0 ? 0 : -progress * 48;
  const parallaxMid = progress === 0 ? 0 : -progress * 92;

  // Cross-fade focal depth between crisp near-plane prism ribbons and deep atmospheric orbs
  const depthWave = Math.sin(progress * Math.PI);
  const nearOpacity = 0.78 - depthWave * 0.26;
  const farOpacity = 0.62 + depthWave * 0.30;
  const depthScale = 1 + depthWave * 0.045;

  return {
    mouseX: `${(normX * 100).toFixed(1)}%`,
    mouseY: `${(normY * 100).toFixed(1)}%`,
    scrollProgress: Number(progress.toFixed(4)),
    parallaxSlowPx: `${parallaxSlow.toFixed(1)}px`,
    parallaxMidPx: `${parallaxMid.toFixed(1)}px`,
    nearOpacity: nearOpacity.toFixed(2),
    farOpacity: farOpacity.toFixed(2),
    depthScale: depthScale.toFixed(3),
  };
}

export function applyBackdropTelemetry(
  element: HTMLElement,
  telemetry: BackdropTelemetry
): void {
  element.style.setProperty('--bg-mouse-x', telemetry.mouseX);
  element.style.setProperty('--bg-mouse-y', telemetry.mouseY);
  element.style.setProperty('--bg-parallax-slow', telemetry.parallaxSlowPx);
  element.style.setProperty('--bg-parallax-mid', telemetry.parallaxMidPx);
  element.style.setProperty('--bg-near-opacity', telemetry.nearOpacity);
  element.style.setProperty('--bg-far-opacity', telemetry.farOpacity);
  element.style.setProperty('--bg-depth-scale', telemetry.depthScale);
}
