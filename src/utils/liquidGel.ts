import type React from 'react';

export interface RefractionRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface RefractionState {
  x: string;
  y: string;
  invX: string;
  invY: string;
  angle: string;
  tiltX: string;
  tiltY: string;
}

export const DEFAULT_REFRACTION_STATE: RefractionState = {
  x: '24%',
  y: '14%',
  invX: '76%',
  invY: '86%',
  angle: '132deg',
  tiltX: '0deg',
  tiltY: '0deg',
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeRefractionState(
  clientX: number,
  clientY: number,
  rect: RefractionRect
): RefractionState {
  if (rect.width <= 0 || rect.height <= 0) {
    return DEFAULT_REFRACTION_STATE;
  }

  const normX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const normY = clamp((clientY - rect.top) / rect.height, 0, 1);

  const dx = normX - 0.5;
  const dy = normY - 0.5;
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = Math.round(((angleRad * 180) / Math.PI + 450) % 360);

  // Subtle spatial optical tilt capped at +/- 1.5deg for architectural poise
  const tiltX = (-dy * 3.0).toFixed(2);
  const tiltY = (dx * 3.0).toFixed(2);

  return {
    x: `${(normX * 100).toFixed(1)}%`,
    y: `${(normY * 100).toFixed(1)}%`,
    invX: `${((1 - normX) * 100).toFixed(1)}%`,
    invY: `${((1 - normY) * 100).toFixed(1)}%`,
    angle: `${angleDeg}deg`,
    tiltX: `${tiltX}deg`,
    tiltY: `${tiltY}deg`,
  };
}

export function applyRefractionStyle(
  element: HTMLElement,
  state: RefractionState
): void {
  element.style.setProperty('--gel-x', state.x);
  element.style.setProperty('--gel-y', state.y);
  element.style.setProperty('--gel-inv-x', state.invX);
  element.style.setProperty('--gel-inv-y', state.invY);
  element.style.setProperty('--gel-angle', state.angle);
  element.style.setProperty('--gel-tilt-x', state.tiltX);
  element.style.setProperty('--gel-tilt-y', state.tiltY);
}

export function handleLiquidGelMove(e: React.MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  const nextState = computeRefractionState(e.clientX, e.clientY, rect);
  applyRefractionStyle(e.currentTarget, nextState);
}

export function handleLiquidGelLeave(e: React.MouseEvent<HTMLElement>): void {
  applyRefractionStyle(e.currentTarget, DEFAULT_REFRACTION_STATE);
}
