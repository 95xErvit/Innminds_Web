'use client'
import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { FiHeart, FiRotateCcw, FiStar } from 'react-icons/fi';
import { Reveal } from '../../Reveal';

type PieceId = 'avatar' | 'rating' | 'card' | 'chip' | 'toggle' | 'btn';

type PieceDef = {
  id: PieceId;
  label: string;
  /** Tamaño exacto, compartido por la pieza y su silueta */
  w: number;
  h: number;
  radius: number;
  node: React.ReactNode;
};

// Las siluetas del teléfono usan exactamente estas medidas para que cada pieza calce.
const PIECES: PieceDef[] = [
  {
    id: 'avatar',
    label: 'Avatar',
    w: 44,
    h: 44,
    radius: 999,
    node: <span className="flex h-full w-full items-center justify-center rounded-full bg-orangeIM font-impact text-lg text-blackIM">IM</span>,
  },
  {
    id: 'rating',
    label: 'Calificación',
    w: 192,
    h: 40,
    radius: 999,
    node: (
      <span className="flex h-full w-full items-center justify-center gap-1 rounded-full bg-white text-orangeIM">
        {[0, 1, 2, 3, 4].map((i) => (
          <FiStar key={i} className="h-5 w-5" style={{ fill: '#FDB104' }} />
        ))}
      </span>
    ),
  },
  {
    id: 'card',
    label: 'Tarjeta',
    w: 192,
    h: 116,
    radius: 12,
    node: (
      <span className="block h-full w-full rounded-xl bg-white p-2.5">
        <span className="block h-14 rounded-lg bg-gradient-to-br from-[#8FD3FE] to-blueIM" />
        <span className="mt-2 block h-2 w-3/4 rounded bg-blackIM/70" />
        <span className="mt-1.5 block h-2 w-1/2 rounded bg-blackIM/20" />
      </span>
    ),
  },
  {
    id: 'chip',
    label: 'Etiqueta',
    w: 118,
    h: 36,
    radius: 999,
    node: (
      <span className="flex h-full w-full items-center justify-center gap-2 rounded-full bg-redIM text-sm font-semibold text-white">
        <FiHeart /> Favorito
      </span>
    ),
  },
  {
    id: 'toggle',
    label: 'Interruptor',
    w: 140,
    h: 44,
    radius: 12,
    node: (
      <span className="flex h-full w-full items-center justify-between gap-2 whitespace-nowrap rounded-xl bg-white px-3 text-[11px] font-semibold text-blackIM">
        Modo oscuro
        <span className="flex h-5 w-9 shrink-0 items-center rounded-full bg-[#0CCE6B] p-0.5">
          <span className="ml-auto h-4 w-4 rounded-full bg-white" />
        </span>
      </span>
    ),
  },
  {
    id: 'btn',
    label: 'Botón',
    w: 192,
    h: 48,
    radius: 999,
    node: <span className="flex h-full w-full items-center justify-center rounded-full bg-blueIM font-semibold text-white">Comprar ahora</span>,
  },
];

const byId = (id: PieceId) => PIECES.find((p) => p.id === id)!;
const SNAP_DISTANCE = 70; // px entre centros para encajar
const SPRING = { type: 'spring' as const, stiffness: 420, damping: 30 };

type SlotRefs = React.MutableRefObject<Partial<Record<PieceId, HTMLDivElement | null>>>;

const center = (r: DOMRect) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

/* ------------------------------------------------------------------ */
/* Silueta dentro del teléfono                                          */
/* ------------------------------------------------------------------ */
const Slot = ({ id, filled, slotRefs }: { id: PieceId; filled: boolean; slotRefs: SlotRefs }) => {
  const piece = byId(id);
  return (
    <div
      ref={(el) => {
        slotRefs.current[id] = el;
      }}
      style={{ width: piece.w, height: piece.h, borderRadius: piece.radius }}
      className={`flex shrink-0 items-center justify-center border-2 border-dashed text-[10px] font-semibold uppercase tracking-wider transition-colors duration-300 ${
        filled ? 'border-transparent bg-[#0CCE6B]/15' : 'border-blackIM/25 bg-blackIM/[0.03] text-blackIM/35'
      }`}
    >
      {!filled && piece.w > 60 && piece.label}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Pieza arrastrable                                                    */
/* ------------------------------------------------------------------ */
const Piece = ({
  piece,
  areaRef,
  slotRefs,
  resetSignal,
  onSnapChange,
}: {
  piece: PieceDef;
  areaRef: React.RefObject<HTMLDivElement>;
  slotRefs: SlotRefs;
  resetSignal: number;
  onSnapChange: (id: PieceId, snapped: boolean) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [snapped, setSnapped] = useState(false);

  // Reiniciar: vuelve a su posición en la bandeja.
  useEffect(() => {
    if (resetSignal === 0) return;
    animate(x, 0, SPRING);
    animate(y, 0, SPRING);
    setSnapped(false);
  }, [resetSignal, x, y]);

  const handleDragEnd = () => {
    const el = ref.current;
    const slot = slotRefs.current[piece.id];
    if (!el || !slot) return;

    const p = center(el.getBoundingClientRect());
    const s = center(slot.getBoundingClientRect());

    if (Math.hypot(p.x - s.x, p.y - s.y) < SNAP_DISTANCE) {
      // Encaja en su silueta
      animate(x, x.get() + (s.x - p.x), SPRING);
      animate(y, y.get() + (s.y - p.y), SPRING);
      setSnapped(true);
      onSnapChange(piece.id, true);
      return;
    }

    // ¿Cayó sobre la silueta de otra pieza? Regresa a la bandeja.
    const overOther = (Object.keys(slotRefs.current) as PieceId[]).some((id) => {
      if (id === piece.id) return false;
      const r = slotRefs.current[id]?.getBoundingClientRect();
      return r && p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom;
    });
    if (overOther) {
      animate(x, 0, SPRING);
      animate(y, 0, SPRING);
    }
  };

  return (
    <motion.div
      ref={ref}
      drag
      dragConstraints={areaRef}
      dragMomentum={false}
      dragElastic={0.1}
      style={{ x, y, width: piece.w, height: piece.h, borderRadius: piece.radius }}
      onDragStart={() => {
        if (snapped) {
          setSnapped(false);
          onSnapChange(piece.id, false);
        }
      }}
      onDragEnd={handleDragEnd}
      whileHover={{ scale: snapped ? 1 : 1.05 }}
      whileDrag={{ scale: 1.08, zIndex: 40, boxShadow: '0 18px 40px rgba(34,33,38,0.25)' }}
      role="img"
      aria-label={`Componente ${piece.label}`}
      className={`relative z-20 shrink-0 cursor-grab touch-none select-none active:cursor-grabbing ${snapped ? 'shadow-none' : 'shadow-md'}`}
    >
      {piece.node}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
export const Playground = () => {
  const areaRef = useRef<HTMLDivElement>(null);
  const slotRefs: SlotRefs = useRef({});
  const [filled, setFilled] = useState<Partial<Record<PieceId, boolean>>>({});
  const [resetSignal, setResetSignal] = useState(0);

  const filledCount = Object.values(filled).filter(Boolean).length;
  const isComplete = filledCount === PIECES.length;

  const onSnapChange = (id: PieceId, snapped: boolean) => setFilled((f) => ({ ...f, [id]: snapped }));
  const reset = () => {
    setFilled({});
    setResetSignal((n) => n + 1);
  };

  const left: PieceId[] = ['btn', 'card', 'avatar'];
  const right: PieceId[] = ['rating', 'chip', 'toggle'];
  const renderPiece = (id: PieceId) => (
    <Piece key={id} piece={byId(id)} areaRef={areaRef} slotRefs={slotRefs} resetSignal={resetSignal} onSnapChange={onSnapChange} />
  );

  return (
    <section id="playground" className="bg-whiteIM py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-base font-bold uppercase tracking-[0.15em] text-redIM">Playground</p>
          <h2 className="font-impact text-4xl leading-tight text-blackIM md:text-6xl">Arrastra los componentes y arma tu pantalla</h2>
          <p className="mt-4 font-avenirLight text-lg text-blackIM/70">
            Lleva cada pieza a su silueta dentro del teléfono. Así funciona un buen sistema de diseño: piezas reutilizables que encajan perfecto.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            ref={areaRef}
            className="relative mt-12 grid grid-cols-1 items-center gap-10 rounded-xl border border-blackIM/10 bg-[#ECEAE3] p-6 md:p-10 lg:grid-cols-[1fr_auto_1fr]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(34,33,38,0.18) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          >
            {/* Bandeja izquierda */}
            <div className="order-2 flex flex-wrap items-center justify-center gap-6 lg:order-1 lg:flex-col lg:items-end">
              {left.map(renderPiece)}
            </div>

            {/* Teléfono con siluetas */}
            <div className="order-1 mx-auto lg:order-2">
              <div
                className={`w-[232px] rounded-[36px] border-4 bg-white/80 p-5 transition-colors duration-500 ${
                  isComplete ? 'border-[#0CCE6B]' : 'border-blackIM/80'
                }`}
              >
                <span aria-hidden="true" className="mx-auto mb-5 block h-1.5 w-16 rounded-full bg-blackIM/30" />
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <Slot id="avatar" filled={!!filled.avatar} slotRefs={slotRefs} />
                    <Slot id="toggle" filled={!!filled.toggle} slotRefs={slotRefs} />
                  </div>
                  <Slot id="card" filled={!!filled.card} slotRefs={slotRefs} />
                  <Slot id="chip" filled={!!filled.chip} slotRefs={slotRefs} />
                  <Slot id="rating" filled={!!filled.rating} slotRefs={slotRefs} />
                  <Slot id="btn" filled={!!filled.btn} slotRefs={slotRefs} />
                </div>
              </div>
            </div>

            {/* Bandeja derecha */}
            <div className="order-3 flex flex-wrap items-center justify-center gap-6 lg:flex-col lg:items-start">
              {right.map(renderPiece)}
            </div>
          </div>
        </Reveal>

        {/* Progreso */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4" aria-live="polite">
          <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${isComplete ? 'bg-[#0CCE6B] text-white' : 'bg-blackIM text-white'}`}>
            {isComplete ? '¡Pantalla lista! 🎉' : `✋ ${filledCount}/${PIECES.length} piezas en su lugar`}
          </span>
          {filledCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-2 rounded-full border border-blackIM/20 px-4 py-1.5 text-sm font-semibold text-blackIM transition-colors hover:border-blueIM hover:text-blueIM"
            >
              <FiRotateCcw aria-hidden="true" /> Reiniciar
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
