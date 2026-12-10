import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import Preloader from './components/layout/Preloader';
import ScrollProgress from './components/layout/ScrollProgress';
import CustomCursor from './components/ui/CustomCursor';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import TechStack from './components/sections/TechStack';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

const ChatSection = lazy(() => import('./components/chat/ChatSection'));

export default function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F5F3] text-[#0B0B0B]">
        <CustomCursor />
        <Preloader />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <TechStack />
          <About />
          <Projects />
          <Experience />
          <Education />
          <Skills />
          <Achievements />

          <Suspense
            fallback={
              <section id="ask-ai" className="bg-white px-5 py-24 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-[1360px] animate-pulse rounded-card bg-[#F5F5F3] p-12 text-center font-mono text-xs text-brand-muted">
                  Loading Ask My AI…
                </div>
              </section>
            }
          >
            <ChatSection />
          </Suspense>

          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
