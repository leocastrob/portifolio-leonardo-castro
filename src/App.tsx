import NavBar from './components/NavBar';
import Home from './components/Home';
import StackBar from './components/StackBar';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <NavBar />
      <main>
        <section id="home">
          <Home />
        </section>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="ml-6 border-l-2 border-ink-line pl-10 sm:ml-10 sm:pl-14">
            <div className="py-14">
              <StackBar />
            </div>
            <section id="projetos" className="py-14">
              <Projects />
            </section>
            <section id="sobre" className="py-14">
              <About />
            </section>
            <section id="contato" className="py-14">
              <Contact />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
