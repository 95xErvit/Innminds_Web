'use client'
import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * Radar de visión inspirado en el logo de InnMinds (la pupila como núcleo):
 * - El núcleo y la escena siguen sutilmente al cursor.
 * - Rayos que salen de la pupila e "iluminan" proyectos (dar visibilidad).
 * - Anillos de escaneo y nodos que se encienden (potenciar proyectos).
 */

const BLUE = '#2D64DA';
const RED = '#E34A21';
const ORANGE = '#FDB104';
const WHITE = '#F0EDE5';
const BLACK = '#222126';

// Centro de la pupila en el viewBox
const CX = 240;
const CY = 192;

const NODES = [
  { x: 70, y: 70, label: 'WEB' },
  { x: 250, y: 26, label: 'FUTURO' },
  { x: 40, y: 290, label: 'UX/UI' },
  { x: 210, y: 368, label: 'VIDEOJUEGOS' },
  { x: 430, y: 330, label: 'XR' },
  { x: 470, y: 215, label: 'IDEAS' },
];

const BEAM_CYCLE = 6; // segundos de cada ciclo de rayos

// Octágono regular centrado en (cx, cy)
const octagon = (cx: number, cy: number, r: number) =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 8) * (2 * i + 1);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');


export const VisionEye = () => {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.6 });

  const irisX = useTransform(sx, (v) => v * 10);
  const irisY = useTransform(sy, (v) => v * 6);
  const tiltX = useTransform(sy, (v) => v * -6);
  const tiltY = useTransform(sx, (v) => v * 8);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      mx.set(clamp((e.clientX - cx) / (window.innerWidth / 2)));
      my.set(clamp((e.clientY - cy) / (window.innerHeight / 2)));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, mx, my]);

  const spin = (duration: number, direction = 1) =>
    reduce
      ? {}
      : {
          animate: { rotate: 360 * direction },
          transition: { duration, repeat: Infinity, ease: 'linear' as const },
        };

  return (
    <motion.div
      className="relative h-full w-full max-w-[560px] [perspective:900px]"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.svg
        ref={ref}
        viewBox="0 0 500 400"
        className="h-full w-full overflow-visible"
        style={{ rotateX: tiltX, rotateY: tiltY }}
        role="img"
        aria-label="La visión de InnMinds iluminando proyectos hacia el futuro"
      >
        <defs>
          <radialGradient id="ve-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={BLUE} stopOpacity="0.3" />
            <stop offset="60%" stopColor={BLUE} stopOpacity="0.08" />
            <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ve-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={ORANGE} stopOpacity="0.9" />
            <stop offset="100%" stopColor={BLUE} stopOpacity="0.9" />
          </linearGradient>
          <filter id="ve-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* Halo de fondo */}
        <circle cx={CX} cy={CY} r={190} fill="url(#ve-glow)" />

        {/* Anillos de escaneo */}
        <motion.g {...spin(60)}>
          <circle cx={CX} cy={CY} r={168} fill="none" stroke={BLUE} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="2 10" />
        </motion.g>
        <motion.g {...spin(40, -1)}>
          <circle cx={CX} cy={CY} r={140} fill="none" stroke={ORANGE} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="60 22 8 22" />
        </motion.g>
        <motion.g {...spin(28)}>
          <polygon points={octagon(CX, CY, 112)} fill="none" stroke={WHITE} strokeOpacity={0.18} strokeWidth={1} />
          <circle cx={CX + 112} cy={CY} r={3.5} fill={RED} />
        </motion.g>

        {/* Rayos de visión hacia los proyectos */}
        {NODES.map((node, i) => {
          const delay = (i * BEAM_CYCLE) / NODES.length;
          const beamTransition = {
            duration: BEAM_CYCLE,
            delay,
            repeat: Infinity,
            ease: 'easeInOut' as const,
            times: [0, 0.18, 0.55, 0.75, 1],
          };
          return (
            <g key={node.label}>
              <motion.line
                x1={CX}
                y1={CY}
                x2={node.x}
                y2={node.y}
                stroke="url(#ve-beam)"
                strokeWidth={1.5}
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={
                  reduce
                    ? { pathLength: 1, opacity: 0.35 }
                    : { pathLength: [0, 1, 1, 1, 0], opacity: [0, 0.7, 0.7, 0.15, 0] }
                }
                transition={reduce ? undefined : beamTransition}
              />
              {/* Nodo / proyecto */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={14}
                fill={i % 2 ? ORANGE : BLUE}
                filter="url(#ve-blur)"
                initial={reduce ? false : { opacity: 0 }}
                animate={reduce ? { opacity: 0.25 } : { opacity: [0, 0, 0.8, 0.4, 0] }}
                transition={reduce ? undefined : beamTransition}
              />
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={5}
                fill={BLACK}
                strokeWidth={2}
                initial={false}
                animate={
                  reduce
                    ? { stroke: WHITE, scale: 1 }
                    : { stroke: [WHITE, WHITE, ORANGE, ORANGE, WHITE], scale: [1, 1, 1.5, 1.2, 1] }
                }
                transition={reduce ? undefined : beamTransition}
              />
              <motion.text
                x={node.x}
                y={node.y + (node.y > CY ? 24 : -14)}
                textAnchor="middle"
                className="font-impact"
                fontSize={12}
                letterSpacing={2}
                fill={WHITE}
                initial={false}
                animate={reduce ? { opacity: 0.7 } : { opacity: [0.25, 0.25, 1, 0.7, 0.25] }}
                transition={reduce ? undefined : beamTransition}
              >
                {node.label}
              </motion.text>
            </g>
          );
        })}

        {/* ===== Núcleo: la pupila del logo emitiendo la visión ===== */}
        {!reduce && (
          <motion.polygon
            points={octagon(CX, CY, 22)}
            fill="none"
            stroke={BLUE}
            strokeWidth={2}
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: [1, 3.2], opacity: [0.6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <motion.g style={{ x: irisX, y: irisY }}>
          <polygon points={octagon(CX, CY, 22)} fill={BLUE} stroke={WHITE} strokeOpacity={0.5} strokeWidth={2} />
          <motion.g {...spin(10)}>
            <polygon points={octagon(CX, CY, 16)} fill="none" stroke={ORANGE} strokeWidth={2} strokeDasharray="5 4" />
          </motion.g>
          <motion.polygon
            points={octagon(CX, CY, 9)}
            fill={BLACK}
            animate={reduce ? undefined : { scale: [1, 1.3, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>

      </motion.svg>
    </motion.div>
  );
};
