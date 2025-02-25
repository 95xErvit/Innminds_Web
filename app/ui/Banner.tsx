'Use client'
import React from 'react';
//import Spline from '@splinetool/react-spline/next';


export const Banner = () => {

  return(
    <div className="bg-blackIM mn:p-2 mn:py-8 md:p-8 xl:px-10">
      <div className="flex flex-col xl:flex-row xl:m-8 xl:p-4 bg-blackIM">
        <div className="flex flex-col w-full justify-center">
          <div className="flex flex-col font-impact text-whiteIM mn:py-2">
            <p className="mn:text-center xl:text-start mn:text-4xl md:text-6xl xl:text-8xl ">
              SOLUCIONES
            </p>
            <p className="mn:text-center xl:text-start mn:text-4xl md:text-6xl xl:text-8xl ">
              TECNOLÓGICAS
            </p>
          </div>
          <div className="flex flex-col text-whiteIM tracking-wider">
            <h2 className="font-impact mn:text-center xl:text-start mn:text-base md:text-3xl mt-4">
              Impulsa tu negocio con innovación y eficiencia.
            </h2>
            <p className="font-avenirNextLight mn:text-center xl:text-start mn:text-sm md:text-xl">
              Creamos soluciones tecnológicas a medida que convierten desafíos en oportunidades y te llevan al siguiente nivel.
            </p>
          </div>
          <div className="flex mn:justify-center xl:justify-start m-2 mb-0 mt-6">
            <a
              href="#form"
              className="bg-blueIM text-white hover:bg-white hover:text-blueIM mn:text-lg md:text-xl xl:text-3xl mn:py-2 mn:px-4 md:py-4 md:px-8 font-impact tracking-wider rounded"
            >
              Contáctanos
            </a>
          </div>
        </div>
        
        {/* Contenedor de Spline con visibilidad controlada */}
        
        {/*<div className="hidden xl:flex w-full h-96">
          <Spline scene="https://prod.spline.design/AmsQOLOvIygDZMsH/scene.splinecode" />
        </div>
*/}
      </div>
    </div>
  )
}
