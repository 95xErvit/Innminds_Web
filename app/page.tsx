import { Headers } from "./ui/Header";
import { Banner } from "./ui/Banner";
import { WordCarousel } from "./ui/wordCarousel";
import { BodyAction } from "./ui/BodyAction";
import { Services } from "./ui/Services";
import { Portfolio } from "./ui/Portfolio";
import { Form } from "./ui/Form";
import { Footer } from "./ui/Footer";
import { Team } from "./ui/Team";

export default function Home() {
  return (
    <main>
      <Headers/>
      <Banner/>
      <WordCarousel/>
      <BodyAction/>
      <Services/>
      <Portfolio/>
      {/* <Team/> */}
      <Form/>
      <Footer/>
    </main>
  );
}
