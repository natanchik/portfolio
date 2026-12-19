import { createElement } from './dom';

export const header = createElement('header', { className: 'header' });

const wrapper = createElement('div', { className: 'header__wrapper' });
const logo = createElement('a', {
  className: 'header__logo',
  attributes: { href: '#intro', 'aria-label': 'Natalia Lebedeva, home' },
  children: [
    createElement('span', { textContent: 'NL', attributes: { 'aria-hidden': 'true' } }),
    createElement('span', { textContent: 'Natalia Lebedeva' }),
  ],
});

const menu = createElement('nav', {
  className: 'header__menu',
  attributes: { id: 'primary-navigation', 'aria-label': 'Main navigation' },
});
const menuItems = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['speaking', 'Speaking'],
  ['community', 'Community'],
  ['contacts', 'Contact'],
];

menuItems.forEach(([id, label]) => {
  menu.append(
    createElement('a', {
      className: 'header__item',
      textContent: label,
      attributes: { href: `#${id}` },
    }),
  );
});

const menuButton = createElement('button', {
  className: 'header__btn',
  textContent: 'Menu',
  attributes: { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'primary-navigation' },
});
menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
  menu.classList.toggle('active', !isExpanded);
});

menu.addEventListener('click', (event) => {
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link) {
    return;
  }

  const target = document.getElementById(link.hash.slice(1));
  const heading = target?.querySelector<HTMLElement>('h1, h2');
  if (heading) {
    const scrollTarget = target?.querySelector<HTMLElement>('.eyebrow') ?? heading;
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, '', link.hash);
    }
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    scrollTarget.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  }

  menu.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menu.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

header.append(wrapper);
wrapper.append(logo, menuButton, menu);
