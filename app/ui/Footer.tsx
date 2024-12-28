'use client'
import Image from 'next/image';
import React from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';

export const Footer = () => {
  
  return ( 
    <footer className="flex flex-col py-4 text-white w-full overflow-hidden bg-[#2D64DA]">
      <div className="flex mn:flex-col md:flex-row justify-around items-center m-4 p-4 mn:gap-8 lg:gap-4">
        <div className="flex space-x-8 px-3">
          <a href="#" className="text-white hover:text-pink-400">
            <FaInstagram size={55} />
          </a>
          <a href="#" className="text-white hover:text-blue-300">
            <FaFacebookF size={55} />
          </a>
          <a href="#" className="text-white hover:text-green-400 ease-out">
            <FaWhatsapp size={55} />
          </a>
        </div>
        <div className="flex space-x-8">
          <div className="flex flex-col items-center filter drop-shadow-[0_0_0.5rem_#E34A21] animate-pulse">
            <a href="/">
              <Image
                src={"/imgs/white-logo.png"}
                alt={"Logo"}
                width={"280"}
                height={"80"}
                className="cursor-pointer"
              />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-4xl font-impact mb-2">
            Contáctanos
          </h3>
          <ul className="space-y-1 font-avenirLight font-semibold text-xl">
            <li>
              <a type='tel' className="hover:">+57 0000000000</a>
            </li>
            <li>
              <a type='email' className="hover:">innminds.sas@gmail.com</a>
            </li>
            <li>
              <a href="#" className="hover:">Medellín - colombia</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex mn:flex-col md:flex-row justify-evenly bg-greenGora text-center py-4">
        <div className="flex mn:flex-col md:flex-row justify-center items-center">
          <p className="mn:mt-2 md:mt-0 leading-4 text-OrangeLightGora text-lg">
              © {new Date().getFullYear()} InnMinds Todos los derechos reservados
          </p>
        </div>    
      </div>
    </footer>
  )
}