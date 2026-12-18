
const About = () => {
  return (
    <section id="about" className="about-section">
      <p className="section-label">01 / ABOUT ME</p>
      <h2 className="section-title">A little about me.</h2>

      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a Computer Engineering student at the University
            of California, San Diego, graduating in June 2027.
            I'm interested in the systems that connect hardware
            and software, from digital logic and processor
            architecture to embedded applications.
          </p>

          <p>
            Through academic and personal projects, I've worked
            with programming, circuit design, microcontrollers,
            and graphics programming. I enjoy understanding how
            things work at a low level and turning that knowledge
            into functioning systems.
          </p>

          <p>
            I'm currently looking for opportunities to apply my
            engineering skills, learn from experienced engineers,
            and contribute to meaningful technical projects.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span className="detail-label">EDUCATION</span>
            <strong>UC San Diego</strong>
            <p>B.S. Computer Engineering</p>
            <p>Expected June 2027</p>
          </div>

          <div className="detail-card">
            <span className="detail-label">INTERESTS</span>
            <strong>Engineering & Development</strong>
            <p>Embedded Systems</p>
            <p>Digital Design</p>
            <p>Computer Architecture</p>
            <p>Hardware / Software Integration</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
