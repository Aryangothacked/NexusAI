'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { FEATURES } from '@/lib/featuresData';

const MOBILE_BREAKPOINT = 768;

export default function BentoFeatures() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoveredBentoIndex = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);

    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      const mobile = e.matches;
      setIsMobile(mobile);
      if (mobile && hoveredBentoIndex.current !== null) {
        setActiveIndex(hoveredBentoIndex.current);
      }
    };

    handleChange(mql);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  const handleBentoEnter = useCallback((index: number) => {
    hoveredBentoIndex.current = index;
    setActiveIndex(index);
  }, []);

  const handleBentoLeave = useCallback(() => {
    hoveredBentoIndex.current = null;
    setActiveIndex(null);
  }, []);

  const handleAccordionToggle = useCallback((index: number) => {
    setActiveIndex(prev => prev === index ? null : index);
  }, []);

  return (
    <section id="features" aria-labelledby="features-heading">
      <div className="section-container">
        <h2 id="features-heading" className="section-heading">
          The unglamorous work, <span className="gradient-text">automated.</span>
        </h2>
        <p className="section-subheading">
          Every feature engineered to eliminate bottlenecks in your data pipeline.
        </p>

        {!isMobile ? (
          // DESKTOP: Bento Grid
          <div className="bento-grid" role="list" aria-label="Platform features">
            {FEATURES.map((feature) => (
              <article
                key={feature.id}
                role="listitem"
                className={`bento-card bento-card--${feature.size} ${activeIndex === feature.id ? 'bento-card--active' : ''}`}
                onMouseEnter={() => handleBentoEnter(feature.id)}
                onMouseLeave={handleBentoLeave}
                onFocus={() => handleBentoEnter(feature.id)}
                onBlur={handleBentoLeave}
                tabIndex={0}
                aria-label={feature.title}
              >
                <img
                  src={feature.icon}
                  alt=""
                  aria-hidden="true"
                  className="bento-card__icon"
                  width={32}
                  height={32}
                />
                <h3 className="bento-card__title">{feature.title}</h3>
                <p className="bento-card__description">{feature.description}</p>
              </article>
            ))}
          </div>
        ) : (
          // MOBILE: Accordion
          <div className="accordion" role="list" aria-label="Platform features">
            {FEATURES.map((feature) => {
              const isOpen = activeIndex === feature.id;
              return (
                <div
                  key={feature.id}
                  role="listitem"
                  className={`accordion-item ${isOpen ? 'accordion-item--open' : ''}`}
                >
                  <button
                    className="accordion-trigger"
                    onClick={() => handleAccordionToggle(feature.id)}
                    aria-expanded={isOpen}
                    aria-controls={`accordion-panel-${feature.id}`}
                    id={`accordion-header-${feature.id}`}
                  >
                    <img
                      src={feature.icon}
                      alt=""
                      aria-hidden="true"
                      className="accordion-trigger__icon"
                      width={32}
                      height={32}
                    />
                    <span className="accordion-trigger__title">{feature.title}</span>
                    <img
                      src="/svgs/chevron-down.svg"
                      alt=""
                      aria-hidden="true"
                      className={`accordion-chevron-img ${isOpen ? 'accordion-chevron-img--open' : ''}`}
                      width={16}
                      height={16}
                    />
                  </button>
                  <div
                    id={`accordion-panel-${feature.id}`}
                    role="region"
                    aria-labelledby={`accordion-header-${feature.id}`}
                    className="accordion-panel"
                    style={{
                      maxHeight: isOpen ? '300px' : '0px',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <p className="accordion-panel__description">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
