'use client';
import React, { useState } from 'react';
import Image from 'next/image';

export const NavBar = ({ SetModalOpen }: any) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between w-full py-10 px-8 relative">
      {/* Logo */}
      <div className="flex items-center mt-2 mx-6 px-6">
        <a href="/">
          <Image
            src="/imgs/Logo.png"
            alt="Logo"
            width="0"
            height="0"
            sizes="300px"
            className="w-full cursor-pointer text-center flex items-center"
          />
        </a>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-8 font-impact text-3xl mx-6 px-6">
        <li className="transition ease-in-out delay-180 hover:scale-110 duration-180">
          <a
            href="#proyectos"
            className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
          >
            Proyectos
          </a>
        </li>
        <li className="transition ease-in-out delay-180 hover:scale-110 duration-180">
          <a
            href="#servicios"
            className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
          >
            Servicios
          </a>
        </li>
        <li className="transition ease-in-out delay-180 hover:scale-110 duration-180">
          <a
            href="#nosotros"
            className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
          >
            Nosotros
          </a>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-blackIM hover:text-redIM focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-start">
          {/* Logo */}
          <div className="flex items-center mt-2 mx-6 px-6">
            <a href="/">
              <Image
                src="/imgs/Logo.png"
                alt="Logo"
                width="0"
                height="0"
                sizes="250px"
                className="w-full cursor-pointer text-center flex items-center"
              />
            </a>
          </div>
          <ul className="space-y-8 text-center font-impact text-3xl">
            <li>
              <a
                href="#proyectos"
                className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Proyectos
              </a>
            </li>
            <li>
              <a
                href="#servicios"
                className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </a>
            </li>
            <li>
              <a
                href="#nosotros"
                className="text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Nosotros
              </a>
            </li>
          </ul>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-8 right-8 text-blackIM hover:text-redIM focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}
    </nav>
  );
};