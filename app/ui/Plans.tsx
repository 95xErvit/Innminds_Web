'use client'
import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { PlanCard } from './services/PlanCard';
import { getServiceByCategory } from '../lib/ServicePagesData';
import { PlansData } from "../lib/PlansData";

export const Plans = () => {
  const [activeTab, setActiveTab] = useState(PlansData[0].category);                   
  const activeCategory = PlansData.find(category => category.category === activeTab);
  const shouldReduceMotion = useReducedMotion();
  const activeService = getServiceByCategory(activeTab);

  return (
    <section
      id="Planes"
      className="bg-blackIM py-16 text-whiteIM sm:py-24"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '34px 34px',
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-impact text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Planes que impulsan <span className="text-orangeIM">tus ideas</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/60 sm:text-lg">
            Soluciones pensadas para cada etapa de tu proyecto.
          </p>
        </motion.div>

        <motion.nav
          aria-label="Categorías de planes"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.12 }}
          className="mx-auto my-10 flex max-w-full flex-wrap justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-1.5 sm:my-12"
        >
          {PlansData.map((category) => (
            <button
              key={category.category}
              type="button"
              aria-pressed={activeTab === category.category}
              onClick={() => setActiveTab(category.category)}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orangeIM ${
                activeTab === category.category
                  ? "bg-white/15 text-white shadow-sm"
                  : "text-white/55 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              {category.category}
            </button>
          ))}
        </motion.nav>

        <AnimatePresence mode="wait">
          {activeCategory && (
            <motion.div
              key={activeCategory.category}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-wrap items-stretch justify-center gap-5"
            >
              {activeCategory.plans.map((plan, planIndex) => {
                const isFeatured = planIndex === Math.floor((activeCategory.plans.length - 1) / 2);

                return (
                  
                  <PlanCard
                    key={`${activeCategory.category}-${plan.Title}-${plan.name}`}
                    plan={plan}
                    index={planIndex}
                    isFeatured={isFeatured}
                  />
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {activeService && (
          <div className="mt-10 flex justify-center">
            <Link
              href={activeService.href}
              className="group inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-bold text-white transition-colors duration-300 hover:border-orangeIM hover:text-orangeIM"
            >
              Ver más sobre {activeService.label}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

