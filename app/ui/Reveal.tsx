'use client'
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Retraso en segundos antes de iniciar la animación. */
  delay?: number;
  /** Duración de la transición en segundos. */
  duration?: number;
  /** Desplazamiento inicial en px (eje Y por defecto). */
  distance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  /** Porción del elemento que debe ser visible para disparar la animación (0 a 1). */
  amount?: number;
  as?: 'div' | 'section' | 'article' | 'li' | 'h1' | 'h2' | 'p';
};

// Curva suave (easeOutExpo-like) compartida por todas las animaciones de entrada.
const EASE = [0.22, 1, 0.36, 1] as const;

export const Reveal = ({
  children,
  className,
  delay = 0,
  duration = 0.8,
  distance = 40,
  direction = 'up',
  amount = 0.2,
  as = 'div',
}: RevealProps) => {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  const offset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  }[direction];

  return (
    <MotionTag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
};
