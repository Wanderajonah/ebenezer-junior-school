'use client';

import { useEffect } from 'react';
import Icon from '@/components/Icon';

/**
 * Global progressive-enhancement behaviour: scroll reveal animations,
 * button ripples and the back-to-top control.
 */
export default function SiteEffects() {
  useEffect(() => {
    document.documentElement.classList.add('js');
  }, []);

  // Reveal-on-scroll, including nodes added later by client components.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    const observe = (root = document) => {
      root.querySelectorAll?.('.reveal:not(.visible)').forEach((el) => observer.observe(el));
    };

    observe();

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          if (node.classList.contains('reveal')) observer.observe(node);
          observe(node);
        });
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  // Gentle parallax on large media as the page scrolls.
  useEffect(() => {
    const media = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!media.length || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      media.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > vh + 160) return;

        const max = parseFloat(el.dataset.parallax) || 24;
        // The image is scaled up 6%, so it can move by at most ~3% of its
        // height before an edge would show.
        const amount = Math.min(max, rect.height * 0.03);
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
        el.style.setProperty('--py', `${(progress * amount).toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Back-to-top visibility.
  useEffect(() => {
    const button = document.getElementById('backToTop');
    const onScroll = () => {
      if (button) button.classList.toggle('show', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Button ripple, delegated so it also works for new buttons.
  useEffect(() => {
    const onClick = (event) => {
      const button = event.target.closest?.('.btn');
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const ink = document.createElement('span');
      ink.className = 'ink';
      const size = Math.max(rect.width, rect.height);
      ink.style.width = `${size}px`;
      ink.style.height = `${size}px`;
      ink.style.left = `${event.clientX - rect.left - size / 2}px`;
      ink.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ink);
      window.setTimeout(() => ink.remove(), 700);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <button
      className="back-to-top"
      id="backToTop"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Icon name="chevron-up" size={22} />
    </button>
  );
}
