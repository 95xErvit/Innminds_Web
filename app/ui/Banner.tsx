'Use client'
import React from 'react';
import Spline from '@splinetool/react-spline/next';


export const Banner = () => {

    return(
        <div className='bg-blackIM p-8 px-10'> 
            <div className="flex m-8 p-4 bg-blackIM" >
                <div className='flex flex-col w-full justify-center'>
                    <div className='flex flex-col font-impact text-whiteIM mn:py-2'>
                        <p className='mn:text-4xl md:text-8xl m-2 mx-6'>
                            SOLUCIONES
                        </p>
                        <p className='mn:text-4xl md:text-8xl m-2 mx-6'>
                            TECNOLÓGICAS
                        </p>
                    </div>
                    <div className='flex flex-col text-whiteIM mx-6 tracking-wider'>
                        <h2 className='font-impact mn:text-lg md:text-3xl mt-4'>
                            Impulsa tu negocio con innovación y eficiencia.
                        </h2>
                        <p className='font-avenirNextLight mn:text-md md:text-2xl'>
                            Creamos soluciones tecnológicas a medida que convierten desafíos en <br/> 
                            oportunidades y te llevan al siguiente nivel.
                        </p>
                    </div>
                    <div className="flex justify-start m-4 mb-0 mt-6 px-2">
                        <a href="#form" className="bg-blueIM text-white hover:bg-white hover:text-blueIM text-3xl py-4 px-8 font-impact tracking-wider rounded">
                            Contáctanos
                        </a>
                    </div>
                </div>
                <div className='flex w-full h-96'>
                    <Spline
                        scene="https://prod.spline.design/AmsQOLOvIygDZMsH/scene.splinecode"
                    />
                </div>
            </div>
        </div>
    )
}
