/**
 * Tiny dependency-free confetti: little spreadsheet "cells" and ✓ marks that burst out of an
 * element, arc upward and fall with gravity. Uses the Web Animations API and cleans up after
 * itself. Does nothing when the user prefers reduced motion.
 */
const COLORS = ['#107c41', '#21a366', '#3dba74', '#7fd1a6', '#e8c77d', '#8fc6ff', '#f2a98a', '#c3a6f0'];

type Options = {
  /** How many pieces. */
  count?: number;
  /** Spread of the fan in degrees, centred on straight up. */
  spread?: number;
  /** Launch speed range in px. */
  power?: [number, number];
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function burst(from: Element, { count = 40, spread = 150, power = [160, 340] }: Options = {}) {
  if (prefersReducedMotion() || typeof document.body.animate !== 'function') return;

  const box = from.getBoundingClientRect();
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;

  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  const finished: Promise<unknown>[] = [];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const isCheck = i % 7 === 0;
    if (isCheck) {
      piece.className = 'confetti-piece check';
      piece.textContent = '✓';
      piece.style.color = color;
      piece.style.fontSize = `${rand(13, 19)}px`;
    } else {
      piece.className = 'confetti-piece';
      const w = rand(6, 11);
      piece.style.width = `${w}px`;
      piece.style.height = `${w * rand(0.55, 1)}px`; // cells are a bit wider than tall
      piece.style.background = color;
    }
    piece.style.left = `${cx + rand(-box.width / 3, box.width / 3)}px`;
    piece.style.top = `${cy}px`;
    layer.appendChild(piece);

    const angle = ((-90 + rand(-spread / 2, spread / 2)) * Math.PI) / 180;
    const speed = rand(power[0], power[1]);
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed;
    const fall = rand(180, 320);
    const spin = rand(-720, 720);
    const duration = rand(900, 1500);

    const anim = piece.animate(
      [
        { transform: 'translate(-50%, -50%) translate(0, 0) rotate(0deg) scale(0.6)', opacity: 1 },
        { transform: `translate(-50%, -50%) translate(${dx * 0.85}px, ${dy * 0.85}px) rotate(${spin * 0.4}deg) scale(1)`, opacity: 1, offset: 0.35 },
        { transform: `translate(-50%, -50%) translate(${dx}px, ${dy + fall}px) rotate(${spin}deg) scale(0.9)`, opacity: 0 },
      ],
      { duration, easing: 'cubic-bezier(0.2, 0.6, 0.35, 1)', fill: 'forwards' },
    );
    finished.push(anim.finished.catch(() => undefined));
  }

  Promise.all(finished).then(() => layer.remove());
}
