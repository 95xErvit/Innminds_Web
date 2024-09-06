'use client'
import React from 'react';
import Image from "next/image";

export const NavBar = ({SetModalOpen} : any) => {
  return (
    <nav className="flex items-center w-full justify-between p-6 px-8">
      <div className="flex justify-center items-center mt-2 mx-6 px-6">
        <a href="/">
          <Image
            src={"/imgs/Logo.png"}
            alt={"Logo"}
            width="0"
            height="0"
            sizes="250px"
            className="w-full h-auto cursor-pointer text-center flex items-center"
          />
        </a>
      </div>
      <ul className="flex items-center space-x-8 font-impact text-2xl mx-6 px-6">
        <li className='transition ease-in-out delay-150 hover:scale-110 duration-150'>
          <a 
            href="#proyectos" 
            className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
          >
            Proyectos
          </a>
        </li>
        <li className='transition ease-in-out delay-150 hover:scale-110 duration-150'>
          <a 
            href="#servicios" 
            className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
          >
            Servicios
          </a>
        </li>
        <li className='transition ease-in-out delay-150 hover:scale-110 duration-150'>
          <a 
            href="#nosotros" 
            className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
          >
            Equipo
          </a>
        </li>
      </ul>
    </nav>
  );
};