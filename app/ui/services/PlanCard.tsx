'use client'
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';

export type Plan = {
  Title: string;
  name: string;
  publico: string;
  servicios: string[];
  precio: string;
};

type PlanCardProps = {
  plan: Plan;
  index: number;
  isFeatured: boolean;
  /** Texto del botón de cotizar. */
  ctaLabel?: string;
  /** Columnas en escritorio: 3 ocupa todo el ancho con 3 planes; 4 es el valor por defecto. */
  columns?: 3 | 4;
};

// Tarjeta de plan compartida por la home (Plans) y las páginas de servicios.
// Ancho de cada tarjeta descontando el espacio entre ellas (gap-5 = 1.25rem).
const WIDTH_BY_COLUMNS = {
  3: 'lg:w-[calc((100%-2.5rem)/3)]',
  4: 'xl:w-[calc(25%-0.9375rem)]',
} as const;

export const PlanCard = ({ plan, index, isFeatured, ctaLabel = 'Cotizar este plan', columns = 4 }: PlanCardProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: reduceMotion ? 0 : (index % 4) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.25 } }}
      style={isFeatured ? {
        backgroundImage: 'linear-gradient(145deg, #292627 0%, #1b1a1c 55%, #171619 100%), linear-gradient(to bottom, #ffffff 0%, #fdb104 34%, #e34a21 95%, #2d64da 100%)',
        backgroundOrigin: 'padding-box, border-box',
        backgroundClip: 'padding-box, border-box',
      } : undefined}
      className={`relative flex w-full min-w-0 flex-col rounded-xl border p-6 transition-colors duration-300 sm:w-[calc(50%-0.625rem)] ${WIDTH_BY_COLUMNS[columns]} ${
        isFeatured
          ? "border-transparent shadow-[0_18px_60px_rgba(0,0,0,0.3)]"
          : "border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.055]"
      }`}
    >
      {isFeatured && (
        <span className="absolute right-5 top-5 rounded-full border border-orangeIM/30 bg-orangeIM/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orangeIM">
          Recomendado
        </span>
      )}

      <div className="min-h-32 pr-2">
        <p className="mb-3 pr-28 text-xs font-bold uppercase tracking-[0.16em] text-white/45">
          {plan.Title.replace(/:$/, '')}
        </p>
        <h3 className="max-w-[15rem] text-xl font-semibold leading-snug text-white sm:text-2xl">
          {plan.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/55">{plan.publico}</p>
      </div>

      <div className="my-6 border-t border-white/10 pt-5">
        <p className="text-xs text-white/45">Desde</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight text-white sm:text-[2rem]">
          {plan.precio}
        </p>
      </div>

      <a
        href="https://wa.me/+573008776477?text=Hola,%20estoy%20interesado%20en%20cotizar%20un%20servicio.%20%C2%BFPodr%C3%ADan%20ayudarme?"
        target="_blank"
        rel="noopener noreferrer"
        className={`group mb-6 flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 py-3 text-center text-sm font-bold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orangeIM ${
          isFeatured
            ? "bg-orangeIM text-[#171310] hover:bg-[#ffc13b]"
            : "border border-white/15 bg-white/[0.08] text-white hover:text-[#171310] hover:border-white/30 hover:bg-orangeIM"
        }`}
      >
        {ctaLabel}
        <FiArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>

      <div className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
        <span className="h-px flex-1 bg-white/10" />
        Incluye
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <ul className="space-y-3">
        {plan.servicios.map((servicio, servicioIndex) => (
          <li key={servicioIndex} className="flex gap-3 text-sm leading-relaxed text-white/65">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${isFeatured ? "border-orangeIM/40 text-orangeIM" : "border-white/20 text-white/65"}`}>
              <FiCheck aria-hidden="true" size={11} />
            </span>
            <span>{servicio}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
};
