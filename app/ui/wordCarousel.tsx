'use client'
import Image from 'next/image';
import React from 'react';

export const WordCarousel = () => {
    
    const titles = [
        "DESARROLLO WEB",
        "*",
        "DISEÑO UX/UI",
        "*",
        "INTELIGENCIA ARTIFICIAL",
        "*",
        "REALIDADES MIXTAS",
        "*",
        "GESTIÓN DE PROYECTOS",
        "*", 
    ];

return ( 
        <section className='bg-blueIM'>
            <div className="relative mx-auto max-w-7xl flex overflow-hidden ">   
                <div className="mn:py-6 xl:py-10 animate-marquee whitespace-nowrap">
                    {titles.map((title, index) => (
                        <span 
                        key={index} 
                        className=" text-white text-nowrap font-impact mn:text-2xl xl:text-5xl mx-2"
                        >
                        {title}    
                    </span>
                    ))}
                </div>

                <div className="absolute top-0 mn:py-6 xl:py-10 animate-marquee2 whitespace-nowrap">
                    {titles.map((title, index) => (
                        <span 
                            key={index} 
                            className=" text-white text-nowrap font-impact mn:text-2xl xl:text-5xl mx-2"
                        >
                            {title}    
                        </span>
                    ))}
                </div>
            </div>
        </section> 
    );
};

