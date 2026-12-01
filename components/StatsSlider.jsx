'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Counter from '@/components/Counter';
import Icon from '@/components/Icon';

/**
 * Statistics strip. Four columns on desktop/tablet; on phones it becomes a
 * swipeable, scroll-snapped slider with dots (no arrows).
 */
export default function StatsSlider({ items }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const syncActive = () => {
      const width = track.clientWidth;
      if (!width) return;
      const index = Math.round(track.scrollLeft / width);
      setActive(Math.max(0, Math.min(items.length - 1, index)));
    };

    track.addEventListener('scroll', syncActive, { passive: true });
    window.addEventListener('resize', syncActive);
    syncActive();
    return () => {
      track.removeEventListener('scroll', syncActive);
      window.removeEventListener('resize', syncActive);
    };
  }, [items.length]);

  return (
    <section className="section stats" id="stats" aria-label="School statistics">
      <div className="container stats-slider">
        <div
          className="stats-grid"
          ref={trackRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="School statistics"
        >
          {items.map((stat, index) => (
            <div className={`stat reveal d-${index + 1}`} key={stat.label}>
              <div className="stat-icon"><Icon name={stat.icon} /></div>
              <div className="num"><Counter target={stat.num} suffix={stat.suffix} /></div>
              <div className="label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="stats-dots">
          {items.map((stat, index) => (
            <button
              key={stat.label}
              type="button"
              className={`stats-dot${index === active ? ' is-active' : ''}`}
              aria-label={`Show statistic: ${stat.label}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
