
const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      "C", "C++", "Python", "Java",
      "JavaScript", "Verilog / SystemVerilog",
      "GDScript", "Bash"
    ]
  },
  {
    title: "Hardware & Embedded Systems",
    skills: [
      "Embedded Systems", "Microcontrollers",
      "Arduino", "Raspberry Pi", "PCB Design",
      "Digital Electronics", "Circuit Analysis"
    ]
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git", "Linux", "VS Code", "LTSpice",
      "Onshape", "MATLAB", "PowerShell", "Vim"
    ]
  }
]

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <p className="section-label">02 / TECHNICAL SKILLS</p>
      <h2 className="section-title">Tools of the trade.</h2>

      <p className="muted skills-intro">
        Technologies and tools I've worked with through
        coursework, engineering projects, and independent development.
      </p>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
