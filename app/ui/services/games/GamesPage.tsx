'use client'
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Press_Start_2P } from 'next/font/google';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { SiAppstore, SiBlender, SiFirebase, SiGoogleplay, SiUnity } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { GameData } from '../../../lib/ServicePagesData';
import { Reveal } from '../../Reveal';
import { SmoothLink } from '../../SmoothLink';
import { ServicePlans } from '../ServicePlans';

// Fuente pixel solo para esta página (HUD, títulos de nivel, detalles).
const pixel = Press_Start_2P({ weight: '400', subsets: ['latin'], display: 'swap' });

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TOTAL_LEVELS = GameData.levels.length + 1; // + jefe final

const INVENTORY_ICONS: Record<string, React.ElementType> = {
  Unity: SiUnity,
  'C#': TbBrandCSharp,
  Blender: SiBlender,
  Firebase: SiFirebase,
  'Play Console': SiGoogleplay,
  'App Store': SiAppstore,
};

const RARITY_COLORS: Record<string, string> = {
  Legendario: '#FDB104',
  Épico: '#B57BFF',
  Raro: '#2D64DA',
};

// Estrellas con posiciones deterministas (evita diferencias servidor/cliente).
const STARS = Array.from({ length: 60 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: (i % 3) + 1,
  layer: i % 3,
}));

/* ------------------------------------------------------------------ */
/* Pantalla de título                                                   */
/* ------------------------------------------------------------------ */
const TitleScreen = () => {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const f = reduceMotion ? 0 : 1;
  const layers = [
    useTransform(scrollYProgress, [0, 1], [0, 60 * f]),
    useTransform(scrollYProgress, [0, 1], [0, 160 * f]),
    useTransform(scrollYProgress, [0, 1], [0, 280 * f]),
  ];
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.85]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0d0c12] text-white">
      {[0, 1, 2].map((layer) => (
        <motion.div key={layer} aria-hidden="true" style={{ y: layers[layer] }} className="absolute inset-0">
          {STARS.filter((s) => s.layer === layer).map((s, i) => (
            <span
              key={i}
              className="absolute bg-white"
              style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size * 2, height: s.size * 2, opacity: 0.3 + layer * 0.3 }}
            />
          ))}
        </motion.div>
      ))}
      {/* Planeta */}
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 h-80 w-[140%] -translate-x-1/2 rounded-[50%] bg-gradient-to-t from-blueIM/40 to-transparent" />

      <motion.div
        style={{ scale: titleScale }}
        className="relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-5xl flex-col items-center justify-center px-6 py-20 text-center"
      >
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className={`${pixel.className} mb-6 text-[10px] text-orangeIM md:text-xs`}
        >
          INNMINDS GAMES PRESENTA
        </motion.p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, type: 'spring', bounce: 0.4 }}
          className="font-impact text-5xl leading-[1.05] md:text-8xl"
        >
          Convertimos tu idea en un <span className="text-orangeIM">juego móvil</span>
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-6 max-w-2xl font-avenirLight text-lg text-white/75 md:text-xl"
        >
          Te acompañamos en toda la aventura: desde analizar el requerimiento hasta publicar en Google Play y App Store. Cada etapa es un nivel… y lo superamos juntos.
        </motion.p>

        <SmoothLink
          href="#nivel-1"
          className={`${pixel.className} group mt-12 inline-flex items-center gap-3 border-4 border-white bg-redIM px-6 py-4 text-xs text-white shadow-[6px_6px_0_#FDB104] transition-transform duration-150 hover:-translate-y-1 active:translate-x-1 active:translate-y-1 active:shadow-none md:text-sm`}
        >
          ▶ START
        </SmoothLink>
        <p className={`${pixel.className} mt-8 text-[10px] text-white/80 motion-safe:animate-[blink_1.1s_steps(2,start)_infinite] md:text-xs`}>
          PRESIONA START PARA COMENZAR
        </p>
      </motion.div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* HUD (barra superior fija durante el recorrido)                       */
/* ------------------------------------------------------------------ */
const Hud = ({ progress }: { progress: ReturnType<typeof useSpring> }) => {
  const [level, setLevel] = useState(1);
  const [coins, setCoins] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    setLevel(Math.min(TOTAL_LEVELS, Math.max(1, Math.ceil(v * TOTAL_LEVELS))));
    setCoins(Math.round(v * 9999));
  });

  return (
    <div className={`${pixel.className} sticky top-20 z-30 border-b-4 border-black bg-[#1a1824] px-4 py-3 text-[9px] text-white md:text-[11px]`}>
      <div className="mx-auto flex max-w-7xl items-center gap-4 md:gap-8">
        <span className="shrink-0 text-orangeIM">NIVEL {level}/{TOTAL_LEVELS}</span>
        <div className="flex flex-1 items-center gap-2">
          <span className="shrink-0">XP</span>
          <div className="h-3 flex-1 border-2 border-white bg-black p-[1px]">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-gradient-to-r from-[#0CCE6B] to-orangeIM" />
          </div>
        </div>
        <span aria-hidden="true" className="hidden shrink-0 text-redIM sm:inline">♥ ♥ ♥</span>
        <span className="shrink-0 text-orangeIM">● {coins.toString().padStart(4, '0')}</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Mapa de niveles                                                      */
/* ------------------------------------------------------------------ */
const LevelCard = ({ level, index }: { level: (typeof GameData.levels)[number]; index: number }) => {
  const isLeft = index % 2 === 0;
  const reduceMotion = useReducedMotion();

  return (
    <li id={`nivel-${level.level}`} className="relative grid scroll-mt-40 grid-cols-1 lg:grid-cols-2 lg:gap-24">
      {/* Nodo del camino */}
      <span
        aria-hidden="true"
        className={`${pixel.className} absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center border-4 border-black bg-orangeIM text-xs text-black lg:left-1/2`}
      >
        {level.level}
      </span>

      <Reveal
        direction={isLeft ? 'right' : 'left'}
        distance={50}
        className={`ml-12 lg:ml-0 ${isLeft ? 'lg:col-start-1' : 'lg:col-start-2'}`}
      >
        <article className="border-4 border-black bg-[#24212f] p-6 text-white shadow-[8px_8px_0_#000] md:p-8">
          <p className={`${pixel.className} text-[10px] text-orangeIM`}>NIVEL {level.level}</p>
          <h3 className="mt-3 font-impact text-3xl md:text-4xl">{level.title}</h3>
          <p className="mt-3 font-avenirLight text-white/75">{level.description}</p>

          <p className={`${pixel.className} mt-6 text-[9px] text-white/50`}>OBJETIVOS</p>
          <ul className="mt-3 space-y-2">
            {level.objectives.map((objective, i) => (
              <li key={objective} className="flex items-center gap-3 font-avenirLight">
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { backgroundColor: 'rgba(0,0,0,0)', scale: 0.6 }}
                  whileInView={{ backgroundColor: '#0CCE6B', scale: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ delay: 0.4 + i * 0.25, type: 'spring', bounce: 0.6 }}
                  className="flex h-5 w-5 shrink-0 items-center justify-center border-2 border-white text-[10px] font-bold text-black"
                >
                  ✓
                </motion.span>
                {objective}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-white/15 pt-4">
            <span aria-hidden="true" className="text-2xl">🎁</span>
            <p className="text-sm">
              <span className={`${pixel.className} text-[9px] text-orangeIM`}>BOTÍN </span>
              <span className="font-avenirLight">{level.loot}</span>
            </p>
          </div>
        </article>
      </Reveal>
    </li>
  );
};

const Boss = () => {
  const reduceMotion = useReducedMotion();
  return (
    <div id={`nivel-${TOTAL_LEVELS}`} className="relative mt-24 scroll-mt-40">
      <Reveal>
        <article className="relative mx-auto max-w-3xl border-4 border-black bg-redIM p-6 text-white shadow-[10px_10px_0_#000] md:p-10">
          <p className={`${pixel.className} text-center text-[10px] text-orangeIM md:text-xs`}>⚠ JEFE FINAL ⚠</p>
          <h3 className="mt-4 text-center font-impact text-4xl md:text-6xl">{GameData.boss.title}</h3>

          <div className="mx-auto mt-6 max-w-md">
            <p className={`${pixel.className} mb-2 text-[9px]`}>VIDA DEL JEFE</p>
            <div className="h-5 border-4 border-black bg-black">
              <motion.div
                initial={reduceMotion ? false : { scaleX: 1 }}
                whileInView={{ scaleX: 0.04 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 2.2, delay: 0.3, ease: 'easeInOut' }}
                className="h-full origin-left bg-gradient-to-r from-[#0CCE6B] to-orangeIM"
              />
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center font-avenirLight text-lg text-white/90">{GameData.boss.description}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {GameData.boss.objectives.map((o) => (
              <li key={o} className="border-2 border-black bg-white px-3 py-1.5 text-sm font-semibold text-blackIM">{o}</li>
            ))}
          </ul>
        </article>
      </Reveal>
    </div>
  );
};

const Journey = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 70%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="bg-[#14121c]">
      <Hud progress={progress} />
      <section className="relative px-6 py-20 md:py-28">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center text-white">
          <p className={`${pixel.className} text-[10px] text-orangeIM`}>MODO HISTORIA</p>
          <h2 className="mt-4 font-impact text-4xl md:text-6xl">Así conquistamos tu proyecto</h2>
          <p className="mt-4 font-avenirLight text-lg text-white/70">Cada etapa tiene objetivos claros y un botín que te entregamos al superarla.</p>
        </Reveal>

        <div ref={ref} className="relative mx-auto max-w-6xl">
          {/* Camino: base punteada + progreso */}
          <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-1 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.2)_0_10px,transparent_10px_20px)] lg:left-1/2" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-5 top-0 w-1 origin-top -translate-x-1/2 bg-orangeIM shadow-[0_0_12px_#FDB104] lg:left-1/2"
          />

          <ol className="space-y-12 lg:space-y-4">
            {GameData.levels.map((level, index) => (
              <LevelCard key={level.level} level={level} index={index} />
            ))}
          </ol>
          <Boss />
        </div>
      </section>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Inventario                                                           */
/* ------------------------------------------------------------------ */
const Inventory = () => (
  <section className="bg-[#0d0c12] px-6 py-20 text-white md:py-28">
    <div className="mx-auto max-w-5xl">
      <Reveal className="text-center">
        <p className={`${pixel.className} text-[10px] text-orangeIM`}>INVENTARIO</p>
        <h2 className="mt-4 font-impact text-4xl md:text-6xl">Nuestro equipo de aventura</h2>
      </Reveal>
      <ul className="mt-12 grid grid-cols-3 gap-4 md:grid-cols-6">
        {GameData.inventory.map((item, index) => {
          const Icon = INVENTORY_ICONS[item.name];
          return (
            <Reveal as="li" key={item.name} delay={index * 0.08}>
              <div
                tabIndex={0}
                className="group relative flex aspect-square items-center justify-center border-4 border-[#3a3650] bg-[#1d1a28] outline-none transition-colors duration-200 hover:border-orangeIM focus-visible:border-orangeIM"
              >
                {Icon && <Icon aria-hidden="true" className="h-10 w-10 text-white transition-transform duration-200 group-hover:scale-110" />}
                <span className="sr-only">{item.name}: {item.description}</span>
                <span
                  aria-hidden="true"
                  className={`${pixel.className} pointer-events-none absolute -top-2 left-1/2 z-10 w-40 -translate-x-1/2 -translate-y-full border-2 border-white bg-black p-2 text-center text-[8px] leading-relaxed opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100`}
                >
                  {item.name.toUpperCase()}
                  <span className="mt-1 block font-avenirLight text-[11px] normal-case text-white/70">{item.description}</span>
                </span>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Logros desbloqueados (casos de éxito)                                */
/* ------------------------------------------------------------------ */
const Achievements = () => (
  <section className="bg-[#14121c] px-6 py-20 text-white md:py-28">
    <div className="mx-auto max-w-6xl">
      <Reveal className="text-center">
        <p className={`${pixel.className} text-[10px] text-orangeIM`}>CASOS DE ÉXITO</p>
        <h2 className="mt-4 font-impact text-4xl md:text-6xl">Logros desbloqueados</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {GameData.achievements.map((a, index) => {
          const color = RARITY_COLORS[a.rarity] ?? '#FFFFFF';
          const card = (
            <article className="group h-full border-4 bg-[#1d1a28] shadow-[6px_6px_0_#000] transition-transform duration-200 hover:-translate-y-1" style={{ borderColor: color }}>
              <div className="relative aspect-video overflow-hidden bg-[#0d0c12]">
                {a.image ? (
                  <Image src={a.image} alt={a.title} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex h-full items-center justify-center text-6xl" aria-hidden="true">🏆</div>
                )}
                <span className={`${pixel.className} absolute left-3 top-3 px-2 py-1 text-[8px] text-black`} style={{ backgroundColor: color }}>
                  {a.rarity.toUpperCase()}
                </span>
              </div>
              <div className="p-5">
                <p className={`${pixel.className} text-[8px] text-white/50`}>🏆 LOGRO DESBLOQUEADO</p>
                <h3 className="mt-2 font-impact text-2xl">{a.title}</h3>
                <p className="mt-2 font-avenirLight text-white/70">{a.description}</p>
                <p className="mt-4 font-impact text-xl" style={{ color }}>{a.stat}</p>
              </div>
            </article>
          );
          return (
            <Reveal key={a.title} delay={index * 0.12} className="h-full">
              {a.href ? (
                <a href={a.href} target="_blank" rel="noopener noreferrer" className="block h-full">{card}</a>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Misión cumplida                                                      */
/* ------------------------------------------------------------------ */
const MissionComplete = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-blueIM px-6 py-24 text-center text-white md:py-32">
      <div aria-hidden="true" className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #000 0 2px, transparent 2px 4px)' }} />
      <div className="relative mx-auto max-w-4xl">
        <div className="flex justify-center gap-4 text-5xl md:text-7xl" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              initial={reduceMotion ? false : { scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', bounce: 0.6, delay: 0.2 + i * 0.25 }}
              className="text-orangeIM drop-shadow-[4px_4px_0_#000]"
            >
              ★
            </motion.span>
          ))}
        </div>
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', bounce: 0.5, delay: 0.9 }}
          className={`${pixel.className} mt-8 text-2xl leading-relaxed drop-shadow-[4px_4px_0_#000] md:text-5xl`}
        >
          ¡MISIÓN CUMPLIDA!
        </motion.h2>
        <p className={`${pixel.className} mt-6 text-[10px] text-white/80 md:text-xs`}>SCORE 999.999 · JUEGO PUBLICADO</p>
        <p className="mx-auto mt-8 max-w-xl font-avenirLight text-lg text-white/90">
          Tu juego ya está en manos de los jugadores. ¿Listo para la siguiente partida? Cuéntanos tu idea.
        </p>
        <SmoothLink
          href="/#form"
          className={`${pixel.className} mt-10 inline-flex items-center gap-3 border-4 border-black bg-orangeIM px-6 py-4 text-xs text-black shadow-[6px_6px_0_#000] transition-transform duration-150 hover:-translate-y-1 active:translate-x-1 active:translate-y-1 active:shadow-none md:text-sm`}
        >
          CONTINUAR ▶
        </SmoothLink>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
export const GamesPage = () => (
  <>
    <TitleScreen />
    <Journey />
    <Inventory />
    <Achievements />
    <ServicePlans
      category="Videojuegos"
      eyebrow="Selecciona tu modo"
      title={<>Elige tu <span className="text-orangeIM">dificultad</span></>}
      subtitle="Desde un juego 2D sencillo hasta experiencias multijugador en 3D. Escoge el nivel de tu aventura."
      ctaLabel="Elegir este modo"
    />
    <MissionComplete />
  </>
);
