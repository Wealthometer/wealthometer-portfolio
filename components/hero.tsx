import Danfo from "./danfo"
import Roles from "./roles"
import LagosSkyline from "./lagos-skyline"

const NAME = ["Wealth", "Hajoh"]

export default function Hero() {
  return (
    <header id="top" className="hero" data-stop="Home">
      <div className="hero-dots" aria-hidden="true" />
      <LagosSkyline />
      <div className="wrap hero-top">
        <p className="hero-kicker"><span className="hero-kicker-line" aria-hidden="true" />my name is</p>
        <p className="hero-status"><i aria-hidden="true" />Open to freelance &amp; full-time</p>
      </div>

      <h1 className="display hero-name" aria-label="Wealth Hajoh">
        {NAME.map((w) => (
          <span key={w} className="hero-line" aria-hidden="true">
            {Array.from(w).map((c, i) => (
              <span key={i} className="ch">{c}</span>
            ))}
          </span>
        ))}
      </h1>

      <div className="hero-stage">
        <Danfo />
      </div>

      <div className="wrap hero-foot">
        <div className="hero-copy">
          <Roles />
          <p className="hero-lede">
            Backend-heavy full-stack developer in Lagos. I design APIs, write servers in C and Rust, ship Android and
            Windows apps, and built <strong>Ometer, my own programming language</strong>. Scroll down and run it.
          </p>
        </div>
        <div className="hero-actions">
          <a href="#builds" className="btn btn-ink">See what I shipped</a>
          <a href="#apps" className="btn btn-line">Install my apps</a>
          <a href="/Hajoh_Wealth_CV.pdf" download className="btn btn-line">CV</a>
        </div>
        <a href="#ometer" className="hero-scroll" aria-label="Scroll down">
          <span>Scroll to board</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
