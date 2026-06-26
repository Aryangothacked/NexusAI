export default function Nav() {
  return (
    <header>
      <nav className="nav" aria-label="Main navigation">
        <a href="/" className="nav-logo" aria-label="NexusAI home" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <img src="/svgs/arrow-trending-up.svg" alt="" aria-hidden="true" width={18} height={18} style={{filter: 'invert(82%) sepia(60%) saturate(600%) hue-rotate(5deg)'}} />
          Nexus<span>AI</span>
        </a>
        <ul className="nav-links" role="list">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#social-proof">Customers</a></li>
        </ul>
        <a href="#pricing" className="nav-cta" role="button">
          Get Started →
        </a>
      </nav>
    </header>
  );
}
