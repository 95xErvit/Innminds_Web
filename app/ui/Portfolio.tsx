'use client'
import React from 'react';
import { PortfolioData } from "../lib/PortfolioData"
import Image from "next/image";

export const Portfolio = () => {
  return (
    <section className='py-10 bg-whiteIM sm:py-16 lg:py-24'>
      <div id="proyectos" className='flex flex-col w-full transition-all duration-500 cursor-default px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl'>
        <h1 className='mn:text-3xl xl:text-5xl font-impact text-start text-blackIM mn:py-2 mn:mx-4 md:mx-0 md:px-2'>
          Descubre como hemos convertido ideas en realidad
        </h1>
        <div className='flex flex-wrap mn:flex-col md:flex-row gap-6 justify-center items-center my-10'>
          {PortfolioData.map((item, index) => (
            <div key={index} className='border-[1px] border-blackIM bg-blackIM flex flex-col mn:w-[310px] mn:h-[400px] xl:w-[380px] xl:h-[450px] hover:shadow-3xl'>
              <div className='border-b-[1px] border-blackIM bg-bluelightIM text-center p-3'>
                <h2 className='text-white font-impact text-[28px]'>
                  {item.title}
                </h2>
              </div>

              <div className='text-whiteIM font-avenirLight p-4 text-xl'>
                <p>
                  {item.description}
                </p>
              </div>
              
              <div className="relative w-[calc(100% - 2px)] group h-80 mx-4 mb-4">
                {item.img.map((img, i) => (
                  <div
                    key={i}
                    className={` bg-white absolute inset-0 transition-opacity duration-1000 ${i === 0 ? 'opacity-100 group-hover:opacity-0' : 'opacity-0 group-hover:opacity-100'}`}
                  >
                    <a href="https://www.vueltalmundotours.com.co/" target="_blank" rel="noopener noreferrer">
                      <Image
                        src={img.src}
                        alt="Proyecto"
                        fill
                        style={{ objectFit: "fill" }}
                        className="transition-opacity duration-300 cursor-pointer"
                      />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};