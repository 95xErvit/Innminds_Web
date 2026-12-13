'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiChevronDown, FiCode, FiPenTool } from 'react-icons/fi';
import { IoGameControllerOutline } from 'react-icons/io5';
import { TbAugmentedReality } from 'react-icons/tb';
import { createPortal } from 'react-dom';
import { SERVICE_LINKS, ServiceSlug } from '../lib/ServicePagesData';
import { SmoothLink } from './SmoothLink';

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICE_ICONS: Record<ServiceSlug, React.ElementType> = {
  'desarrollo-web': FiCode,
  'diseno-ux-ui': FiPenTool,
  videojuegos: IoGameControllerOutline,
  'realidades-mixtas': TbAugmentedReality,
};

const LINK_CLASS =
  'text-blackIM hover:text-redIM relative before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-redIM before:transition-all before:duration-300 hover:before:w-full';

/** Enlace a una sección de la home con desplazamiento suave (ver SmoothLink). */
const SectionLink = ({
  hash,
  className,
  onClick,
  children,
}: {
  hash: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) => (
  <SmoothLink href={`/#${hash}`} className={className} onClick={onClick}>
    {children}
  </SmoothLink>
);

export const NavBar = ({ compact = false }: { compact?: boolean }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const isServicePage = pathname.startsWith('/servicios');
  const servicesRef = useRef<HTMLLIElement>(null);
  const [mounted, setMounted] = useState(false);

  // El menú móvil se monta en <body> (portal) para que el header fijo no lo recorte.
  useEffect(() => setMounted(true), []);

  // Cierra menús al cambiar de página.
  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  // Cierra el dropdown con Escape o clic fuera.
  useEffect(() => {
    if (!isServicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsServicesOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setIsServicesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [isServicesOpen]);

  const reveal = (delay: number, y = -24) => ({
    initial: reduceMotion ? false : ({ opacity: 0, y } as const),
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  const hoverScale = reduceMotion ? undefined : { scale: 1.1, transition: { duration: 0.18 } };
  const closeMobile = () => setIsMenuOpen(false);

  return (
    <nav className={`relative flex w-full items-center justify-between px-8 transition-[padding,opacity,filter] duration-500 ${compact ? 'py-3' : 'py-10'}`}>
      {/* Logo */}
      <motion.div {...reveal(0)} className="flex items-center mt-2 mx-6 px-6">
        <div className={`origin-left transition-transform duration-500 ${compact ? 'scale-75' : ''}`}>
          {/* El PNG del logo tiene mucho margen transparente: se recorta a la zona visible
              para que su enlace no tape el contenido debajo del header. */}
          <Link href="/" aria-label="InnMinds, ir al inicio" className="relative block h-11 w-[200px] overflow-hidden md:h-16 md:w-[300px]">
            <Image
              src="/imgs/Logo.png"
              alt="InnMinds"
              width={1892}
              height={1364}
              sizes="300px"
              priority
              className="absolute left-0 top-1/2 w-full -translate-y-1/2 cursor-pointer"
            />
          </Link>
        </div>
      </motion.div>

      {/* Desktop Menu */}
      <ul className={`mx-6 hidden items-center space-x-8 px-6 font-impact transition-[font-size] duration-500 md:flex ${compact ? 'text-2xl' : 'text-3xl'}`}>
        <motion.li {...reveal(0.15)}>
          <motion.span className="inline-block" whileHover={hoverScale}>
            <SectionLink hash="proyectos" className={LINK_CLASS}>
              Proyectos
            </SectionLink>
          </motion.span>
        </motion.li>

        {/* Servicios con submenú */}
        <motion.li
          {...reveal(0.25)}
          ref={servicesRef}
          className="relative"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <motion.button
            type="button"
            whileHover={hoverScale}
            aria-expanded={isServicesOpen}
            aria-haspopup="true"
            aria-controls="submenu-servicios"
            onClick={() => setIsServicesOpen((open) => !open)}
            className={`flex items-center gap-1 ${LINK_CLASS} ${isServicePage ? 'text-redIM' : ''}`}
          >
            Servicios
            <FiChevronDown
              aria-hidden="true"
              className={`h-6 w-6 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
            />
          </motion.button>

          <AnimatePresence>
            {isServicesOpen && (
              // pt-4 crea un "puente" para que el hover no se pierda entre el botón y el panel
              <motion.div
                id="submenu-servicios"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="absolute right-0 top-full z-50 pt-4"
              >
                <div className="w-[420px] rounded-xl border border-blackIM/10 bg-white p-3 shadow-[0_24px_60px_rgba(34,33,38,0.18)]">
                  <ul className="flex flex-col gap-1">
                    {SERVICE_LINKS.map((service, index) => {
                      const Icon = SERVICE_ICONS[service.slug];
                      const isActive = pathname === service.href;
                      return (
                        <motion.li
                          key={service.slug}
                          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05, ease: EASE }}
                        >
                          <Link
                            href={service.href}
                            onClick={() => setIsServicesOpen(false)}
                            className={`group flex items-start gap-4 rounded-lg p-3 transition-colors duration-200 hover:bg-whiteIM focus-visible:bg-whiteIM focus-visible:outline-none ${isActive ? 'bg-whiteIM' : ''}`}
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blackIM text-whiteIM transition-colors duration-200 group-hover:bg-blueIM">
                              <Icon aria-hidden="true" className="h-5 w-5" />
                            </span>
                            <span className="flex flex-col">
                              <span className={`text-xl leading-tight ${isActive ? 'text-redIM' : 'text-blackIM'}`}>
                                {service.label}
                              </span>
                              <span className="mt-1 font-avenirLight text-sm leading-snug text-blackIM/60">
                                {service.description}
                              </span>
                            </span>
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>
                  <div className="mt-2 border-t border-blackIM/10 px-3 pt-3">
                    <SectionLink
                      hash="servicios"
                     
                      onClick={() => setIsServicesOpen(false)}
                      className="font-avenirLight text-sm font-semibold text-blueIM hover:underline"
                    >
                      Ver todos los servicios →
                    </SectionLink>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.li>

        <motion.li {...reveal(0.35)}>
          <motion.span className="inline-block" whileHover={hoverScale}>
            <SectionLink hash="Planes" className={LINK_CLASS}>
              Planes
            </SectionLink>
          </motion.span>
        </motion.li>
      </ul>

      {/* Mobile Menu Button */}
      <motion.div {...reveal(0.2)} className="md:hidden flex items-center">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-blackIM hover:text-redIM focus:outline-none"
          aria-label="Abrir menú"
          aria-expanded={isMenuOpen}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </motion.div>

      {/* Mobile Menu (portal en <body>) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-start overflow-y-auto pb-10"
                data-lenis-prevent
              >
                {/* Logo */}
                <div className="flex items-center mt-2 mx-6 px-6">
                  <Link href="/" onClick={closeMobile}>
                    <Image
                      src="/imgs/Logo.png"
                      alt="Logo"
                      width="0"
                      height="0"
                      sizes="250px"
                      className="w-full cursor-pointer text-center flex items-center"
                    />
                  </Link>
                </div>
                <ul className="flex w-full max-w-sm flex-col items-center space-y-8 px-6 text-center font-impact text-3xl">
                  <motion.li
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                  >
                    <SectionLink hash="proyectos" className={LINK_CLASS} onClick={closeMobile}>
                      Proyectos
                    </SectionLink>
                  </motion.li>

                  {/* Acordeón de servicios */}
                  <motion.li
                    className="w-full"
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
                  >
                    <button
                      type="button"
                      aria-expanded={isMobileServicesOpen}
                      onClick={() => setIsMobileServicesOpen((open) => !open)}
                      className={`mx-auto flex items-center gap-2 ${isServicePage ? 'text-redIM' : 'text-blackIM'} hover:text-redIM`}
                    >
                      Servicios
                      <FiChevronDown
                        aria-hidden="true"
                        className={`h-6 w-6 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isMobileServicesOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 flex flex-col gap-2 rounded-xl bg-whiteIM p-3 text-left">
                            {SERVICE_LINKS.map((service) => {
                              const Icon = SERVICE_ICONS[service.slug];
                              return (
                                <li key={service.slug}>
                                  <Link
                                    href={service.href}
                                    onClick={closeMobile}
                                    className="flex items-center gap-3 rounded-lg p-2 text-xl text-blackIM hover:bg-white hover:text-redIM"
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blackIM text-whiteIM">
                                      <Icon aria-hidden="true" className="h-4 w-4" />
                                    </span>
                                    {service.label}
                                  </Link>
                                </li>
                              );
                            })}
                            <li className="mt-1 border-t border-blackIM/10 pt-2">
                              <SectionLink
                                hash="servicios"
                                onClick={closeMobile}
                                className="block rounded-lg p-2 text-center font-avenirLight text-base font-semibold text-blueIM hover:bg-white"
                              >
                                Ver todos los servicios →
                              </SectionLink>
                            </li>
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>

                  <motion.li
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
                  >
                    <SectionLink hash="Planes" className={LINK_CLASS} onClick={closeMobile}>
                      Planes
                    </SectionLink>
                  </motion.li>
                </ul>
                <button
                  onClick={closeMobile}
                  aria-label="Cerrar menú"
                  className="absolute top-8 right-8 text-blackIM hover:text-redIM focus:outline-none"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </nav>
  );
};
