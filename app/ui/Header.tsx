'use client'
import React, { useState } from 'react';
import { NavBar } from "./NavBar"
import { Modal } from './Modal';

export const Headers = () => {

  const [isModalOpen, setModalOpen] = useState(false);

  return ( 
    <>
    <header className="flex w-full h-24 overflow-hidden bg-[#f0ede5] ">
        <NavBar SetModalOpen={setModalOpen}/>
    </header>
    {/*<Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />*/}
    </>
  )
}