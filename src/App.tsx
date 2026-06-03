import { About } from './components/About';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ContactSection } from './components/ContactSection';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  return (
    <>
      <BackgroundEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
