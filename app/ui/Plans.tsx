'use client'
import React, { useState } from 'react';
import { PlansData } from "../lib/PlansData";

export const Plans = () => {
  const [activeTab, setActiveTab] = useState(PlansData[0].category);
  const activeCategory = PlansData.find(category => category.category === activeTab);

  return (
    <section id="Planes" className="py-4 bg-whiteIM sm:py-16 lg:py-14">
      <div className="flex flex-col w-full transition-all duration-500 cursor-default px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-impact text-start text-blackIM py-2 px-4">
          Planes que se ajustan a tus necesidades
        </h1>

        {/* Tabs de navegación */}
        <div className="flex flex-wrap gap-4 my-10 mn:px-2 lg:px-4 mn:justify-center lg:justify-start">
          {PlansData.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(category.category)}
              className={`px-4 py-2 font-bold border rounded transition-colors duration-300 ${
                activeTab === category.category
                  ? "bg-bluelightIM text-white"
                  : "bg-white text-blackIM"
              }`}
            >
              {category.category}
            </button>
          ))}
        </div>

        {/* Contenido del tab activo */}
        {activeCategory && (
          <div className="flex flex-wrap gap-6 justify-center items-stretch">
            {activeCategory.plans.map((plan, planIndex) => (
              <div
                key={planIndex}
                className="bg-blackIM flex flex-col shadow-lg shadow-black/30 mn:w-[310px] md:w-[310px] lg:w-[380px] h-[460px] lg:h-[510px]"
              >
                <div className="bg-white text-center p-3">
                  <h3 className="text-blackIM font-avenir font-semibold text-xl sm:text-2xl">
                    <span className="font-impact font-light">{plan.Title}</span> {plan.name}
                  </h3>
                  <p className="text-sm sm:text-base text-blackIM">{plan.publico}</p>
                </div>
                <div className="flex-1 text-whiteIM font-avenirLight p-4 text-sm sm:text-base overflow-auto">
                  <ul className="list-disc ml-4 space-y-1">
                    {plan.servicios.map((servicio, servicioIndex) => (
                      <li key={servicioIndex}>{servicio}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 bg-blackIM text-orangeIM font-bold text-2xl sm:text-3xl text-center">
                  <span className="font-bold text-xl text-white">Desde: </span>
                  {plan.precio}
                </div>
                <div className="p-4 bg-blueIM text-center hover:bg-orangeIM text-white hover:text-blueIM cursor-pointer">
                  <a 
                    href='https://wa.me/+573008776477?text=Hola,%20estoy%20interesado%20en%20cotizar%20un%20servicio.%20%C2%BFPodr%C3%ADan%20ayudarme?' 
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="font-bold text-xl sm:text-2xl"
                  >
                      Cotizar
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

