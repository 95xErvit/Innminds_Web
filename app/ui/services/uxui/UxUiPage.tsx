'use client'
import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiCheck, FiHash as FiFrame, FiImage, FiMessageCircle, FiMousePointer, FiPenTool, FiSquare, FiType } from 'react-icons/fi';
import { UxData } from '../../../lib/ServicePagesData';
import { Reveal } from '../../Reveal';
import { SmoothLink } from '../../SmoothLink';
import { ServicePlans } from '../ServicePlans';
import { ServiceCTA } from '../ServiceCTA';
import { Playground } from './Playground';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FIGMA_BLUE = '#0D99FF';

const dotGrid = {
  backgroundImage: 'radial-gradient(circle, rgba(34,33,38,0.18) 1px, transparent 1px)',
  backgroundSize: '22px 22px',
};

/* ------------------------------------------------------------------ */
/* Piezas reutilizables estilo Figma                                    */
/* ------------------------------------------------------------------ */
const SelectionBox = ({ label, children, className = '' }: { label?: string; children: React.ReactNode; className?: string }) => (
  <div className={`relative ${className}`} style={{ outline: `1.5px solid ${FIGMA_BLUE}` }}>
    {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map((pos) => (
      <span key={pos} aria-hidden="true" className={`absolute ${pos} h-2 w-2 border bg-white`} style={{ borderColor: FIGMA_BLUE }} />
    ))}
    {label && (
      <span
        aria-hidden="true"
        className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold text-white"
        style={{ backgroundColor: FIGMA_BLUE }}
      >
        {label}
      </span>
    )}
    {children}
  </div>
);

const Cursor = ({ name, color, path, delay = 0 }: { name: string; color: string; path: { x: number[]; y: number[] }; delay?: number }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-20"
      initial={{ x: path.x[0], y: path.y[0] }}
      animate={reduceMotion ? undefined : { x: path.x, y: path.y }}
      transition={{ duration: 9, delay, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
    >
      <FiMousePointer className="h-5 w-5 -rotate-12" style={{ color, fill: color }} />
      <span className="ml-4 mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-semibold text-white" style={{ backgroundColor: color }}>
        {name}
      </span>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Hero: lienzo de Figma                                                */
/* ------------------------------------------------------------------ */
const Hero = () => {
  const reduceMotion = useReducedMotion();
  const tools = [FiMousePointer, FiFrame, FiSquare, FiPenTool, FiType, FiImage, FiMessageCircle];
  const layers = ['Hero', 'Título', 'Descripción', 'Botón CTA', 'Ilustración', 'Nota del cliente'];

  return (
    <section className="bg-[#E5E5E5]">
      {/* Barra superior */}
      <div className="flex items-center justify-between bg-[#2C2C2C] px-4 py-2 text-white">
        <div aria-hidden="true" className="flex cursor-default select-none items-center gap-1">
          {tools.map((Icon, i) => (
            <span
              key={i}
              className={`flex h-8 w-8 items-center justify-center rounded ${i === 0 ? 'text-white' : 'text-white/70'}`}
              style={i === 0 ? { backgroundColor: FIGMA_BLUE } : undefined}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
            </span>
          ))}
        </div>

        <p className="hidden text-xs text-white/70 md:block">
          InnMinds / <span className="text-white">Diseño UX/UI</span>
        </p>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[
              ['Y', '#E34A21'],
              ['E', '#2D64DA'],
              ['C', '#FDB104'],
            ].map(([letter, color]) => (
              <span key={letter} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#2C2C2C] text-xs font-bold" style={{ backgroundColor: color }}>
                {letter}
              </span>
            ))}
          </div>

          {/* Decorativo: simula el botón de Figma, sin acción */}
          <span aria-hidden="true" className="cursor-default select-none rounded-md px-3 py-1.5 text-xs font-semibold" style={{ backgroundColor: FIGMA_BLUE }}>
            Compartir
          </span>
        </div>
      </div>

      <div className="flex">
        {/* Panel de capas */}
        <aside aria-hidden="true" className="hidden w-56 shrink-0 border-r border-black/10 bg-white p-3 xl:block">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-black/50">Capas</p>
          <ul className="space-y-1 text-sm text-black/80">
            {layers.map((layer, i) => (
              <li key={layer} className={`flex items-center gap-2 rounded px-2 py-1 ${i === 1 ? 'bg-[#E5F4FF]' : ''}`} style={{ paddingLeft: i === 0 ? 8 : 24 }}>
                {i === 0 ? <FiFrame className="h-3.5 w-3.5" /> : i === 1 || i === 2 ? <FiType className="h-3.5 w-3.5" /> : <FiSquare className="h-3.5 w-3.5" />}
                {layer}
              </li>
            ))}
          </ul>
        </aside>

        {/* Lienzo */}
        <div className="relative flex-1 overflow-hidden px-4 py-14 md:px-10 md:py-20" style={dotGrid}>
          <Cursor name="Yeimy" color="#E34A21" path={{ x: [40, 260, 520, 180], y: [80, 220, 120, 360] }} />
          <Cursor name="Erik" color="#2D64DA" path={{ x: [700, 480, 820, 620], y: [300, 90, 200, 420] }} delay={1.5} />
          <Cursor name="Cliente" color="#B8860B" path={{ x: [300, 640, 380, 900], y: [420, 380, 60, 160] }} delay={3} />

          <div className="mx-auto max-w-6xl">
          {/* Nombre del frame, alineado con su borde izquierdo como en Figma */}
          <p className="mb-2 text-xs font-semibold text-black/50">Hero — 1440 × 900</p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative grid grid-cols-1 items-center gap-10 rounded-sm bg-white p-8 shadow-sm md:p-14 lg:grid-cols-2"
          >
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-redIM">Servicio · Diseño UX/UI</p>
              <SelectionBox label="Fill × Hug">
                <h1 className="font-impact text-5xl leading-[1.05] text-blackIM md:text-7xl">
                  Diseñamos experiencias que tus usuarios <span className="text-blueIM">aman</span> usar
                </h1>
              </SelectionBox>
              <p className="mt-10 max-w-lg font-avenirLight text-lg text-blackIM/70">
                Investigamos, prototipamos y probamos cada pantalla para que tu producto sea claro, bonito y fácil de usar desde el primer clic.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <SmoothLink href="/#form" className="rounded bg-blueIM px-6 py-3 font-impact text-xl tracking-wider text-white transition-colors duration-300 hover:bg-blackIM">
                  Diseñemos juntos
                </SmoothLink>
                <SmoothLink href="#playground" className="rounded border border-blackIM/20 px-6 py-3 font-impact text-xl tracking-wider text-blackIM transition-colors duration-300 hover:border-blueIM hover:text-blueIM">
                  Jugar con el lienzo
                </SmoothLink>
              </div>
            </div>

            {/* Mini prototipo con conexiones */}
            <div className="relative mx-auto h-[340px] w-full max-w-md">
              <svg aria-hidden="true" className="absolute inset-0 h-full w-full" fill="none">
                <path d="M150 90 C 230 90, 230 200, 300 200" stroke={FIGMA_BLUE} strokeWidth="2" strokeDasharray="5 5" />
                <circle cx="300" cy="200" r="5" fill={FIGMA_BLUE} />
              </svg>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -4 }}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                className="absolute left-0 top-0 w-40 rounded-2xl border-4 border-blackIM bg-white p-3 shadow-xl"
              >
                <span className="block h-16 rounded-lg bg-gradient-to-br from-orangeIM to-redIM" />
                <span className="mt-2 block h-2 w-3/4 rounded bg-blackIM/70" />
                <span className="mt-1 block h-2 w-1/2 rounded bg-blackIM/20" />
                <span className="mt-3 block h-6 rounded-full bg-blueIM" />
              </motion.div>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 3 }}
                transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
                className="absolute bottom-0 right-0 w-44 rounded-2xl border-4 border-blackIM bg-blackIM p-3 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-full bg-orangeIM" />
                  <span className="h-2 w-16 rounded bg-white/70" />
                </div>
                {[0, 1, 2].map((i) => (
                  <span key={i} className="mt-2 flex items-center gap-2 rounded-lg bg-white/10 p-2">
                    <FiCheck className="h-3 w-3 text-orangeIM" />
                    <span className="h-1.5 flex-1 rounded bg-white/40" />
                  </span>
                ))}
              </motion.div>
              {/* Nota adhesiva */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.6, rotate: 10 }}
                animate={{ opacity: 1, scale: 1, rotate: 5 }}
                transition={{ duration: 0.6, delay: 0.9, type: 'spring', bounce: 0.5 }}
                className="absolute right-6 top-2 w-36 bg-[#FFE36E] p-3 text-sm text-blackIM shadow-lg"
              >
                “¡Este flujo quedó súper claro!” <span className="mt-1 block text-xs font-bold">— Cliente</span>
              </motion.div>
            </div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Wireframe ↔ UI final                                                 */
/* ------------------------------------------------------------------ */
const WireToUi = () => {
  const [hifi, setHifi] = useState(false);
  const t = { duration: 0.6, ease: EASE };
  const gray = '#D9D9D9';

  return (
    <section className="bg-blackIM py-20 text-whiteIM md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-orangeIM">Del boceto al pixel</p>
          <h2 className="font-impact text-4xl leading-tight md:text-6xl">Primero la estructura, después la magia</h2>
          <p className="mt-5 max-w-md font-avenirLight text-lg text-whiteIM/70">
            Validamos la estructura con wireframes antes de diseñar la interfaz final. Así ahorramos tiempo y aseguramos que todo tenga sentido para tus usuarios.
          </p>

          <button
            type="button"
            role="switch"
            aria-checked={hifi}
            onClick={() => setHifi((v) => !v)}
            className="mt-8 flex items-center gap-4 rounded-full bg-white/10 p-2 pr-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orangeIM"
          >
            <span className={`flex h-8 w-14 items-center rounded-full p-1 transition-colors duration-300 ${hifi ? 'bg-orangeIM' : 'bg-white/30'}`}>
              <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={`h-6 w-6 rounded-full bg-white ${hifi ? 'ml-auto' : ''}`} />
            </span>
            <span className="font-impact text-xl tracking-wide">{hifi ? 'UI final' : 'Wireframe'}</span>
          </button>
        </Reveal>

        <Reveal delay={0.15} className="flex justify-center">
          <motion.div
            animate={{ backgroundColor: hifi ? '#F0EDE5' : '#FFFFFF' }}
            transition={t}
            className="w-full max-w-sm overflow-hidden rounded-[36px] border-[6px] border-[#111] p-5 text-blackIM shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <motion.span animate={{ backgroundColor: hifi ? '#222126' : gray }} transition={t} className="flex h-9 w-9 items-center justify-center rounded-full font-impact text-sm text-white">
                {hifi && 'IM'}
              </motion.span>
              <motion.span animate={{ backgroundColor: hifi ? '#E34A21' : gray }} transition={t} className="h-3 w-12 rounded-full" />
            </div>

            <motion.div
              animate={{ backgroundColor: hifi ? '#2D64DA' : gray }}
              transition={t}
              className="relative mt-5 flex h-40 items-end overflow-hidden rounded-2xl p-4"
            >
              {hifi ? (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...t, delay: 0.2 }} className="text-white">
                  <p className="text-xs uppercase tracking-widest text-white/70">Nuevo</p>
                  <p className="font-impact text-2xl">Colección 2026</p>
                </motion.div>
              ) : (
                <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-black/20" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0 0L100 100M100 0L0 100" stroke="currentColor" strokeWidth="0.6" />
                </svg>
              )}
              {hifi && <span aria-hidden="true" className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-orangeIM/80" />}
            </motion.div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[0, 1].map((i) => (
                <motion.div key={i} animate={{ backgroundColor: hifi ? '#FFFFFF' : '#EFEFEF' }} transition={t} className="rounded-xl p-3 shadow-sm">
                  <motion.span animate={{ backgroundColor: hifi ? (i ? '#FDB104' : '#E34A21') : gray }} transition={t} className="block h-14 rounded-lg" />
                  <motion.span animate={{ backgroundColor: hifi ? '#222126' : gray }} transition={t} className="mt-2 block h-2 w-3/4 rounded" />
                  <motion.span animate={{ backgroundColor: hifi ? '#2D64DA' : gray }} transition={t} className="mt-1.5 block h-2 w-1/3 rounded" />
                </motion.div>
              ))}
            </div>

            <motion.div
              animate={{ backgroundColor: hifi ? '#222126' : gray }}
              transition={t}
              className="mt-5 flex h-12 items-center justify-center rounded-full font-impact text-lg text-white"
            >
              {hifi ? 'Comprar ahora' : ''}
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Proceso: tablero de notas adhesivas                                  */
/* ------------------------------------------------------------------ */
const ProcessBoard = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="py-20 md:py-28" style={{ ...dotGrid, backgroundColor: '#F0EDE5' }}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-redIM">Nuestro proceso</p>
          <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">Design thinking en 5 pasos</h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {UxData.process.map((step, index) => {
            const rotate = index % 2 === 0 ? -3 : 2.5;
            return (
              <motion.li
                key={step.title}
                initial={reduceMotion ? false : { opacity: 0, y: -60, scale: 1.25, rotate: rotate * 4 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: 'spring', bounce: 0.35, duration: 0.9, delay: index * 0.12 }}
                whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.05, y: -6 }}
                className="relative min-h-[220px] p-6 pt-8 text-blackIM shadow-[0_12px_24px_rgba(34,33,38,0.15)]"
                style={{ backgroundColor: step.color }}
              >
                <span aria-hidden="true" className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-redIM shadow" />
                <span className="font-impact text-5xl text-blackIM/20">0{index + 1}</span>
                <h3 className="mt-1 font-impact text-2xl">{step.title}</h3>
                <p className="mt-2 font-avenirLight text-sm leading-relaxed text-blackIM/80">{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Mini design system                                                   */
/* ------------------------------------------------------------------ */
const DesignSystem = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-redIM">Design system</p>
          <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">Consistencia que escala</h2>
          <p className="mt-4 font-avenirLight text-lg text-blackIM/70">Colores, tipografías y componentes documentados para que tu marca se vea igual en cada pantalla.</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Colores */}
          <Reveal className="rounded-xl border border-blackIM/10 p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-blackIM/50">Color · clic para copiar</p>
            <div className="grid grid-cols-5 gap-2">
              {UxData.palette.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => copy(c.hex)}
                  title={`${c.name} ${c.hex}`}
                  aria-label={`Copiar color ${c.name} ${c.hex}`}
                  className="group flex flex-col items-center gap-2"
                >
                  <span className="relative block aspect-square w-full rounded-lg border border-blackIM/10 transition-transform duration-200 group-hover:-translate-y-1" style={{ backgroundColor: c.hex }}>
                    {copied === c.hex && (
                      <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40 text-white">
                        <FiCheck />
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] font-semibold text-blackIM/60">{c.hex}</span>
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-3 h-4 text-xs font-semibold text-[#0CCE6B]">{copied ? `¡${copied} copiado!` : ''}</p>
          </Reveal>

          {/* Tipografía */}
          <Reveal delay={0.1} className="rounded-xl border border-blackIM/10 p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-blackIM/50">Tipografía</p>
            <p className="font-impact text-5xl leading-none text-blackIM">Aa Impact</p>
            <p className="mt-1 text-xs text-blackIM/50">Títulos · 64 / 48 / 32</p>
            <p className="mt-5 font-avenirLight text-2xl text-blackIM">Aa Avenir Next</p>
            <p className="mt-1 text-xs text-blackIM/50">Textos · 20 / 16 / 14</p>
          </Reveal>

          {/* Componentes */}
          <Reveal delay={0.2} className="rounded-xl border border-blackIM/10 p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-blackIM/50">Botón · estados</p>
            <div className="grid grid-cols-2 gap-3 text-sm font-semibold">
              <span className="rounded-lg bg-blueIM px-3 py-2 text-center text-white">Default</span>
              <span className="rounded-lg bg-[#2453b8] px-3 py-2 text-center text-white ring-4 ring-blueIM/20">Hover</span>
              <span className="scale-95 rounded-lg bg-[#1c4190] px-3 py-2 text-center text-white">Pressed</span>
              <span className="rounded-lg bg-blackIM/10 px-3 py-2 text-center text-blackIM/40">Disabled</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-orangeIM/20 px-3 py-1 text-xs font-semibold text-[#a77400]">Etiqueta</span>
              <span className="rounded-full bg-redIM/15 px-3 py-1 text-xs font-semibold text-redIM">Alerta</span>
              <span className="rounded-full bg-[#0CCE6B]/15 px-3 py-1 text-xs font-semibold text-[#08914b]">Éxito</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Casos de éxito como frames                                           */
/* ------------------------------------------------------------------ */
const Cases = () => (
  <section className="bg-[#E5E5E5] py-20 md:py-28" style={dotGrid}>
    <div className="mx-auto max-w-7xl px-6">
      <Reveal className="max-w-2xl">
        <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-redIM">Casos de éxito</p>
        <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">Diseños que mueven métricas</h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {UxData.cases.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.12}>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-black/50">
              <FiFrame aria-hidden="true" /> {item.category} — {item.title}
            </p>
            <div className="group relative rounded-sm bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl">
              {/* Maqueta */}
              <div className="rounded-lg p-4" style={{ backgroundColor: item.color }}>
                <span className="block h-3 w-1/3 rounded bg-white/80" />
                <span className="mt-6 block h-6 w-3/4 rounded bg-white" />
                <span className="mt-2 block h-6 w-1/2 rounded bg-white" />
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-12 rounded bg-white/25" />
                  ))}
                </div>
              </div>
              <h3 className="mt-5 font-impact text-2xl text-blackIM">{item.title}</h3>
              <p className="mt-1 font-avenirLight text-blackIM/70">{item.description}</p>
              <p className="mt-4 inline-block rounded-full bg-blackIM px-3 py-1 text-sm font-semibold text-white">{item.metric}</p>

              {/* Comentario */}
              <div className="absolute -right-3 -top-5 flex max-w-[220px] items-start gap-2 rounded-2xl rounded-bl-none bg-white p-3 text-sm text-blackIM shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orangeIM text-xs font-bold">C</span>
                <span className="leading-snug">{item.comment}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
export const UxUiPage = () => (
  <>
    <Hero />
    <Playground />
    <WireToUi />
    <ProcessBoard />
    <DesignSystem />
    <Cases />
    <ServicePlans category="Diseño UX/UI" title={<>Planes de <span className="text-orangeIM">diseño UX/UI</span></>} />
    <ServiceCTA title={<>¿Diseñamos algo <span className="text-orangeIM">increíble</span>?</>} buttonLabel="Diseñemos juntos" />
  </>
);
