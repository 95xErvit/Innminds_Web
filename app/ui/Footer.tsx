'use client'
import Image from 'next/image';
import React from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';

export const Footer = () => {
  
  return ( 
    <footer className="flex text-white py-10 w-full overflow-hidden bg-[#2D64DA] ">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex space-x-8 px-3">
          <a href="#" className="text-white hover:text-pink-400">
            <FaInstagram size={46} />
          </a>
          <a href="#" className="text-white hover:text-blue-300">
            <FaFacebookF size={46} />
          </a>
          <a href="#" className="text-white hover:text-green-400 ease-out">
            <FaWhatsapp size={46} />
          </a>
        </div>
        <div className="flex space-x-8">
          <div className="flex flex-col items-center">
            <a href="/">
              <Image
                src={"/imgs/white-logo.png"}
                alt={"Logo"}
                width={"200"}
                height={"80"}
                className="cursor-pointer"
              />
            </a>
          </div>
        </div>
        <div className='text-'>
          <h3 className="text-3xl font-impact mb-2">
            Contáctanos
          </h3>
          <ul className="space-y-1 font-avenirLight text-xl">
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
    </footer>
  )
}