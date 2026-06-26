'use client';
import { useRef, useState } from 'react';
import { computePrice, CURRENCY_META, type Currency, type Cycle, type Tier } from '@/lib/pricingMatrix';

const TIERS: {
  key: Tier;
  name: string;
  description: string;
  features: string[];
  featured?: boolean;
}[] = [
  {
    key: 'starter',
    name: 'Starter',
    description: 'Perfect for individuals and small teams getting started with AI automation.',
    features: ['5 automation workflows', '10K API calls/month', 'Basic analytics dashboard', 'Email support', 'REST API access'],
  },
  {
    key: 'pro',
    name: 'Pro',
    description: 'Designed for growing teams that need advanced automation and integrations.',
    features: ['Unlimited workflows', '500K API calls/month', 'Advanced analytics', 'Priority support', 'Custom integrations', 'GraphQL API'],
    featured: true,
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    description: 'Enterprise-grade infrastructure for large-scale AI operations.',
    features: ['Everything in Pro', 'Unlimited API calls', 'Dedicated infrastructure', '99.99% SLA', '24/7 dedicated support', 'Custom contracts', 'SSO & SAML'],
  },
];

export default function Pricing() {
  const currencyRef = useRef<Currency>('USD');
  const cycleRef = useRef<Cycle>('monthly');
  const priceRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const [activeCurrency, setActiveCurrency] = useState<Currency>('USD');
  const [activeCycle, setActiveCycle] = useState<Cycle>('monthly');

  function refreshPrices(currency: Currency, cycle: Cycle) {
    requestAnimationFrame(() => {
      TIERS.forEach(({ key }) => {
        const el = priceRefs.current[key];
        if (el) el.textContent = computePrice(key, currency, cycle);
      });
    });
  }

  function handleCycle(newCycle: Cycle) {
    cycleRef.current = newCycle;
    setActiveCycle(newCycle);
    refreshPrices(currencyRef.current, newCycle);
  }

  function handleCurrency(e: React.ChangeEvent<HTMLSelectElement>) {
    const newCurrency = e.target.value as Currency;
    currencyRef.current = newCurrency;
    setActiveCurrency(newCurrency);
    refreshPrices(newCurrency, cycleRef.current);
  }

  return (
    <section id="pricing" aria-labelledby="pricing-heading">
      <div className="section-container pricing-section">
        <h2 id="pricing-heading" className="section-heading">
          Pay for what you use. <span className="gradient-text">Nothing else.</span>
        </h2>
        <p className="section-subheading">No hidden fees. Scale as you grow. Cancel anytime.</p>

        <div className="pricing-controls">
          <div className="cycle-toggle" role="group" aria-label="Billing cycle">
            <button
              className={`cycle-btn ${activeCycle === 'monthly' ? 'active' : ''}`}
              onClick={() => handleCycle('monthly')}
              aria-pressed={activeCycle === 'monthly'}
            >
              Monthly
            </button>
            <button
              className={`cycle-btn ${activeCycle === 'annual' ? 'active' : ''}`}
              onClick={() => handleCycle('annual')}
              aria-pressed={activeCycle === 'annual'}
            >
              Annual <span className="discount-badge">Save 20%</span>
            </button>
          </div>

          <select
            id="currency-selector"
            name="currency"
            className="currency-select"
            value={activeCurrency}
            onChange={handleCurrency}
            aria-label="Select currency"
          >
            {(Object.keys(CURRENCY_META) as Currency[]).map(c => (
              <option key={c} value={c}>
                {CURRENCY_META[c].symbol} {c}
              </option>
            ))}
          </select>
        </div>

        <div className="pricing-grid">
          {TIERS.map(({ key, name, description, features, featured }, i) => (
            <article
              key={key}
              className={`pricing-card ${featured ? 'pricing-card--featured' : ''}`}
              style={{ animationDelay: `${i * 100}ms` }}
              aria-label={`${name} plan`}
            >
              <header>
                <p className="pricing-card__tier">{name}</p>
                <p className="pricing-card__description">{description}</p>
              </header>
              <div className="pricing-card__price">
                <span
                  ref={el => { priceRefs.current[key] = el; }}
                  className="price-value"
                  aria-live="polite"
                >
                  {computePrice(key, activeCurrency, activeCycle)}
                </span>
                <span className="price-period">/ mo</span>
              </div>
              <ul className="pricing-card__features" aria-label={`${name} plan features`}>
                {features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <a href="#" className="pricing-card__cta" role="button">
                {key === 'enterprise' ? 'Contact Sales' : 'Get Started →'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
