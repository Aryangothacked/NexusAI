const TESTIMONIALS = [
  {
    quote: "NexusAI cut our data pipeline latency by 80%. It's the infrastructure layer we always needed.",
    author: "Priya Mehta",
    role: "CTO, DataStack Inc.",
    initials: "PM",
  },
  {
    quote: "The no-code builder shipped our first automation in under 20 minutes. Remarkable product.",
    author: "James Thornton",
    role: "Head of Engineering, ScaleOps",
    initials: "JT",
  },
  {
    quote: "Enterprise-grade security out of the box. SOC2 compliance finally feels achievable.",
    author: "Aisha Rahman",
    role: "VP Engineering, SecureBase",
    initials: "AR",
  },
];

const LOGOS = ['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma', 'GitLab'];

export default function SocialProof() {
  return (
    <section id="social-proof" aria-labelledby="social-proof-heading">
      <div className="section-container social-proof-section">
        <p style={{ textAlign: 'center', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
          Trusted by teams at
        </p>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '5rem', opacity: 0.5 }}>
          {LOGOS.map(logo => (
            <span key={logo} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-muted)' }}>
              {logo}
            </span>
          ))}
        </div>

        <h2 id="social-proof-heading" className="section-heading">
          Loved by <span className="gradient-text">engineering teams</span>
        </h2>
        <p className="section-subheading">
          From startups to Fortune 500s — here&apos;s what our customers say.
        </p>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={i}
              className="testimonial-card"
              style={{ animationDelay: `${i * 120}ms` }}
              aria-label={`Testimonial from ${t.author}`}
            >
              <blockquote className="testimonial-quote">&ldquo;{t.quote}&rdquo;</blockquote>
              <footer className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden="true">{t.initials}</div>
                <div>
                  <cite className="testimonial-name">{t.author}</cite>
                  <p className="testimonial-role">{t.role}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
