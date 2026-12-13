'use client'
import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiBookOpen, FiHome, FiMap, FiShoppingBag, FiTool, FiTrendingUp } from 'react-icons/fi';
import { XrData } from '../../../lib/ServicePagesData';
import { Reveal } from '../../Reveal';
import { SmoothLink } from '../../SmoothLink';
import { ServicePlans } from '../ServicePlans';
import { ServiceCTA } from '../ServiceCTA';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HOLO = 'linear-gradient(135deg, #2D64DA 0%, #8B5CF6 40%, #E34A21 75%, #FDB104 100%)';

const USE_CASE_ICONS: Record<string, React.ElementType> = {
  retail: FiShoppingBag,
  home: FiHome,
  edu: FiBookOpen,
  industry: FiTool,
  marketing: FiTrendingUp,
  travel: FiMap,
};

/** Inclinación 3D que sigue al puntero. */
const useTilt = (max = 12) => {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]), { stiffness: 150, damping: 18 });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };
  return { style: { rotateX, rotateY }, onPointerMove, onPointerLeave };
};

/* ------------------------------------------------------------------ */
/* Hero inmersivo                                                       */
/* ------------------------------------------------------------------ */
const Cube = () => {
  const size = 150;
  const faces = [
    `rotateY(0deg) translateZ(${size / 2}px)`,
    `rotateY(90deg) translateZ(${size / 2}px)`,
    `rotateY(180deg) translateZ(${size / 2}px)`,
    `rotateY(-90deg) translateZ(${size / 2}px)`,
    `rotateX(90deg) translateZ(${size / 2}px)`,
    `rotateX(-90deg) translateZ(${size / 2}px)`,
  ];
  return (
    <div className="animate-spin-3d relative" style={{ width: size, height: size, transformStyle: 'preserve-3d' }}>
      {faces.map((transform, i) => (
        <span
          key={i}
          className="absolute inset-0 border border-white/40"
          style={{
            transform,
            background: 'linear-gradient(135deg, rgba(45,100,218,0.35), rgba(227,74,33,0.25))',
            boxShadow: 'inset 0 0 30px rgba(255,255,255,0.15)',
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const tilt = useTilt(14);

  const tags = [
    { label: '📍 Sala · 24 m²', className: 'left-[2%] top-[18%]', delay: 0.6 },
    { label: '🛋 Sofá 3D · $2.4M', className: 'right-[0%] top-[8%]', delay: 0.8 },
    { label: '✋ Toca para rotar', className: 'right-[6%] bottom-[22%]', delay: 1 },
  ];

  return (
    <section
      className="relative overflow-hidden bg-[#07060c] text-white"
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
    >
      {/* Auras holográficas */}
      <div aria-hidden="true" className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blueIM/30 blur-[140px]" />
      <div aria-hidden="true" className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/25 blur-[140px]" />

      {/* Suelo virtual en perspectiva */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2" style={{ perspective: '600px' }}>
        <div
          className="animate-grid-floor absolute inset-x-[-50%] bottom-[-20%] h-[160%]"
          style={{
            transform: 'rotateX(70deg)',
            transformOrigin: 'center bottom',
            backgroundImage:
              'linear-gradient(rgba(45,100,218,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(45,100,218,0.55) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'linear-gradient(to top, black 10%, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent 85%)',
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="font-impact text-5xl leading-[1.05] md:text-7xl xl:text-8xl"
          >
            Donde lo físico y lo digital{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: HOLO }}>
              se encuentran
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl font-avenirLight text-lg text-white/75 md:text-xl"
          >
            Creamos experiencias de realidad aumentada, mixta y virtual que venden, enseñan y sorprenden: desde un filtro en el celular hasta simuladores completos en visores.
          </motion.p>
          
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <SmoothLink href="/#form" className="rounded px-6 py-3 font-impact text-xl tracking-wider text-white transition-opacity duration-300 hover:opacity-90" style={{ backgroundImage: HOLO }}>
              Crear mi experiencia
            </SmoothLink>
            <SmoothLink href="#espectro" className="rounded border border-white/30 px-6 py-3 font-impact text-xl tracking-wider text-white transition-colors duration-300 hover:border-[#8FD3FE] hover:text-[#8FD3FE]">
              Explorar el espectro
            </SmoothLink>
          </motion.div>
        </div>

        {/* Escena 3D con inclinación */}
        <div className="relative h-[380px] md:h-[460px]" style={{ perspective: '1000px' }}>
          <motion.div style={{ ...tilt.style, transformStyle: 'preserve-3d' }} className="absolute inset-0 flex items-center justify-center">
            {/* Portal */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: EASE }}
              className="absolute h-80 w-80 rounded-full p-[3px] md:h-96 md:w-96"
              // Detrás de todo el volumen del cubo (incluidas sus esquinas al girar).
              // Se usa `z` de Framer: un `transform` manual lo pisa la animación de escala.
              style={{ backgroundImage: HOLO, z: -160 }}
            >
              <div className="h-full w-full rounded-full bg-[#07060c]/90 shadow-[inset_0_0_60px_rgba(139,92,246,0.5)]" />
            </motion.div>
            <div style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }}>
              <Cube />
            </div>
            {/* Etiquetas AR flotantes */}
            {tags.map((tag) => (
              <motion.span
                key={tag.label}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: tag.delay, duration: 0.6 },
                  y: { delay: tag.delay, duration: 4, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={{ z: 90 }}
                className={`absolute ${tag.className} rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md`}
              >
                {tag.label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Slider del espectro Real → AR → MR → VR                              */
/* ------------------------------------------------------------------ */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const Spectrum = () => {
  const [value, setValue] = useState(0);
  const stage = Math.min(3, Math.round(value / (100 / 3)));
  const current = XrData.spectrum[stage];

  // Opacidad de cada capa según la posición del slider.
  const ar = clamp01((value - 15) / 20);
  const mr = clamp01((value - 45) / 20);
  const vr = clamp01((value - 75) / 20);

  return (
    <section id="espectro" className="bg-whiteIM px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className='max-w-2xl'>
          <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">El espectro de la realidad</h2>
          <p className="mt-4 font-avenirLight text-lg text-blackIM/70">Del mundo físico a uno 100% virtual: así se conectan las realidades que creamos.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-5">
          {/* Escena */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#d9d2c3] shadow-xl lg:col-span-3" aria-hidden="true">
            {/* Mundo real: una sala sencilla */}
            <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[#b89d7a]" />
            <div className="absolute left-[12%] top-[14%] h-[34%] w-[26%] border-8 border-white bg-[#a8d4f0]" />
            <div className="absolute bottom-[30%] left-[48%] h-[22%] w-[34%] rounded-t-2xl bg-[#6b5b4b]" />
            <div className="absolute bottom-[24%] left-[46%] h-[10%] w-[38%] rounded-lg bg-[#5a4b3d]" />
            <div className="absolute bottom-[30%] left-[18%] text-5xl">🪴</div>

            {/* AR: etiquetas y objetos superpuestos */}
            <div className="absolute inset-0" style={{ opacity: ar }}>
              <span className="absolute left-[50%] top-[22%] rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blackIM shadow">🛋 Sofá · 2,1 m</span>
              <span className="absolute left-[12%] top-[6%] rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blackIM shadow">☀ 24°C</span>
              <div className="absolute bottom-[26%] left-[46%] h-[34%] w-[38%] rounded-lg border-2 border-dashed border-blueIM" />
            </div>

            {/* MR: objeto digital que interactúa con el espacio */}
            <div className="absolute inset-0" style={{ opacity: mr }}>
              <div className="absolute right-[6%] top-[10%] h-[30%] w-[30%] rounded-lg border border-white/60 p-2 text-[10px] text-white shadow-[0_0_30px_rgba(139,92,246,0.6)]" style={{ backgroundImage: HOLO }}>
                <p className="font-semibold">Panel holográfico</p>
                <span className="mt-2 block h-1.5 w-3/4 rounded bg-white/70" />
                <span className="mt-1 block h-1.5 w-1/2 rounded bg-white/50" />
              </div>
              <div className="absolute bottom-[42%] left-[56%] h-12 w-12 rotate-12 rounded-md border border-white/70 bg-blueIM/70 shadow-[0_0_20px_#2D64DA]" />
            </div>

            {/* VR: mundo completamente virtual */}
            <div className="absolute inset-0 bg-[#07060c]" style={{ opacity: vr }}>
              <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 30%, rgba(139,92,246,0.45), transparent 60%)' }} />
              <div
                className="absolute inset-x-[-30%] bottom-[-10%] h-[70%]"
                style={{
                  transform: 'perspective(400px) rotateX(65deg)',
                  backgroundImage:
                    'linear-gradient(rgba(45,100,218,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(45,100,218,0.7) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              <div className="absolute left-1/2 top-[22%] h-24 w-24 -translate-x-1/2 rounded-full" style={{ backgroundImage: HOLO, boxShadow: '0 0 60px rgba(227,74,33,0.6)' }} />
            </div>
          </div>

          {/* Controles */}
          <div className="lg:col-span-2">
            {/* Guía de uso del slider */}
            <label htmlFor="xr-slider" className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-redIM">
              <span aria-hidden="true">↔</span> Desliza y descubre cada realidad
            </label>
            <input
              id="xr-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              aria-valuetext={current.title}
              className="h-2 w-full cursor-pointer appearance-none rounded-full accent-blueIM"
              style={{ backgroundImage: HOLO }}
            />
            <div className="mt-3 flex justify-between">
              {XrData.spectrum.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setValue(Math.round(i * (100 / 3)))}
                  className={`text-xs font-bold uppercase tracking-wider transition-colors ${stage === i ? 'text-blueIM' : 'text-blackIM/40 hover:text-blackIM'}`}
                >
                  {s.key === 'real' ? 'Real' : s.key.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="mt-8 min-h-[150px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <h3 className="font-impact text-3xl text-blackIM md:text-4xl">{current.title}</h3>
                  <p className="mt-3 font-avenirLight text-lg text-blackIM/70">{current.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Casos de uso con efecto tilt                                         */
/* ------------------------------------------------------------------ */
const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const tilt = useTilt(10);
  return (
    <div style={{ perspective: '800px' }} className="h-full">
      <motion.div
        style={tilt.style}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

const UseCases = () => (
  <section className="bg-[#07060c] px-6 py-20 text-white md:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className='max-w-2xl'>
        <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-orangeIM">Casos de uso</p>
        <h2 className="font-impact text-4xl leading-tight md:text-6xl">Una realidad para cada industria</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {XrData.useCases.map((useCase, index) => {
          const Icon = USE_CASE_ICONS[useCase.icon];
          return (
            <Reveal key={useCase.title} delay={(index % 3) * 0.1} className="h-full">
              <TiltCard>
                <div className="group h-full rounded-xl p-[1px] transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.35)]" style={{ backgroundImage: HOLO }}>
                  <div className="h-full rounded-xl bg-[#0f0d18] p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-[#8FD3FE]">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-impact text-2xl">{useCase.title}</h3>
                    <p className="mt-2 font-avenirLight text-white/65">{useCase.description}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Proceso                                                               */
/* ------------------------------------------------------------------ */
const Process = () => (
  <section className="bg-whiteIM px-6 py-20 md:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className='max-w-2xl'>
        <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-redIM">Proceso</p>
        <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">De la idea a la inmersión</h2>
      </Reveal>
      
      <ol className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-[2px] md:block" style={{ backgroundImage: HOLO }} />
        {XrData.process.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 0.12} className="relative">
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-blackIM font-impact text-xl text-white ring-4 ring-whiteIM">
              {index + 1}
            </span>
            <h3 className="mt-5 font-impact text-2xl text-blackIM">{step.title}</h3>
            <p className="mt-2 font-avenirLight text-blackIM/70">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Casos de éxito                                                       */
/* ------------------------------------------------------------------ */
const Cases = () => (
  <section className="bg-[#0f0d18] px-6 py-20 text-white md:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className='max-w-2xl'>
        <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-orangeIM">Casos de éxito</p>
        <h2 className="font-impact text-4xl leading-tight md:text-6xl">Experiencias que generan resultados</h2>
      </Reveal>
      
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {XrData.cases.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.12} className="h-full">
            <TiltCard>
              <article className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
                <span aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl" style={{ backgroundImage: HOLO }} />
                <span className="font-impact text-6xl text-white/10">0{index + 1}</span>
                <h3 className="mt-2 font-impact text-2xl">{item.title}</h3>
                <p className="mt-2 font-avenirLight text-white/65">{item.description}</p>
                <p className="mt-6 bg-clip-text font-impact text-2xl text-transparent" style={{ backgroundImage: HOLO }}>{item.metric}</p>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
export const XrPage = () => (
  <>
    <Hero />
    <Spectrum />
    <UseCases />
    <Process />
    <Cases />
    <ServicePlans category="Realidades Mixtas" title={<>Planes de <span className="text-orangeIM">realidades mixtas</span></>} />
    <ServiceCTA
      title={<>¿Listo para cambiar de <span className="text-orangeIM">realidad</span>?</>}
      buttonLabel="Crear mi experiencia"
    />
  </>
);
