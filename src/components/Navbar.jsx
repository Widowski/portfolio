import "../styles/Navbar.css"

const Navbar = () => {
  return (
    
    <nav className="navbar">

      <div>Navbar</div>

      <ul className="nav-links">
        <li><a href="/hero">Hero</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/projects">Projects</a></li>
        <li><a href="/footer">Footer</a></li>
      </ul>
    </nav>
    
  )
}

export default Navbar