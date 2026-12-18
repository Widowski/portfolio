
import "../styles/Navbar.css"

const Navbar = () => {
  return (
    <nav className="navbar">
      <a className="nav-logo" href="#hero">Return to top</a>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#outreach">Outreach</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
