'use client'
import React from 'react';
import Image from "next/image";
import Tipografia  from "@/public/imgs/Tipografia.png"

export const BodyAction = () => {
        
    return(
        <div id="nosotros" className='md:mt-6'>
            <div className="flex justify-between mn:mt-4 md:mt-8 md:p-8 md:pb-0 md:pr-0 bg-whiteIM">
                <div className='md:m-8'>
                    <h1 className='flex mn:text-lg md:text-7xl font-impact text-start text-blackIM mn:py-2 mn:mx-4 md:mx-8 md:px-8 md:mt-8 md:pt-8'>
                        ¡Convierte tus ideas<br/> en éxitos!
                    </h1>
                    <p className='flex mn:text-xs md:text-lg font-avenirNextLight text-blackIM mn:pl-4 mn:pr-1 md:m-4 md:ml-8 md:p-2 md:pl-8'>
                        En InnMinds nos especializamos en asesorar e implementar <br/>  
                        integraciones en la nube, convirtiendo ideas pequeñas en grandes <br/> 
                        éxitos de mercado y transformando emprendimientos en casos de éxito.
                    </p>
                </div>
                <div className="relative md:mt-6 md:pt-6">
                    <Image
                        src={Tipografia.src}
                        alt={Tipografia.src}
                        style={{objectFit:"cover"}}
                        height={150} 
                        width={450}                              
                    />
                </div>
            </div>
        </div>
    )
}