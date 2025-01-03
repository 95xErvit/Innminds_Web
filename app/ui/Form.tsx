'use client'
import React, { useState } from 'react';
export const Form = () => {
    
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('Message:', message)
  };
     
  return (
        <div id="form" className=" bg-blackIM py-2 px-6">
            <div className="flex flex-col justify-center mn:my-4 md:mx-8 md:px-8">
                <div className='md:m-8 md:p-8'>
                    <h2 className="font-impact mn:text-2xl xl:text-5xl text-white mb-4">
                        ¡Hablemos de tu proyecto!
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
                                className="w-full p-3 mn:text-lg lg:text-2xl font-avenirLight text-blackIM"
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
                                    className="w-full p-3 mn:text-lg lg:text-2xl font-avenirLight"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="w-full">
                                <input
                                    type="tel"
                                    pattern="[0-9]{3}"
                                    placeholder='Celular'
                                    className="w-full p-3 mn:text-lg lg:text-2xl font-avenirLight"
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
                                    className="w-full h-32 resize-none p-4 mn:text-lg lg:text-2xl font-avenirLight"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="flex justify-center m-4 mt-0">
                            <a href="#form" className="bg-blueIM hover:bg-bluelightIM text-white mn:w-32 xl:w-52 text-center mn:text-lg lg:text-3xl mn:py-2 mn:px-4 lg:p-4 border-2 border-solid border-white font-impact tracking-wide">
                                Enviar
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};