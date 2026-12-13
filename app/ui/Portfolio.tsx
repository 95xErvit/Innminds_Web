'use client'
import React from 'react';
import { PortfolioData } from "../lib/PortfolioData"
import Image from "next/image";
import { Reveal } from "./Reveal";

export const Portfolio = () => {
  return (
    <section id="proyectos" className='py-10 bg-whiteIM sm:py-16 lg:py-24'>
      <div className='flex flex-col w-full cursor-default px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl'>
        <Reveal as="h1" className='mn:text-3xl xl:text-5xl font-impact text-start text-blackIM mn:py-2 mn:mx-4 md:mx-0 md:px-2'>
          Descubre como hemos convertido ideas en realidad
        </Reveal>
        <div className='grid grid-cols-1 gap-6 my-10 md:grid-cols-2 lg:grid-cols-3'>
          {PortfolioData.map((item, index) => (
            <Reveal key={index} delay={(index % 3) * 0.12} className='h-full'>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver proyecto ${item.title}`}
                className='group flex h-full flex-col overflow-hidden rounded-[4px] bg-blackIM transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueIM'
              >
                {/* Imagen protagonista */}
                <div className='relative aspect-[16/10] w-full overflow-hidden bg-white'>
                  {item.img.map((img, i) => (
                    <div
                      key={i}
                      className={`absolute inset-0 transition-opacity duration-700 ${i === 0 ? 'opacity-100 group-hover:opacity-0' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt ?? item.title}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>

                {/* Información */}
                <div className='flex flex-1 flex-col p-6'>
                  <span className='mb-3 w-fit border border-orangeIM/50 px-2.5 py-1 font-avenirLight text-xs uppercase tracking-widest text-orangeIM'>
                    {item.category}
                  </span>
                  <h2 className='font-impact text-3xl leading-tight text-whiteIM'>
                    {item.title}
                  </h2>
                  <p className='mt-3 font-avenirLight text-base leading-relaxed text-whiteIM/75'>
                    {item.description}
                  </p>
                  <span className='mt-auto pt-6 font-impact text-lg tracking-wide text-whiteIM transition-colors duration-300 group-hover:text-orangeIM'>
                    Ver proyecto →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};