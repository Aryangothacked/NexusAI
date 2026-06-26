export default function Hero() {
  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-heading">
      <div className="section-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <p className="hero-eyebrow animate-entry" aria-label="Product category" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <img src="/svgs/search.svg" alt="" aria-hidden="true" width={20} height={20} />
          {"v2.4.1 — now in production"}
        </p>
        <h1 id="hero-heading" className="hero-heading animate-entry-1">
          Stop babysitting your data pipelines.
        </h1>
        <p className="hero-subheading animate-entry-2">
          NexusAI runs the syncs, catches the anomalies, and ships the reports — while your team ships the product.
        </p>
        <div className="hero-cta-group animate-entry-3">
          <a href="#pricing" className="btn-primary" role="button">
            Start Free Trial
          </a>
          <a href="#features" className="btn-secondary" role="button">
            See How It Works
          </a>
        </div>
        <p className="hero-social-proof animate-entry-4">
          Trusted by <strong>2,400+</strong> engineering teams worldwide
        </p>
      </div>
    </section>
  );
}
