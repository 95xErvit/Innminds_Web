'use client'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {animate, motion,useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiActivity, FiDatabase, FiLink, FiSearch, FiZap } from 'react-icons/fi';
import { SiNextdotjs } from 'react-icons/si';
import { WebData } from '../../../lib/ServicePagesData';
import { Reveal } from '../../Reveal';
import { SmoothLink } from '../../SmoothLink';
import { ServicePlans } from '../ServicePlans';
import { ServiceCTA } from '../ServiceCTA';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// useLayoutEffect sin advertencias en el servidor
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const TREND_ICONS: Record<string, React.ElementType> = {
  next: SiNextdotjs,
  speed: FiZap,
  cms: FiDatabase,
  motion: FiActivity,
  seo: FiSearch,
  api: FiLink,
};

/* ------------------------------------------------------------------ */
/* Hero con parallax por capas                                          */
/* ------------------------------------------------------------------ */
const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Cada capa se desplaza a distinta velocidad para crear profundidad.
  const factor = reduceMotion ? 0 : 1;
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 80 * factor]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 160 * factor]);
  const browserY = useTransform(scrollYProgress, [0, 1], [0, -120 * factor]);
  const codeY = useTransform(scrollYProgress, [0, 1], [0, -260 * factor]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -380 * factor]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduceMotion ? 1 : 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-blackIM text-whiteIM">
      {/* Capa 1: cuadrícula */}
      <motion.div
        aria-hidden="true"
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)',
        }}
        className="absolute inset-[-10%]"
      />
      {/* Brillo de marca */}
      <div aria-hidden="true" className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-blueIM/30 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        {/* Capa 2: texto */}
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="font-impact text-5xl leading-[1.05] md:text-7xl xl:text-8xl"
          >
            Webs que <span className="text-blueIM">cargan rápido</span> y <span className="text-orangeIM">venden más</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
            className="mt-6 max-w-xl font-avenirLight text-lg text-whiteIM/75 md:text-xl"
          >
            Diseñamos y desarrollamos sitios, tiendas y plataformas a la medida con las tecnologías y tendencias más actuales: rendimiento, animaciones y SEO desde el primer día.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <SmoothLink href="/#form" className="rounded bg-blueIM px-6 py-3 font-impact text-xl tracking-wider text-white transition-colors duration-300 hover:bg-white hover:text-blueIM">
              Cotizar mi web
            </SmoothLink>

            <SmoothLink href="#casos" className="rounded border border-white/30 px-6 py-3 font-impact text-xl tracking-wider text-white transition-colors duration-300 hover:border-orangeIM hover:text-orangeIM">
              Ver casos de éxito
            </SmoothLink>
          </motion.div>
        </motion.div>

        {/* Capas 3-5: maquetas flotantes */}
        <div className="relative h-[380px] md:h-[460px]">
          {/* Navegador */}
          <motion.div
            style={{ y: browserY }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="absolute left-0 top-6 w-[88%] overflow-hidden rounded-lg border border-white/10 bg-[#1b1a1f] shadow-2xl"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-redIM" />
              <span className="h-2.5 w-2.5 rounded-full bg-orangeIM" />
              <span className="h-2.5 w-2.5 rounded-full bg-blueIM" />
              <span className="ml-3 h-4 flex-1 rounded bg-white/5 px-2 text-[10px] leading-4 text-white/40">innminds.co</span>
            </div>

            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="h-3 w-16 rounded bg-white/30" />
                <span className="flex gap-2">
                  <span className="h-2 w-8 rounded bg-white/15" />
                  <span className="h-2 w-8 rounded bg-white/15" />
                  <span className="h-2 w-8 rounded bg-white/15" />
                </span>
              </div>

              <div className="grid grid-cols-5 gap-3 pt-2">
                <div className="col-span-3 space-y-2 pt-3">
                  <span className="block h-5 w-full rounded bg-white/80" />
                  <span className="block h-5 w-3/4 rounded bg-white/80" />
                  <span className="block h-2 w-full rounded bg-white/20" />
                  <span className="block h-2 w-5/6 rounded bg-white/20" />
                  <span className="mt-3 block h-6 w-24 rounded bg-blueIM" />
                </div>

                <div className="col-span-2 h-28 rounded bg-gradient-to-br from-orangeIM via-redIM to-blueIM" />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-14 rounded bg-white/[0.07]" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Código */}
          <motion.div
            style={{ y: codeY }}
            initial={reduceMotion ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: EASE }}
            className="absolute bottom-0 right-0 w-[70%] rounded-lg border border-white/10 bg-[#121116]/95 p-4 font-mono text-[11px] leading-relaxed shadow-2xl backdrop-blur md:text-xs"
          >
            <p><span className="text-[#C792EA]">export default</span> <span className="text-[#82AAFF]">function</span> <span className="text-orangeIM">Home</span>() {'{'}</p>
            <p className="pl-4"><span className="text-[#C792EA]">return</span> (</p>
            <p className="pl-8 text-white/70">&lt;<span className="text-redIM">Hero</span> <span className="text-[#C3E88D]">parallax</span> /&gt;</p>
            <p className="pl-8 text-white/70">&lt;<span className="text-redIM">Services</span> <span className="text-[#C3E88D]">animated</span> /&gt;</p>
            <p className="pl-8 text-white/70">&lt;<span className="text-redIM">Checkout</span> <span className="text-[#C3E88D]">secure</span> /&gt;</p>
            <p className="pl-4">);</p>
            <p>{'}'}</p>
          </motion.div>

          {/* Métricas */}
          <motion.div
            style={{ y: badgeY }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="absolute -left-2 bottom-16 flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-blackIM shadow-xl md:-left-6"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#0CCE6B] font-impact text-lg text-[#0CCE6B]">98</span>
            
            <span className="text-xs font-bold uppercase leading-tight tracking-wider">Lighthouse<br /><span className="font-avenirLight normal-case text-blackIM/60">Rendimiento</span></span>
          </motion.div>
          <motion.div
            style={{ y: badgeY }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="absolute right-4 top-0 rounded-lg bg-orange-200 px-4 py-2 font-impact text-blackIM shadow-xl"
          >
            LCP 1.2s ⚡
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Contadores animados                                                  */
/* ------------------------------------------------------------------ */
const Counter = ({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;

    const node = ref.current;

    if (reduceMotion) {
      node.textContent = value.toFixed(decimals) + suffix;
      return;
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => (node.textContent = v.toFixed(decimals) + suffix),
    });

    return () => controls.stop();
  }, [inView, value, suffix, decimals, reduceMotion]);

  return <span ref={ref}>{(0).toFixed(decimals) + suffix}</span>;
};

const Stats = () => (
  <section className="border-b border-blackIM/10 bg-whiteIM">
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 lg:grid-cols-4">
      {WebData.stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.1} className="text-center lg:text-left">
          <p className="font-impact text-5xl text-blackIM md:text-6xl">
            <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
          </p>

          <p className="mt-2 font-avenirLight text-sm uppercase tracking-widest text-blackIM/60">{stat.label}</p>
        </Reveal>
      ))}
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Proceso con título sticky y línea de progreso                        */
/* ------------------------------------------------------------------ */
const Process = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section className="bg-whiteIM py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">
                De la idea al lanzamiento, <span className="text-blueIM">sin sorpresas</span>
              </h2>
              
              <p className="mt-5 max-w-md font-avenirLight text-lg text-blackIM/70">
                Un proceso claro en 4 etapas, con entregas visibles en cada una para que siempre sepas en qué va tu proyecto.
              </p>
            </Reveal>
          </div>
        </div>

        <div ref={ref} className="relative lg:col-span-7">
          {/* Línea de progreso */}
          <div aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-blackIM/10" />
          
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-blueIM"
          />

          <ol className="space-y-10">
            {WebData.process.map((step, index) => (
              <li key={step.title} className="relative pl-16">
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-blackIM font-impact text-lg text-whiteIM">
                  {index + 1}
                </span>

                <Reveal direction="left" distance={30}>
                  <div className="rounded-[4px] bg-white p-6 shadow-[0_10px_40px_rgba(34,33,38,0.06)] md:p-8">
                    <h3 className="font-impact text-3xl text-blackIM">{step.title}</h3>
                    
                    <p className="mt-3 font-avenirLight text-base leading-relaxed text-blackIM/70 md:text-lg">{step.description}</p>
                    
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {step.deliverables.map((d) => (
                        <li key={d} className="rounded-full border border-blackIM/15 px-3 py-1 text-xs font-semibold text-blackIM/70">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Tendencias                                                           */
/* ------------------------------------------------------------------ */
const Trends = () => (
  <section className="bg-blackIM py-20 text-whiteIM md:py-28">
    <div className="mx-auto max-w-7xl px-6">
      <Reveal className="max-w-2xl">
        <h2 className="font-impact text-4xl leading-tight md:text-6xl">Tecnología actual, resultados medibles</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-white/10 md:grid-cols-2 lg:grid-cols-3">
        {WebData.trends.map((trend, index) => {
          const Icon = TREND_ICONS[trend.icon];
          return (
            <Reveal key={trend.title} delay={(index % 3) * 0.1} className="h-full">
              <div className="group h-full bg-blackIM p-8 transition-colors duration-300 hover:bg-[#2a2930]">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-orangeIM transition-colors duration-300 group-hover:bg-blueIM group-hover:text-white">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>

                <h3 className="mt-6 font-impact text-2xl">{trend.title}</h3>

                <p className="mt-2 font-avenirLight text-whiteIM/65">{trend.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Casos de éxito con scroll horizontal                                 */
/* ------------------------------------------------------------------ */
type WebCase = (typeof WebData.cases)[number];

const DashboardMock = () => (
  <div className="flex h-full w-full gap-3 bg-[#14131a] p-4">
    <div className="w-1/5 space-y-2 rounded bg-white/5 p-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`block h-2 rounded ${i === 1 ? 'bg-blueIM' : 'bg-white/15'}`} />
      ))}
    </div>

    <div className="flex flex-1 flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        {['bg-blueIM', 'bg-orangeIM', 'bg-redIM'].map((c) => (
          <div key={c} className="rounded bg-white/5 p-2">
            <span className={`block h-1.5 w-8 rounded ${c}`} />

            <span className="mt-2 block h-3 w-12 rounded bg-white/40" />
          </div>
        ))}
      </div>

      <div className="flex flex-1 items-end gap-2 rounded bg-white/5 p-3">
        {[40, 65, 50, 80, 60, 90, 75, 95].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-blueIM to-[#6f97ee]" />
        ))}
      </div>
    </div>
  </div>
);

const CaseCard = ({ item, index }: { item: WebCase; index: number }) => {
  const content = (
    <article className="group flex h-full flex-col overflow-hidden rounded-[4px] bg-blackIM text-whiteIM">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width: 1024px) 500px, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <DashboardMock />
        )}
        <span className="absolute left-4 top-4 font-impact text-6xl text-white/90 drop-shadow-lg">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <span className="w-fit border border-orangeIM/50 px-2.5 py-1 text-xs uppercase tracking-widest text-orangeIM">{item.category}</span>
        
        <h3 className="mt-3 font-impact text-3xl md:text-4xl">{item.title}</h3>
        
        <p className="mt-3 font-avenirLight text-whiteIM/70">{item.description}</p>
        
        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
          {item.metrics.map((m) => (
            <li key={m} className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">{m}</li>
          ))}
        </ul>
      </div>
    </article>
  );

  return item.href ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className="block h-full">
      {content}
    </a>
  ) : (
    content
  );
};

const Cases = () => {
  // Zona de scroll que controla el desplazamiento horizontal (sin el padding de la sección)
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scrollAreaRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  // Distancia horizontal a recorrer = ancho del carril - ancho visible.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;

      if (!track) return;

      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    
    window.addEventListener('resize', measure);

    return () => window.removeEventListener('resize', measure);
  }, []);

  const header = (
    <Reveal className="max-w-2xl">
      <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">Proyectos que ya están funcionando</h2>
    </Reveal>
  );

  return (
    <section id="casos" className="relative bg-whiteIM lg:py-24">
      {/* Escritorio: scroll horizontal fijado */}
      <div ref={scrollAreaRef} className={`hidden lg:block ${reduceMotion ? '' : 'lg:h-[200vh]'}`}>
      <div className={`overflow-hidden lg:flex ${reduceMotion ? 'lg:flex-col' : 'lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:justify-center lg:pt-16'}`}>
        <div className="mx-auto mb-10 w-full max-w-7xl px-6">{header}</div>
        
        <motion.div ref={trackRef} style={{ x: reduceMotion ? 0 : x }} className="flex w-max gap-8 pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pr-24">
          {WebData.cases.map((item, index) => (
            <div key={item.title} className="w-[480px] shrink-0 xl:w-[500px]">
              <CaseCard item={item} index={index} />
            </div>
          ))}
        </motion.div>
      </div>
      </div>

      {/* Móvil y tablet: lista apilada */}
      <div className="px-6 py-20 lg:hidden">
        {header}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {WebData.cases.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 0.1} className="h-full">
              <CaseCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
export const WebDevPage = () => (
  <>
    <Hero />
    <Stats />
    <Process />
    <Trends />
    <Cases />
    <ServicePlans
      category="Desarrollo Web"
      title={<>Planes de <span className="text-orangeIM">desarrollo web</span></>}
    />
    <ServiceCTA />
  </>
);
