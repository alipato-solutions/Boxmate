import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

declare global { interface Window { __motion?: boolean } }

/** Wrap each word of an element's text in masks, keeping inline children (like <em>) intact. */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return [];
  el.dataset.splitDone = '1';
  el.setAttribute('aria-label', el.textContent?.replace(/\s+/g, ' ').trim() || '');
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent || '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          outer.className = 'split-word';
          outer.setAttribute('aria-hidden', 'true');
          const inner = document.createElement('span');
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
          words.push(inner);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(el);
  return words;
}

function typeText(el: HTMLElement, delay: number) {
  const full = el.textContent || '';
  el.style.minHeight = `${el.offsetHeight}px`;
  el.textContent = '';
  const state = { n: 0 };
  return gsap.to(state, {
    n: full.length, duration: Math.max(.35, full.length * .028), delay, ease: 'none',
    onUpdate: () => { el.textContent = full.slice(0, Math.round(state.n)); },
    onComplete: () => { el.textContent = full; },
  });
}

export function initMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.__motion = true;
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;
  const isDesktop = matchMedia('(min-width: 901px)').matches;

  // Smooth scroll, synced with ScrollTrigger; anchor links land under the fixed header.
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: id === '#top' ? 0 : -64 });
      history.replaceState(null, '', id);
    });
  });

  // ---- Hero intro: rails draw, headline lines mask up, copy rises, tracking card types in.
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .from('.hero .rails i', { scaleY: 0, duration: 1.1, stagger: .08, ease: 'power3.inOut' }, 0)
    .from('[data-hero-title] .split-line > span', { yPercent: 110, duration: 1, stagger: .1 }, .2)
    .from('[data-hero-fade]', { y: 24, opacity: 0, duration: .9, stagger: .1 }, .55)
    .from('[data-track]', { y: 30, opacity: 0, duration: .9 }, .85);

  const track = document.querySelector<HTMLElement>('[data-track]');
  if (track) {
    const typed = [...track.querySelectorAll<HTMLElement>('[data-type]')];
    const steps = [...track.querySelectorAll<HTMLElement>('[data-track-step]')];
    const last = steps[steps.length - 1];
    const status = track.querySelector<HTMLElement>('[data-track-status]');
    const bar = track.querySelector<HTMLElement>('[data-track-bar]');
    steps.forEach((s) => s.classList.remove('done'));
    let t = 1.2;
    typed.forEach((el, i) => {
      typeText(el, t);
      const step = el.closest<HTMLElement>('[data-track-step]');
      t += Math.max(.35, (el.textContent || '').length * .028) + .05;
      if (i % 2 === 1 && step && step !== last) gsap.delayedCall(t, () => step.classList.add('done'));
    });
    if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: t - 1.2, delay: 1.2, ease: 'power1.inOut' });
    gsap.delayedCall(t + .6, () => {
      last?.classList.add('done');
      if (status) status.textContent = 'Delivered same day';
      if (bar) gsap.to(bar, { width: '100%', duration: .6, ease: 'expo.out' });
    });
  }

  // Hero photo parallax
  if (isDesktop) {
    gsap.to('[data-parallax]', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // ---- Section headings: words mask up.
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 115, duration: .9, stagger: .045, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });

  // ---- Generic reveals, batched so neighbours stagger.
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'expo.out', overwrite: true }),
  });

  // ---- Count-up on the facts strip (real values are already in the HTML).
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const fmt = el.dataset.format;
    const final = el.textContent;
    const state = { v: 0 };
    gsap.to(state, {
      v: end, duration: 1.6, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => {
        const v = Math.round(state.v);
        el.textContent = fmt === 'time' ? `${String(v).padStart(2, '0')}:00` : fmt === 'slash' ? `${v}/7` : v.toLocaleString('en-US');
      },
      onComplete: () => { el.textContent = final; },
    });
  });

  // ---- Line draw: the How it works track grows with scroll.
  document.querySelectorAll<HTMLElement>('[data-grow]').forEach((el) => {
    gsap.fromTo(el, isDesktop ? { scaleX: 0 } : { scaleY: 0 }, {
      scaleX: 1, scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top 80%', end: isDesktop ? 'top 40%' : 'bottom 60%', scrub: .6 },
    });
  });

  // ---- Line draw: coverage routes sketch out from the hub.
  const routes = [...document.querySelectorAll<SVGPathElement>('[data-route]')];
  routes.forEach((p) => { const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
  if (routes.length) {
    gsap.to(routes, { strokeDashoffset: 0, duration: 1.4, stagger: .12, ease: 'power2.inOut', scrollTrigger: { trigger: '.coverage .map', start: 'top 75%', once: true } });
    gsap.from('.coverage .stop', { scale: 0, transformOrigin: 'center', opacity: 0, duration: .5, stagger: .12, delay: .6, ease: 'back.out(2)', scrollTrigger: { trigger: '.coverage .map', start: 'top 75%', once: true } });
  }

  // ---- Mask transition: the aisle band opens to full width, photo drifts inside.
  const mask = document.querySelector<HTMLElement>('[data-mask]');
  if (mask) {
    gsap.fromTo(mask, { clipPath: isDesktop ? 'inset(0% 22% 0% 22% round 16px)' : 'inset(0% 8% 0% 8% round 16px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'none',
      scrollTrigger: { trigger: mask, start: 'top 90%', end: 'top 25%', scrub: .5 },
    });
    gsap.fromTo('[data-band-img]', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: mask, start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  // Failsafe after motion starts: anything on screen that is still hidden and not animating gets shown.
  const stuck = new WeakMap<Element, number>();
  const sweep = () => {
    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>('[data-reveal], .split-word > span').forEach((el) => {
      const r = el.getBoundingClientRect();
      const hidden = el.matches('[data-reveal]') ? getComputedStyle(el).opacity === '0' : Math.abs(Number(gsap.getProperty(el, 'yPercent'))) > 50;
      if (r.top < vh && r.bottom > 0 && hidden && !gsap.isTweening(el)) {
        const n = (stuck.get(el) || 0) + 1;
        stuck.set(el, n);
        if (n >= 2) gsap.set(el, el.matches('[data-reveal]') ? { opacity: 1, y: 0 } : { yPercent: 0 });
      } else stuck.delete(el);
    });
  };
  window.setInterval(sweep, 1500);

  root.classList.add('motion-ready');
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
