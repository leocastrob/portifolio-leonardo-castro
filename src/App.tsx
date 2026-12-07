import { MotionConfig } from 'framer-motion';
import NavBar from './components/NavBar';
import Home from './components/Home';
import StackBar from './components/StackBar';
import Experience from './components/Experience';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CircuitBackground from './components/ui/CircuitBackground';
import { useScrollProgress } from './hooks/useScrollProgress';

function App() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  return (
    <MotionConfig reducedMotion="user">
      <div className="isolate min-h-screen overflow-x-clip bg-ink text-paper">
        <CircuitBackground />
        <NavBar />
        <main>
          <section id="home">
            <Home />
          </section>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div ref={ref} className="relative ml-3 border-l-2 border-ink-line pl-6 sm:ml-10 sm:pl-14">
              <div
                className="absolute left-0 top-0 w-0.5 bg-gradient-to-b from-signal to-port transition-[height] duration-150 ease-out"
                style={{ height: `${progress * 100}%` }}
                aria-hidden="true"
              />
              <div className="py-14">
                <StackBar />
              </div>
              <section id="projetos" className="scroll-mt-24 py-14">
                <Projects />
              </section>
              <section id="experiencia" className="scroll-mt-24 py-14">
                <Experience />
              </section>
              <section id="sobre" className="scroll-mt-24 py-14">
                <About />
              </section>
              <section id="contato" className="scroll-mt-24 py-14">
                <Contact />
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
