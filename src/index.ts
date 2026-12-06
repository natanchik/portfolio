import { wrapper } from './components/wrapper';
import { header } from './components/header';
import { intro } from './components/intro';
import { aboutMe } from './components/about-me';
import { communityImpact } from './components/community-impact';
import { stack } from './components/skills';
import { projects } from './components/projects';
import { speaking } from './components/speaking';
import { meetups } from './components/meetups';
import { timeline } from './components/timeline';
import { contacts } from './components/contacts';
import { lightbox } from './components/modal';
import { footer } from './components/footer';
import './style.scss';

document.body.append(wrapper);
const main = document.createElement('main');
main.append(intro, aboutMe, communityImpact, projects, speaking, meetups, stack, timeline, contacts);
wrapper.append(header, main, lightbox, footer);

const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
const metricElements = document.querySelectorAll<HTMLElement>('[data-count]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const showElement = (element: HTMLElement): void => {
  element.classList.add('is-visible');
};

const setMetricValue = (element: HTMLElement, value: number): void => {
  const suffix = element.dataset.suffix ?? '';
  element.textContent = `${value.toLocaleString('en-US')}${suffix}`;
};

const animateMetric = (element: HTMLElement): void => {
  const target = Number(element.dataset.count);
  if (!Number.isFinite(target)) {
    return;
  }

  if (reducedMotion) {
    setMetricValue(element, target);
    return;
  }

  const duration = 1000;
  const start = performance.now();
  const update = (now: number): void => {
    const progress = Math.min((now - start) / duration, 1);
    setMetricValue(element, Math.round(target * progress));
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
};

if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          showElement(element);
          if (element.hasAttribute('data-count')) {
            animateMetric(element);
          }
          observer.unobserve(element);
        }
      });
    },
    { threshold: 0.2 },
  );

  revealElements.forEach((element) => observer.observe(element));
  metricElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach(showElement);
  metricElements.forEach((element) => {
    const target = Number(element.dataset.count);
    if (Number.isFinite(target)) {
      setMetricValue(element, target);
    }
  });
}

document.documentElement.classList.add('js');
