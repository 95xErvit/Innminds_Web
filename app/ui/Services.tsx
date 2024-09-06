'use client'
import React from 'react';

export const Services = () => {
        
    return(
        <section id="servicios" className='bg-blackIM py-8'>
            <div className='bg-blackIM my-8 py-8'> 
                <div className='md:m-8 md:p-4 md:px-8 md:pb-2 md:mb-2'>
                    <h1 className='flex mn:text-xl md:text-5xl font-impact text-start text-whiteIM mn:py-4 mn:mx-4 md:mx-8 md:px-8'>
                        Nuestros servicios
                    </h1>
                </div>
                <div className='px-8 mx-8'>
                    <div className='flex justify-center px-10 py-2'>
                        <div className="flex flex-col relative bg-blueIM w-96 h-[378] transition ease-in-out delay-150 hover:-translate-y-2 duration-300">
                            <div className='Card font-impact text-3xl mx-6 mt-8 pt-4 px-8'>
                                <h2 className='text-whiteIM font-impact'>
                                    Desarrollo Web
                                </h2>
                            </div>
                            <div className='text-whiteIM font-avenirLight my-4 px-4'>
                                <p className='flex flex-wrap text-sm font-light mx-4 my-4 px-6 tracking-wide'>
                                    Creamos sitios web personalizados que no solo lucen increíbles, sino que también son funcionales, responsivos y optimizados para motores de búsqueda. Desde páginas de aterrizaje hasta complejas aplicaciones web.
                                </p> 
                            </div>
                            <div className="absolute top-0 right-0 w-12 h-16 bg-blackIM clip-path-polygon"/>
                        </div>
                        <div className="flex flex-col relative bg-whiteIM w-96 h-[378] transition ease-in-out delay-150 hover:-translate-y-2 duration-300">
                            <div className='Card font-impact text-3xl mx-6 mt-8 pt-4 px-8'>
                                <h2 className='text-blackIM f ont-impact'>
                                    Diseño UX/UI
                                </h2>
                            </div>
                            <div className='text-blackIM font-avenirLight my-4 px-4'>
                                <p className='flex flex-wrap text-sm font-light mx-4 my-4 px-6 tracking-wide'>
                                    Nuestro enfoque se centra en crear experiencias de usuario que sean intuitivas y agradables. Diseñamos interfaces que hablan el idioma de tus usuarios, asegurando que cada interacción sea natural y fluida.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-16 h-20 bg-blackIM clip-path-polygon"/>
                        </div>
                        <div className="flex flex-col relative bg-blueIM w-96 h-[378] transition ease-in-out delay-150 hover:-translate-y-2 duration-300">
                            <div className='Card font-impact text-3xl mx-6 mt-8 pt-4 px-6'>
                                <h2 className='text-whiteIM font-impact'>
                                    Diseño de páginas CMS
                                </h2>
                            </div>
                            <div className='text-whiteIM font-avenirLight my-4 px-6'>
                                <p className='flex flex-wrap text-sm font-light mx-4 my-4 px-2 tracking-wide'>
                                    Facilitamos la gestión de contenido con sistemas de gestión de contenido (CMS) personalizados. Te ofrecemos soluciones que te permiten actualizar y mantener tu sitio web sin necesidad de conocimientos técnicos avanzados.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-16 h-20 bg-blackIM clip-path-polygon"/>
                        </div>
                        <div className="flex flex-col relative bg-whiteIM w-96 h-[378] transition ease-in-out delay-150 hover:-translate-y-2 duration-300">
                            <div className='Card font-impact text-3xl mx-6 mt-8 pt-4 px-8'>
                                <h2 className='text-blackIM font-impact'>
                                    Realidades Mixtas
                                </h2>
                            </div>
                            <div className='text-blackIM font-avenirLight my-4 px-6'>
                                <p className='flex flex-wrap text-sm font-light mx-4 my-4 px-4 tracking-wide'>
                                    Explora el futuro con nuestras soluciones de realidades mixtas. Combinamos lo mejor de los mundos físico y digital para crear experiencias inmersivas que transforman la forma en que interactúas con tu audiencia.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-16 h-20 bg-blackIM clip-path-polygon"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}