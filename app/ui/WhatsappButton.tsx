'use client'
import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Link from "next/link";

export const WhatsappButton = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
      const footer = document.querySelector("footer"); // Asegúrate de que el Footer tenga la etiqueta <footer>
      if (!footer) return;
  
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(!entry.isIntersecting);
        },
        {
          root: null, // Usa la ventana de visualización
          threshold: 0.1, // Detecta cuando el 10% del Footer está en la vista
        }
      );
  
      observer.observe(footer);
  
      return () => observer.disconnect();
    }, []);

  return ( 
    <div
        className={`fixed bottom-4 right-8 z-50 transition-opacity duration-500 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
    <Link
      href='https://wa.me/+573104684683' 
      target='_blank'
      className="flex items-center justify-center w-20 h-20 bg-green-400 hover:bg-blue-700 text-white rounded-full shadow-lg transition-transform transform hover:scale-110"
      aria-label="Contact Us"
    >
        <div className="text-white hover:text-white">
            <FaWhatsapp size={50} />
        </div>
    </Link>
  </div>
  )
}