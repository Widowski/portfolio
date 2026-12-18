
const projects = [
  {
    number: "01",
    title: "EraNat — Custom 8-bit Microprocessor",
    category: "DIGITAL DESIGN · TEAM PROJECT",
    technologies: [
      "SystemVerilog",
      "Computer Architecture",
      "Quartus",
      "ModelSim"
    ],
    description:
      "Collaboratively designed and implemented a custom 8-bit microprocessor using SystemVerilog, featuring a custom instruction set and a 9-bit instruction format.",
    details:
      "The processor includes an ALU, register file, control logic, memory subsystem, and support for branching and jump instructions.",
    link: "https://github.com/EramRahman2831/microprocessor",
    linkText: "View Project on GitHub ↗"
  },
  {
    number: "02",
    title: "Balboa++ Graphics Project",
    category: "COMPUTER GRAPHICS",
    technologies: ["C++", "Slang", "Rendering", "Shaders"],
    description:
      "Developed a graphics project featuring wireframe rendering, volumetric effects, procedural noise, and animated camera movement.",
    details:
      "Explored rendering techniques and shader-based visual effects.",
    link: "https://github.com/Widowski/balboa-public",
    linkText: "View Project on GitHub ↗"
  },
  {
    number: "03",
    title: "ECE 5 Line-Following Robot",
    category: "EMBEDDED SYSTEMS · TEAM PROJECT",
    technologies: [
      "Arduino",
      "C++",
      "PID Control",
      "Sensors",
      "Motor Control"
    ],
    description:
      "Collaboratively designed and built a line-following robot using photoresistors, motor drivers, and an embedded control system.",
    details:
      "Documented robot prototyping, sensor calibration, PID controller tuning, and performance across multiple competition tracks.",
    link: "https://widowski.github.io/ECE5-Website/",
    linkText: "View Project Website ↗"
  },
  {
    number: "04",
    title: "Arduino Binary Calculator",
    category: "EMBEDDED SYSTEMS · STEM OUTREACH",
    technologies: [
      "Arduino",
      "C++",
      "OLED / I²C",
      "Digital Logic",
      "Embedded Systems"
    ],
    description:
      "Developed an Arduino-based binary calculator with physical button inputs, an OLED display, and support for basic arithmetic operations.",
    details:
      "Created a hands-on workshop and adapted the project into smaller kits for middle school students, introducing circuit construction, Arduino programming, and binary arithmetic."
  }
]

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <p className="section-label">03 / SELECTED WORK</p>
      <h2 className="section-title">Things I've built.</h2>

      <p className="muted projects-intro">
        A selection of engineering and development projects
        spanning hardware, software, and everything in between.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <p className="project-details">
              {project.details}
            </p>

            <div className="skill-tags project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            {project.link ? (
              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkText}
              </a>
            ) : (
              <div className="project-status">
                <span>●</span> Project documentation being prepared
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
