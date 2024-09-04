'Use client'
import React from "react"

export const Team = () => {
    return(
        <section className="py-10 bg-blackIM sm:py-16 lg:py-24">
            <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
                <div className="max-w-7xl text-start text-whiteIM ">
                    <h2 className="text-5xl font-impact leading-tight sm:text-4xl lg:text-5xl lg:leading-tight">Colaboradores</h2>
                    <p className="font-avenirLight mt-4 text-2xl">Gracias al talento y la dedicación de nuestros colaboradores, hemos podido llevar nuestras ideas más allá de lo imaginado. Cada miembro de nuestro equipo aporta una combinación única de habilidades y pasión, creando soluciones innovadoras y experiencias excepcionales para nuestros clientes.</p>
                    <p className="font-avenirBold mt-4 text-2xl">Conócelos y descubre cómo juntos estamos transformando el futuro</p>
                </div>

                <div className="flex flex-col gap-6 mt-8 sm:grid-cols-3 md:mt-16 lg:gap-x-12">
                    <div className="flex justify-evenly">
                        <img 
                            className="w-52" src="https://cdn.rareblocks.xyz/collection/bakerstreet/images/team/2/member-1.png" 
                            alt="" 
                        />
                        <div className="flex flex-col justify-around text-whiteIM">
                            <h2 className="font-impact text-5xl">Yeimy Espinosa</h2>
                            <h3 className="font-impact text-2xl">UX/UI Designer</h3>
                            <p className="font-avenirLight text-xl">Lorem ipsum dolor sit amet consectetur. Quisque viverra pellentesque <br/>
                                aliquam urna nec libero maecenas id sed. Velit integer est elit enim nec <br/>
                                ornare sed ultricies. Amet ullamcorper a et turpis. Sed integer tincidunt auctor <br/> 
                                amet vestibulum cras elementum diam quisque. A turpis eget a a diam <br/>
                                vehicula varius aenean sem. 
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-evenly">
                        <img 
                            className="w-52" src="https://cdn.rareblocks.xyz/collection/bakerstreet/images/team/5/member-3.png" 
                            alt="" 
                        />
                        <div className="flex flex-col justify-around text-whiteIM">
                            <h2 className="font-impact text-5xl">Erik Villarreal</h2>
                            <h3 className="font-impact text-2xl">Web Developer</h3>
                            <p className="font-avenirLight text-xl">Lorem ipsum dolor sit amet consectetur. Quisque viverra pellentesque <br/>
                                aliquam urna nec libero maecenas id sed. Velit integer est elit enim nec <br/>
                                ornare sed ultricies. Amet ullamcorper a et turpis. Sed integer tincidunt auctor <br/> 
                                amet vestibulum cras elementum diam quisque. A turpis eget a a diam <br/>
                                vehicula varius aenean sem. </p>
                        </div>
                    </div>

                    <div className="flex justify-evenly">
                        <img 
                            className="w-52" src="https://cdn.rareblocks.xyz/collection/bakerstreet/images/team/5/member-3.png" 
                            alt="" 
                        />
                        <div className="flex flex-col justify-around text-whiteIM">
                            <h2 className="font-impact text-5xl">Juan Pablo Torres</h2>
                            <h3 className="font-impact text-2xl">Fullstack Developer</h3>
                            <p className="font-avenirLight text-xl">Lorem ipsum dolor sit amet consectetur. Quisque viverra pellentesque <br/>
                                aliquam urna nec libero maecenas id sed. Velit integer est elit enim nec <br/>
                                ornare sed ultricies. Amet ullamcorper a et turpis. Sed integer tincidunt auctor <br/> 
                                amet vestibulum cras elementum diam quisque. A turpis eget a a diam <br/>
                                vehicula varius aenean sem. </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}