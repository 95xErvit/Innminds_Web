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
        <li>
          <a href="#proyectos" className="text-blackIM hover:text-redIM ">Proyectos</a>
        </li>
        <li>
          <a href="#servicios" className="text-blackIM hover:text-redIM">Servicios</a>
        </li>
        <li>
          <a href="#nosotros" className="text-blackIM hover:text-redIM">Equipo</a>
        </li>
      </ul>
    </nav>
  );
};