import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expect from "@/components/Expect";
import Eligibility from "@/components/Eligibility";
import Gallery from "@/components/Gallery";
import Register from "@/components/Register";
import Coaches from "@/components/Coaches";
import Partners from "@/components/Partners";
import Organisers from "@/components/Organisers";
import CoachTeam from "@/components/CoachTeam";
import AboutOrg from "@/components/AboutOrg";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Expect />
        <Eligibility />
        <Gallery />
        <Register />
        <Coaches />
        <Partners />
        <Organisers />
        <CoachTeam />
        <AboutOrg />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
