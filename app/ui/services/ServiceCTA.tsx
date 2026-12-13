'use client'
import React from 'react';
import { Reveal } from '../Reveal';
import { SmoothLink } from '../SmoothLink';

type ServiceCTAProps = {
  title?: React.ReactNode;
  description?: string;
  buttonLabel?: string;
};

// Bloque final de cada página de servicio: lleva al formulario de contacto.
export const ServiceCTA = ({
  title = <>¿Hablamos de <span className="text-orangeIM">tu proyecto</span>?</>,
  description = 'Cuéntanos tu idea y te ayudamos a convertirla en un caso de éxito.',
  buttonLabel = 'Contáctanos',
}: ServiceCTAProps) => (
  <section className="bg-blueIM px-6 py-16 text-white md:py-36">
    <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
      <div>
        <h2 className="font-impact text-4xl leading-tight md:text-5xl">{title}</h2>
        
        <p className="mt-3 max-w-xl font-avenirLight text-lg text-white/85">{description}</p>
      </div>

      <SmoothLink
        href="/#form"
        className="shrink-0 rounded bg-white px-8 py-4 font-impact text-2xl tracking-wider text-blueIM transition-colors duration-300 hover:bg-blackIM hover:text-white"
      >
        {buttonLabel}
      </SmoothLink>
    </Reveal>
  </section>
);
