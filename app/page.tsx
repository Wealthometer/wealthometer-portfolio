import Nav from "@/components/nav"
import Hero from "@/components/hero"
import OmeterSection from "@/components/ometer-section"
import Lines from "@/components/lines"
import Builds from "@/components/builds"
import Apps from "@/components/apps"
import Experience from "@/components/experience"
import Ticker from "@/components/ticker"
import Work from "@/components/work"
import Systems from "@/components/systems"
import Archive from "@/components/archive"
import About from "@/components/about"
import Contact from "@/components/contact"
import Preloader from "@/components/preloader"
import Cursor from "@/components/cursor"
import Motion from "@/components/motion"

function Bus() {
  return (
    <svg viewBox="0 0 64 34" width="64" height="34" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="30" rx="9" fill="#ffc72c" stroke="#1b1847" strokeWidth="3" />
      <rect x="8" y="14" width="40" height="6" rx="3" fill="#1b1847" />
      <path d="M50 6v22l8-2V8z" fill="#1b1847" />
      <rect x="59" y="7" width="3" height="6" rx="1.5" fill="#fff9e8" />
      <rect x="59" y="21" width="3" height="6" rx="1.5" fill="#fff9e8" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <div className="stripes" aria-hidden="true">
          <span className="seam-bus"><Bus /></span>
        </div>
        <Ticker />
        <OmeterSection />
        <Lines />
        <Builds />
        <Apps />
        <Experience />
        <Work />
        <Systems />
        <Archive />
        <About />
        <Ticker
          className="ticker-big"
          dir={-1}
          speed={30}
          items={["Let's build something", "Oshodi", "Mushin", "Costain", "Ijora", "Ajegunle", "Marina", "CMS", "Obalende", "Hire me, last stop"]}
        />
        <Contact />
      </main>
      <Cursor />
      <Motion />
    </>
  )
}
