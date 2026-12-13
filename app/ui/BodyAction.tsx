'use client'
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Tipografia  from "@/public/imgs/Tipografia.png"
import { Reveal } from './Reveal';

export const BodyAction = () => {
    const [dimensions, setDimensions] = useState({ width: 450, height: 150 });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 640) {
        setDimensions({ width: 95, height: 90 }); // Tamaño para pantallas pequeñas
      } else if (window.innerWidth <= 768) {
        setDimensions({ width: 150, height: 100 }); // Tamaño para pantallas medianas
      } else if (window.innerWidth <= 1024) {
        setDimensions({ width: 200, height: 120 }); // Tamaño para pantallas grandes
      } else {
        setDimensions({ width: 450, height: 150 }); // Tamaño máximo
      }
    };

    handleResize(); // Ejecutar una vez para establecer dimensiones iniciales
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

    return(
        <div id="nosotros" className='mt-6'>
            <div className="flex mn:flex-col xl:flex-row justify-between xl:p-14 xl:pb-0 xl:pr-0 bg-whiteIM">
                <div className='md:m-8 mn:text-center md:text-start'>
                    <Reveal as="h1" className='flex mn:justify-center md:justify-start mn:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-impact text-blackIM mn:py-2 mn:mx-4 md:mx-8 md:px-8 md:mt-8 md:pt-8'>
                        ¡Convierte tus ideas<br/> en éxitos!
                    </Reveal>
                    <Reveal as="p" delay={0.2} className='flex mn:justify-center md:justify-start mn:text-base md:text-xl lg:text-2xl font-avenirNextLight text-blackIM mn:pl-4 mn:pr-4 md:m-4 md:ml-8 md:p-2 md:pl-8 xl:w-[811px] xl:h-[110px]'>
                        En InnMinds nos especializamos en asesorar e implementar 
                        integraciones en la nube, convirtiendo ideas pequeñas en grandes 
                        éxitos de mercado y transformando emprendimientos en casos de éxito.
                    </Reveal>
                </div>
                <Reveal direction="left" distance={60} delay={0.3} duration={1} className="relative flex justify-end xl:mt-6 xl:pt-6">
                    <Image
                        src={Tipografia.src}
                        alt='icon_estructure_innminds'
                        style={{ objectFit: "cover" }}
                        width={dimensions.width}
                        height={dimensions.height}
                    /> 
                </Reveal>
            </div>
        </div>
    )
}