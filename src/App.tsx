import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Achievements from './components/sections/Achievements';
import WhyHireMe from './components/sections/WhyHireMe';
import Contact from './components/sections/Contact';

function App() {
  return (
    <Router>
      <div className="bg-slate-950 min-h-screen text-slate-50 relative overflow-hidden">
        {/* Background Blobs */}
        <div className="bg-blob bg-blue-600/20 w-96 h-96 rounded-full top-0 left-[-100px]"></div>
        <div className="bg-blob bg-purple-600/20 w-96 h-96 rounded-full bottom-0 right-[-100px]" style={{ animationDelay: '2s' }}></div>
        <div className="bg-blob bg-cyan-600/20 w-80 h-80 rounded-full top-1/2 left-1/3" style={{ animationDelay: '4s' }}></div>

        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route path="/" element={
              <main>
                <Hero />
                <About />
                <Education />
                <Experience />
                <Projects />
                <Skills />
                <Achievements />
                <WhyHireMe />
                <Contact />
              </main>
            } />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
