'use client'
import Image from 'next/image';
import React from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { Reveal } from './Reveal';

export const Footer = () => {
  
  return ( 
    <footer className="flex flex-col py-4 text-white w-full overflow-hidden bg-blackIM">
      <Reveal distance={30} amount={0.1} className="flex mn:flex-col md:flex-row justify-around items-center m-4 p-4 mn:gap-8 lg:gap-4">
        <div className="flex space-x-8 px-3">
          <a 
            href="https://www.instagram.com/innmindsco/" 
            target='_blank'
            rel="noopener noreferrer" 
            className="text-white hover:text-pink-400"
          >
            <FaInstagram
              className="mn:w-8 mn:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16"
            />
          </a>
          <a 
            href="https://www.facebook.com/profile.php?id=61564838560666&locale=es_LA"
            target='_blank'
            rel="noopener noreferrer"  
            className="text-white hover:text-blue-300"
          >
            <FaFacebookF
              className="mn:w-8 mn:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16"
            />
          </a>
          <a 
            href="https://wa.me/+573008776477?text=Hola,%20estoy%20interesado%20en%20cotizar%20un%20servicio.%20%C2%BFPodr%C3%ADan%20ayudarme?" 
            target='_blank'
            rel="noopener noreferrer" 
            className="text-white hover:text-green-400 ease-out"
          >
            <FaWhatsapp
              className="mn:w-8 mn:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16"
            />
          </a>
        </div>

        <div className="flex space-x-8">
          <div className="flex flex-col items-center filter drop-shadow-[0_0_0.5rem_#E34A21] animate-pulse transform-gpu will-change-[opacity]">
            <a href="/">
              <Image
                src={"/imgs/white-logo.png"}
                alt={"Logo"}
                width={"280"}
                height={"80"}
                className="cursor-pointer mn:w-[150px] mn:h-auto md:w-[200px] md:h-auto xl:w-[280px] xl:h-auto"
              />
            </a>
          </div>
        </div>

        <div className='mn:text-center md:text-start'>
          <h3 className="mn:text-2xl xl:text-4xl font-impact mb-2">
            Contáctanos
          </h3>

          <ul className="space-y-1 font-avenirLight font-semibold mn:text-base xl:text-xl">
            <li>
              <a type='tel' className="hover:">+57 3008776477</a>
            </li>

            <li>
              <a href='mailto:innmindsas.co@gmail.com' type='email' className=" hover:underline">innmindsas.co@gmail.com</a>
            </li>

            <li>
              <a className="hover:">Medellín - colombia</a>
            </li>
          </ul>
        </div>
      </Reveal>

      <div className="flex mn:flex-col md:flex-row justify-evenly bg-greenGora text-center p-4">
        <div className="flex mn:flex-col md:flex-row justify-center items-center">
          <p className="mn:mt-2 md:mt-0 leading-4 text-OrangeLightGora text-lg">
              © {new Date().getFullYear()} InnMinds Todos los derechos reservados
          </p>
        </div>    
      </div>
    </footer>
  )
}