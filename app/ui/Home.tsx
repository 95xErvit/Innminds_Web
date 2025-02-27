'use client'
import React from 'react';
import { Headers } from "./Header";
import { Banner } from "./Banner";
import { WordCarousel } from "./wordCarousel";
import { BodyAction } from "./BodyAction";
import { Services } from "./Services";
import { Plans } from "./Plans"
import { Portfolio } from "./Portfolio";
import { Form } from "./Form";
import { Footer } from "./Footer";

export default function Home() {
  return (
    <>
        <Headers/>
        <Banner/>
        {/* <WordCarousel/> */}
        <BodyAction/>
        <Services/>
        <Plans/>
        <Portfolio/>
        {/* <Team/> */}
        <Form/>
        <Footer/>
    </>
  );
}