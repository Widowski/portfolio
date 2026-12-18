
const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">
          COMPUTER ENGINEERING @ UC SAN DIEGO
        </p>

        <h1>
          Nathaniel Petersen<span>.</span>
        </h1>

        <h2>
          Building at the intersection of
          <span> hardware and software.</span>
        </h2>

        <p className="hero-description">
          I'm a Computer Engineering student interested in
          embedded systems, digital design, and low-level
          programming. I enjoy turning complex engineering
          concepts into practical, working systems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Projects
          </a>

          <a
            href="https://github.com/Widowski"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            GitHub ↗
          </a>
        </div>

        <p className="hero-location">
          <span>●</span> San Diego, California
        </p>
      </div>
    </section>
  )
}

export default Hero
