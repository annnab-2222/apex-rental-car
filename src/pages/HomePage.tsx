import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import About from '../components/About';
import Stats from '../components/Stats';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <div className="bg-[#080808] backdrop-blur-lg">
        <Features />
        <Testimonials />
        <About />
        <Stats />
        <Contact />
      </div>
      <Footer />
    </>
  );
}
