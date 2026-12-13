import type Lenis from 'lenis';

// Instancia global de Lenis (la crea <SmoothScroll/> en el layout raíz).
let lenisInstance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  lenisInstance = lenis;
};

/** Altura del navbar fijo, para que el destino no quede tapado. */
export const NAV_OFFSET = -96;

// Aceleración y frenado suaves: el desplazamiento no se siente brusco.
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Desplaza suavemente hasta un "#id" de la página actual. */
export const scrollToHash = (hash: string) => {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  if (lenisInstance) {
    // Duración proporcional a la distancia (entre 0.9 s y 1.8 s).
    const distance = Math.abs(target.getBoundingClientRect().top);
    const duration = Math.min(1.8, Math.max(0.9, distance / 2200));
    lenisInstance.scrollTo(target, { offset: NAV_OFFSET, duration, easing: easeInOutCubic });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

/** Vuelve al inicio sin animación (al cambiar de página). */
export const resetScroll = () => {
  if (lenisInstance) {
    lenisInstance.resize();
    lenisInstance.scrollTo(0, { immediate: true, force: true });
  } else {
    window.scrollTo(0, 0);
  }
};
