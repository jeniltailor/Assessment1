import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="footer-logo">JT<span className="footer-dot">.</span></span>
          <p>B.Tech IT Student & Web Developer<br />Uka Tarsadia University</p>
        </div>

        <div className="footer-mid">
          <p className="footer-copy">
            © {year} Jenil Tailor. Crafted with ❤️ and lots of ☕
          </p>
        </div>

        <button className="back-to-top" onClick={scrollTop} title="Back to top">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 15l-6-6-6 6"/>
          </svg>
        </button>
      </div>
    </footer>
  );
}
