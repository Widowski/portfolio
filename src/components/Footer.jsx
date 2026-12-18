
const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <p className="section-label">04 / GET IN TOUCH</p>

        <h2>Let's connect.</h2>

        <p>
          Interested in working together or discussing engineering?
          I'd be happy to hear from you.
        </p>

        <a
          className="primary-button"
          href="mailto:njpetersen05@gmail.com"
        >
          Send Me an Email ↗
        </a>

        <div className="footer-links">
          <a
            href="https://github.com/Widowski"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a href="mailto:njpetersen05@gmail.com">
            Email ↗
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Nathaniel Petersen</span>
          <span>Built with React & Vite</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
