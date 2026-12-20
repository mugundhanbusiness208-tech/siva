import { useEffect, useState } from 'react'
import PreloaderHeroSequence from './components/PreloaderHeroSequence'
import Navbar from './components/Navbar'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import BrickGame from './components/BrickGame'
import Contact from './components/Contact'

export default function App() {
  const [ready, setReady] = useState(false)

  // Lock scrolling while the intro plays inside the hero.
  useEffect(() => {
    document.documentElement.style.overflow = ready ? '' : 'hidden'
    if (!ready) window.scrollTo(0, 0)
  }, [ready])

  return (
    <>
      <Navbar visible={ready} />
      <main>
        <PreloaderHeroSequence onReady={() => setReady(true)} />
        <About />
        <Services />
        <Projects />
        <BrickGame />
        <Contact />
      </main>
    </>
  )
}
