'Use client'
import React from 'react';
import { Headers } from "./Header";
import { Banner } from "./Banner";
import { WordCarousel } from "./wordCarousel";
import { BodyAction } from "./BodyAction";
import { Services } from "./Services";
import { Portfolio } from "./Portfolio";
import { Form } from "./Form";
import { Footer } from "./Footer";

export default function Home() {
  return (
    <>
        <Headers/>
        <Banner/>
        <WordCarousel/>
        <BodyAction/>
        <Services/>
        <Portfolio/>
        {/* <Team/> */}
        <Form/>
        <Footer/>
    </>
  );
}