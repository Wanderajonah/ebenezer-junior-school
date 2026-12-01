'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

/**
 * School activities band: short intro plus a photo grid. Clicking a photo
 * opens it in the same lightbox used by the gallery.
 */
export default function SchoolActivities({ items }) {
  const [current, setCurrent] = useState(null);

  const close = useCallback(() => setCurrent(null), []);
  const prev = useCallback(() => {
    setCurrent((index) => (index === null ? index : (index - 1 + items.length) % items.length));
  }, [items.length]);
  const next = useCallback(() => {
    setCurrent((index) => (index === null ? index : (index + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (current === null) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') prev();
      if (event.key === 'ArrowRight') next();
    };

    document.addEventListener('keydown', onKey);
    document.body.classList.add('lightbox-locked');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('lightbox-locked');
    };
  }, [current, close, prev, next]);

  const active = current === null ? null : items[current];

  return (
    <section className="section school-activities" id="school-activities" aria-label="School activities">
      <div className="container school-activities__inner">
        <div className="school-activities__copy reveal">
          <span className="eyebrow">School Life</span>
          <h2>School Activities</h2>
          <p>
            Our learners join in school programmes such as tree planting, innovation projects and
            creative activities. These experiences build confidence, teamwork and a real love of
            learning.
          </p>
          <Link className="btn btn--primary school-activities__btn" href="/activities">
            View More <Icon name="arrow-right" />
          </Link>
        </div>

        <div className="school-activities__grid reveal d-1">
          {items.map((item, index) => (
            <figure
              className="school-activities__tile"
              key={item.src}
              role="button"
              tabIndex={0}
              aria-label={`View photo: ${item.alt}`}
              onClick={() => setCurrent(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setCurrent(index);
                }
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="school-activities__zoom" aria-hidden="true">
                <Icon name="zoom-in" />
              </span>
            </figure>
          ))}
        </div>
      </div>

      <div
        className={`lightbox${active ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="School activity photo preview"
        aria-hidden={!active}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="lightbox-inner">
          <button className="lightbox-close" aria-label="Close preview" onClick={close}>
            <Icon name="x" />
          </button>
          <button className="lightbox-prev" aria-label="Previous photo" onClick={prev}>
            <Icon name="chevron-left" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={active?.src ?? null} alt={active?.alt ?? 'Enlarged school activity photo'} />
          <button className="lightbox-next" aria-label="Next photo" onClick={next}>
            <Icon name="chevron-right" />
          </button>
          <div className="lightbox-caption">
            <p>{active?.alt ?? ''}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
