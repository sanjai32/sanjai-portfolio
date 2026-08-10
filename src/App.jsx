import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import About from './components/About'
import Journey from './components/Journey'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import AISection from './components/AISection'
import HowIBuild from './components/HowIBuild'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { AmbientBackdrop, ScrollProgressBar } from './components/ui/Ambient'

export default function App() {
  return (
    <>
      <AmbientBackdrop />
      <ScrollProgressBar />
      <Navbar />

      <main>
        <Hero />
        <Highlights />
        <About />
        <Journey />
        <Experience />
        <Projects />
        <TechStack />
        <AISection />
        <HowIBuild />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
