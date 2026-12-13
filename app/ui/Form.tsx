'use client'
import React, { useState } from 'react';
import axios from 'axios';
import { Reveal } from './Reveal';

export const Form = () => {
    
    const [name, setName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [isDisable, setIsDisable] = useState<boolean>(false);
    const [isFinish, setIsFinish] = useState<string>("");
    const handleSubmit = async (e: React.FormEvent) => 
    {
        e.preventDefault();
        setIsDisable(true)
        try
        {
            const response = await axios.post("/api/email",{data:{Nombre:name, Telefono: phone, Correo:email, Mensaje:message}})
            setIsFinish("FINALIZADO")
            console.log('Contesto:', response);
            
        }
        catch(err){
            setIsFinish("ERROR")
            console.log(err)
        }
        setIsDisable(false)
    };
     
  return (
        <div id="form" className=" bg-blackIM py-2 px-6">
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <Reveal amount={0.1} className='md:my-8 md:py-8'>
                    <h2 className="font-impact mn:text-2xl xl:text-5xl text-white mb-4">
                        Hablemos de tu proyecto
                    </h2>

                    <p className='flex flex-wrap font-avenirLight mn:text-lg lg:text-2xl text-white my-6'>
                        Completa el formulario y cuéntanos sobre tus ideas o necesidades de diseño y desarrollo web. <br/>
                        Nos pondremos en contacto contigo para discutir cómo podemos ayudarte a crear un sitio web que destaque.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="my-4">
                            <input
                                type="text"
                                placeholder='Nombre y Apellido'
                                className="w-full p-3 mn:text-lg lg:text-2xl font-avenirLight text-blackIM placeholder:mn:text-sm placeholder:md:text-base placeholder:lg:text-2xl"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className='flex gap-6'>
                            <div className="w-full">
                                <input
                                    type="email"
                                    placeholder='Correo electrónico'
                                    className="w-full p-3 mn:text-lg lg:text-2xl font-avenirLight placeholder:mn:text-sm placeholder:md:text-base placeholder:lg:text-2xl"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="w-full">
                                <input
                                    type="tel"
                                    pattern="[0-9]{7-15}"
                                    placeholder='Celular'
                                    className="w-full p-3 mn:text-lg lg:text-2xl font-avenirLight placeholder:mn:text-sm placeholder:md:text-base placeholder:lg:text-2xl"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className='my-6 mb-4 py-6'>
                            <h2 className="font-impact text-center mn:text-2xl xl:text-5xl text-white mb-4">
                                Descripción de tu proyecto
                            </h2>

                            <p className='flex flex-wrap font-avenirLight mn:text-lg lg:text-2xl text-white my-6 tracking-wide'>
                                Cuéntanos más sobre tu proyecto, tus objetivos y cualquier detalle específico que debamos saber.
                            </p>

                            <div className="w-full">
                                <textarea 
                                    placeholder='Descripción del proyecto'
                                    className="w-full h-32 resize-none p-4 mn:text-lg lg:text-2xl font-avenirLight placeholder:mn:text-sm placeholder:md:text-base placeholder:lg:text-2xl"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex justify-center m-4 mt-0">
                            <button disabled={isDisable} type='submit' className="bg-blueIM hover:bg-bluelightIM text-white mn:w-32 xl:w-52 text-center mn:text-lg lg:text-3xl mn:py-2 mn:px-4 lg:p-4 border-2 border-solid border-white font-impact tracking-wide">
                                Enviar
                            </button>
                        </div>

                        <div className="flex justify-center m-4 mt-0">
                            {   
                                isFinish === "FINALIZADO" ?
                                (
                                    <p className='flex flex-wrap font-avenirLight mn:text-lg lg:text-2xl text-white my-6 tracking-wide'>
                                        Enviado con exito, muy pronto nos comunicaremos contigo.
                                    </p> 
                                )
                                :
                                isFinish === "ERROR" ?
                                (
                                    <p className='flex flex-wrap font-avenirLight mn:text-lg lg:text-2xl text-white my-6 tracking-wide'>
                                        Vuelve a intentarlo nuevamente.
                                    </p> 
                                )
                                :
                                <></>
                            }
                        </div>
                    </form>
                </Reveal>
            </div>
        </div>
    );
};