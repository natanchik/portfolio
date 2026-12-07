import { createElement } from './dom';

export const contacts = createElement('section', {
  className: 'contacts section-shell',
  attributes: { id: 'contacts', 'aria-labelledby': 'contacts-heading' },
});

const telegramLink = createElement('a', {
  textContent: 'Telegram · @natanchik1',
  attributes: {
    href: 'https://t.me/natanchik1',
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-label': 'Telegram · @natanchik1 (opens in a new tab)',
  },
});
const emailLink = createElement('a', {
  textContent: 'Email · nataliadaveng@gmail.com',
  attributes: { href: 'mailto:nataliadaveng@gmail.com' },
});
const linkedInLink = createElement('a', {
  textContent: 'LinkedIn',
  attributes: {
    href: 'https://www.linkedin.com/in/natalia-lebedeva-lng/',
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-label': 'LinkedIn (opens in a new tab)',
  },
});
const githubLink = createElement('a', {
  textContent: 'GitHub · natanchik',
  attributes: {
    href: 'https://github.com/natanchik',
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-label': 'GitHub · natanchik (opens in a new tab)',
  },
});

contacts.append(
  createElement('div', {
    className: 'contact-card reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: "Let's connect" }),
      createElement('h2', { attributes: { id: 'contacts-heading' }, textContent: "Let's talk" }),
      createElement('p', {
        className: 'contact-card__intro',
        textContent: 'Open to conversations about frontend engineering, accessibility, mentoring and speaking.',
      }),
      createElement('div', {
        className: 'contact-card__links',
        children: [emailLink, telegramLink, linkedInLink, githubLink],
      }),
    ],
  }),
);
