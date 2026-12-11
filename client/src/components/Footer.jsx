import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© 2026 Sound Stitch Studios</p>
      <nav className="footer-links" aria-label="Help">
        <Link to="/help#faq">FAQ</Link>
        <Link to="/help#shipping">Shipping</Link>
        <Link to="/help#contact">Contact</Link>
        <Link to="/help#privacy">Privacy</Link>
      </nav>
    </footer>
  );
}
