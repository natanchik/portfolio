import { createElement } from './dom';

export const contacts = createElement('section', {
  className: 'contacts section-shell',
  attributes: { 'aria-labelledby': 'contacts' },
});

const telegramLink = createElement('a', {
  textContent: 'Telegram · @natanchik1',
  attributes: { href: 'https://t.me/natanchik1', target: '_blank', rel: 'noopener noreferrer' },
});
const emailLink = createElement('a', {
  textContent: 'Email · nataliadaveng@gmail.com',
  attributes: { href: 'mailto:nataliadaveng@gmail.com' },
});

contacts.append(
  createElement('div', {
    className: 'contact-card reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Let’s connect' }),
      createElement('h2', { attributes: { id: 'contacts' }, textContent: 'Have a good idea? Let’s talk' }),
      createElement('p', {
        className: 'contact-card__intro',
        textContent: 'Open to conversations about engineering, community, mentoring, and speaking.',
      }),
      createElement('div', {
        className: 'contact-card__links',
        children: [emailLink, telegramLink],
      }),
    ],
  }),
);
