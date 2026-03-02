import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Learning from './components/Learning'
import Contact from './components/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Projects />
      <div className="section-divider" />
      <Learning />
      <div className="section-divider" />
      <Contact />
      <footer>
        <div>Shaiz Ali Shaikh · Cloud & DevOps Learner</div>
        <div><a href="#hero">Back to top</a></div>
      </footer>
    </>
  )
}
