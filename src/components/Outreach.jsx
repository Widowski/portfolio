
const Outreach = () => {
  return (
    <section id="outreach" className="projects-section">
      <p className="section-label">04 / COMMUNITY & OUTREACH</p>
      <h2 className="section-title">Beyond engineering.</h2>

      <p className="muted projects-intro">
        Collaborative projects and educational experiences
        outside my primary engineering work.
      </p>

      <article className="project-card outreach-card">
        <div className="project-top">
          <span className="project-number">01</span>
          <span className="project-category">
            PROJECT IN A BOX · STEM OUTREACH
          </span>
        </div>

        <h3>Arduino Binary Calculator</h3>

        <p className="project-description">
          Collaborated on an Arduino-based binary calculator
          featuring physical button inputs, an OLED display,
          and basic arithmetic operations.
        </p>

        <p className="project-details">
          Helped develop technical workshop documentation
          covering circuit construction, Arduino programming,
          and binary arithmetic. Also contributed to adapting
          the activity for younger students.
        </p>

        <div className="skill-tags project-tags">
          <span>Arduino</span>
          <span>C++</span>
          <span>Embedded Systems</span>
          <span>STEM Education</span>
        </div>
      </article>
    </section>
  )
}

export default Outreach
