'use client'
import React from 'react';
import Link from 'next/link';
import { ServicesData } from '../lib/ServicesData';
import { Reveal } from './Reveal';

type IllustrationName = 'web' | 'design' | 'cms' | 'game' | 'mixed';

const illustrations: Record<IllustrationName, React.ReactNode> = {
    web: (
        <>
            <rect x="22" y="32" width="148" height="100" rx="8" />
            <path d="M22 54h148M40 43h2m12 0h2m12 0h2M48 78h43m-43 16h78m-78 16h59" />
            <path d="m118 86 18 18 30-34" />
        </>
    ),
    design: (
        <>
            <rect x="34" y="24" width="112" height="128" rx="8" />
            <rect x="50" y="42" width="80" height="36" rx="4" />
            <path d="M50 94h48m-48 14h64m-64 14h36" />
            <path d="m132 94 20 20-10 2-4 10z" />
        </>
    ),
    cms: (
        <>
            <path d="m96 24 58 32v68l-58 32-58-32V56z" />
            <path d="m38 56 58 34 58-34M96 90v66M68 41l58 33v34l-30 17-30-17z" />
            <path d="m96 90 30-16" />
        </>
    ),
    game: (
        <>
            <path d="M58 58h76c22 0 36 20 40 46l4 22c3 16-14 26-26 14l-20-20H60l-20 20c-12 12-29 2-26-14l4-22c4-26 18-46 40-46z" />
            <path d="M58 84v28M44 98h28" />
            <circle cx="128" cy="90" r="6" />
            <circle cx="146" cy="108" r="6" />
            <path d="M84 40c0-10 8-16 16-16s12 6 12 14v20" />
        </>
    ),
    mixed: (
        <>
            <circle cx="96" cy="82" r="28" />
            <ellipse cx="96" cy="82" rx="78" ry="30" transform="rotate(-20 96 82)" />
            <ellipse cx="96" cy="82" rx="66" ry="20" transform="rotate(18 96 82)" />
            <circle cx="151" cy="59" r="6" />
        </>
    ),
};

const ServiceIllustration = ({ name }: { name: string }) => {
    const artwork = illustrations[name as IllustrationName] ?? illustrations.web;

    return (
        <svg
            aria-hidden="true"
            className="h-full w-full"
            viewBox="0 0 192 176"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {artwork}
        </svg>
    );
};

export const Services = () => {
    return (
        <section id="servicios" className="bg-blackIM py-12 md:py-16">
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <Reveal as="h1" className="mb-8 text-center font-impact text-4xl text-whiteIM md:mb-10 md:text-left md:text-5xl xl:text-6xl">
                    Nuestros servicios
                </Reveal>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:auto-rows-[230px] xl:grid-cols-3">
                    {ServicesData.map((service, index) => {
                        const isFeatured = service.featured;
                        const layoutClass = service.layout === 'tall'
                            ? 'xl:row-span-2'
                            : service.layout === 'wide'
                                ? 'md:col-span-2'
                                : '';
                        const cardClass = `group relative isolate flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[4px] p-6 transition-transform duration-300 hover:-translate-y-1 md:min-h-[260px] xl:min-h-0 ${isFeatured ? 'bg-white/20 text-whiteIM ring-1 ring-white' : 'bg-[#e9e9e9] text-blackIM'}`;

                        const cardContent = (
                            <>
                                <div className="relative z-10 flex items-start justify-between gap-4">
                                    <h2 className="max-w-[75%] font-impact text-2xl leading-tight md:text-[28px]">
                                        {service.title}
                                    </h2>
                                    
                                    {service.href && (
                                    <svg aria-hidden="true" className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                    )}
                                </div>

                                <div className={`pointer-events-none absolute right-4 top-[22%] h-[54%] w-[48%] ${isFeatured ? 'text-white/90' : 'text-black/25'} transition-transform duration-500 group-hover:scale-105`}>
                                    <ServiceIllustration name={service.illustration} />
                                </div>

                                <p className={`relative z-10 mt-24 max-w-[78%] font-avenirLight text-sm leading-relaxed md:mt-20 md:text-base ${isFeatured ? 'text-white/80' : 'text-black/75'}`}>
                                    {service.description}
                                </p>
                            </>
                        );

                        return (
                            <Reveal key={service.id} delay={(index % 3) * 0.12} className={layoutClass}>
                            {service.href ? (
                                <Link href={service.href} aria-label={`Ver más sobre ${service.title}`} className={`${cardClass} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orangeIM`}>
                                    {cardContent}
                                </Link>
                            ) : (
                                <article className={cardClass}>{cardContent}</article>
                            )}
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};