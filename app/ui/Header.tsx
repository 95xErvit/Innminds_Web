'use client'
import React, { useEffect, useState } from 'react';
import { NavBar } from "./NavBar"

// A partir de este scroll (px) el navbar queda fijo, compacto y tenue.
const SCROLL_THRESHOLD = 120;

export const Headers = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Reserva el espacio del header para que el contenido no salte */}
      <div aria-hidden="true" className="h-32" />
      <header
        className={`fixed inset-x-0 top-0 z-40 flex w-full transition-[height,background-color,box-shadow] duration-500 ease-out ${
          scrolled
            ? // Fondo translúcido con desenfoque y menú tenue; colores reales al pasar el mouse o con teclado
              'h-20 bg-[#f0ede5]/80 backdrop-blur-md [&>nav]:opacity-45 [&>nav]:grayscale hover:bg-[#f0ede5] hover:shadow-[0_8px_30px_rgba(34,33,38,0.12)] hover:[&>nav]:opacity-100 hover:[&>nav]:grayscale-0 has-[:focus-visible]:bg-[#f0ede5] has-[:focus-visible]:[&>nav]:opacity-100 has-[:focus-visible]:[&>nav]:grayscale-0'
            : 'h-32 bg-[#f0ede5]'
        }`}
      >
        <NavBar compact={scrolled} />
      </header>
    </>
  )
}
