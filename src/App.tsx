import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useState } from 'react';
import { SpaceLoader } from './components/SpaceLoader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
       {isLoading && <SpaceLoader onComplete={() => setIsLoading(true)} />}
      {/* <div className="min-h-screen bg-white dark:bg-dark transition-colors duration-300 pb-16 md:pb-0">
        <Header />
        <MobileNav />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div> */}
    </ThemeProvider>
  );
}

export default App;
