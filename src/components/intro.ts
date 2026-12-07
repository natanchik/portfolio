import { createElement } from './dom';

export const intro = createElement('section', {
  className: 'intro',
  attributes: { id: 'intro', 'aria-labelledby': 'intro-heading' },
});

const portrait = createElement('div', { className: 'intro__portrait' });
portrait.append(
  createElement('img', {
    className: 'intro__portrait-image',
    attributes: {
      src: './assets/foto.webp',
      alt: 'Natalia Lebedeva',
      width: '900',
      height: '773',
      fetchpriority: 'high',
    },
  }),
);

const githubLink = createElement('a', {
  textContent: 'GitHub · natanchik',
  attributes: {
    href: 'https://github.com/natanchik',
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-label': 'GitHub · natanchik (opens in a new tab)',
  },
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
const introContent = createElement('div', {
  className: 'intro__content',
  children: [
    createElement('p', { className: 'eyebrow', textContent: 'Frontend software engineer · Community builder' }),
    createElement('h1', {
      attributes: { id: 'intro-heading' },
      children: [document.createTextNode('Natalia '), createElement('span', { textContent: 'Lebedeva' })],
    }),
    createElement('p', {
      className: 'intro__lead',
      textContent: 'Building software and helping developer communities grow across Kazakhstan and Kyrgyzstan.',
    }),
    createElement('ul', {
      className: 'intro__roles',
      children: ['Frontend Engineer', 'Accessibility', 'Mentor', 'Speaker', 'Community Coordinator'].map((role) =>
        createElement('li', { textContent: role }),
      ),
    }),
    createElement('div', {
      className: 'intro__actions',
      children: [
        createElement('a', {
          className: 'button button--primary',
          textContent: 'View my work',
          attributes: { href: '#projects' },
        }),
        createElement('a', {
          className: 'button button--outline',
          textContent: 'Experience',
          attributes: { href: '#experience' },
        }),
        createElement('a', {
          className: 'button button--text',
          textContent: 'Get in touch',
          attributes: { href: '#contacts' },
        }),
      ],
    }),
    createElement('div', {
      className: 'intro__socials',
      children: [
        createElement('span', { textContent: 'Find me on' }),
        githubLink,
        linkedInLink,
        createElement('a', {
          textContent: 'Email',
          attributes: { href: 'mailto:nataliadaveng@gmail.com' },
        }),
      ],
    }),
  ],
});

intro.append(introContent, portrait);
