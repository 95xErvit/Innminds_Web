'use client'
import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export const WhatsappButton = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1, 
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return ( 
    <div
      className={
        `fixed bottom-4 right-8 z-50 transition-opacity duration-500 
        ${ isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`
      }
    >
    <a
      href='https://wa.me/+573008776477?text=Hola,%20estoy%20interesado%20en%20cotizar%20un%20servicio.%20%C2%BFPodr%C3%ADan%20ayudarme?' 
      target='_blank'
      rel="noopener noreferrer"
      className="flex items-center justify-center mn:w-16 mn:h-16 md:w-20 md:h-20 bg-green-400 hover:bg-blue-700 text-white rounded-full shadow-lg transition-transform transform hover:scale-110"
      aria-label="Contact Us"
    >
      <div className="text-white hover:text-white">
        <FaWhatsapp size={50} />
      </div>
    </a>
  </div>
  )
}