'use client'
import { motion, useReducedMotion } from 'framer-motion';

// Transición suave entre páginas: el contenido aparece con un fundido.
// (Solo opacidad: un transform rompería el navbar fijo.)
export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
