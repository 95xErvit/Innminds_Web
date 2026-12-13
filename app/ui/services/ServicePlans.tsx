'use client'
import React from 'react';
import { PlansData } from '../../lib/PlansData';
import { PlanCard } from './PlanCard';
import { Reveal } from '../Reveal';

type ServicePlansProps = {
  /** Nombre de la categoría en PlansData */
  category: string;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  ctaLabel?: string;
  
  /** Clases extra para el título (p. ej. fuente pixel en Videojuegos) */
  titleClassName?: string;
  className?: string;
  id?: string;
};

// Sección de planes de un servicio, reutilizando la tarjeta de la home.
export const ServicePlans = ({
  category,
  title,
  subtitle = 'Elige el punto de partida ideal para tu proyecto. Todos los planes se ajustan a tu medida.',
  ctaLabel,
  titleClassName = 'font-impact',
  className = '',
  id = 'planes',
}: ServicePlansProps) => {
  const plans = PlansData.find((c) => c.category === category)?.plans ?? [];
  const featured = Math.floor((plans.length - 1) / 2);

  return (
    <section
      id={id}
      className={`bg-blackIM py-16 text-whiteIM sm:py-24 ${className}`}
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '34px 34px',
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className={`${titleClassName} text-4xl leading-tight text-white sm:text-5xl`}>
            {title ?? <>Planes de <span className="text-orangeIM">{category}</span></>}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-avenirLight text-base text-white/60 sm:text-lg">{subtitle}</p>
        </Reveal>

        <div className="flex flex-wrap items-stretch justify-center gap-5">
          {plans.map((plan, index) => (
            <PlanCard
              key={`${plan.Title}-${plan.name}`}
              plan={plan}
              index={index}
              isFeatured={index === featured}
              ctaLabel={ctaLabel}
              // Con 3 planes las tarjetas se reparten todo el ancho del contenedor
              columns={plans.length === 3 ? 3 : 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
