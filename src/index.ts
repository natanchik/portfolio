import { wrapper } from './components/wrapper';
import { header } from './components/header';
import { intro } from './components/intro';
import { aboutMe } from './components/about-me';
import { highlightsSection } from './components/highlights';
import { experience } from './components/experience';
import { communityImpact } from './components/community-impact';
import { stack } from './components/skills';
import { projects } from './components/projects';
import { speaking } from './components/speaking';
import { timeline } from './components/timeline';
import { contacts } from './components/contacts';
import { footer } from './components/footer';
import './style.scss';

document.body.append(wrapper);
const main = document.createElement('main');
main.append(
  intro,
  aboutMe,
  highlightsSection,
  experience,
  projects,
  speaking,
  communityImpact,
  stack,
  timeline,
  contacts,
);
wrapper.append(header, main, footer);

const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const showElement = (element: HTMLElement): void => {
  element.classList.add('is-visible');
};

if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          showElement(element);
          observer.unobserve(element);
        }
      });
    },
    { threshold: 0.2 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach(showElement);
}

document.documentElement.classList.add('js');
