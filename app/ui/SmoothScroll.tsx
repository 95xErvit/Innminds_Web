'use client'
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { cancelFrame, frame } from 'framer-motion';
import 'lenis/dist/lenis.css';
import { resetScroll, scrollToHash, setLenis } from '../lib/smoothScroll';

// Scroll fluido global con Lenis. Se monta una sola vez en el layout.
export const SmoothScroll = () => {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      // Interpolación por frame: sigue a la rueda de inmediato y frena suave.
      // (No usar `duration`: tiene prioridad sobre `lerp` y cada giro de la
      // rueda reinicia una animación larga, lo que se percibe como retraso.)
      lerp: 0.12,
      wheelMultiplier: 1,
      // Los enlaces "#id" los maneja <SmoothLink/> con una curva más suave.
      // Lenis ya respeta prefers-reduced-motion por defecto.
    });
    setLenis(lenis);

    // Se ejecuta en el mismo ciclo de frames que Framer Motion, para que el
    // scroll y las animaciones whileInView se actualicen sincronizados.
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(update, true);

    return () => {
      cancelFrame(update);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  // Al cambiar de página: arriba sin animación y, si la URL trae "#id"
  // (p. ej. /#form desde un servicio), desliza suavemente hasta esa sección.
  useEffect(() => {
    resetScroll();
    const hash = window.location.hash;
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToHash(hash), 450);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
};
