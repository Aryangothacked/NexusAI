export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <a href="/" className="footer-logo" aria-label="NexusAI home">
        Nexus<span>AI</span>
      </a>
      <nav aria-label="Footer navigation">
        <ul className="footer-links" role="list">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#social-proof">Customers</a></li>
          <li><a href="#">Documentation</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
        </ul>
      </nav>
      <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)' }}>
        Built for engineers who are tired of glue code.
      </p>
      <p className="footer-copy">
        © {new Date().getFullYear()} NexusAI. All rights reserved.
      </p>
    </footer>
  );
}
