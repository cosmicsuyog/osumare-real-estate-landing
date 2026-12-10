import './App.css'
import cityscape from './assests/f996d0b61a1f447e69d2501a01940119aa42e5dd.png'
import heroHouse from './assests/Header image.png'
import osumareLogo from './assests/Osumare Logo-01 (2) 4.png'

function App() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Osumare home">
          <img src={osumareLogo} alt="Osumare" />
        </a>

        <a className="contact-link" href="mailto:hello@osumare.in">
          Contact us
        </a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero__grid" aria-hidden="true" />
        <img className="hero__cityscape" src={cityscape} alt="" />

        <div className="hero__content" data-enter>
          <h1 className="hero__title" id="hero-title">
            Elevate <span>Real Estate Success</span> with Osumare&apos;s Digital
            Expertise
          </h1>
          <p className="hero__subtitle">
            Tailored Solutions for Thriving in the Digital Real Estate Landscape
          </p>
          <a className="primary-button" href="mailto:hello@osumare.in">
            Get started
          </a>
        </div>

        <img
          className="hero__house"
          src={heroHouse}
          alt="A house with a We Need Marketing sign"
        />
      </section>
    </main>
  )
}

export default App
