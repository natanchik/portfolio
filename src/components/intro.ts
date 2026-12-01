import { createElement } from './dom';

export const intro = createElement('section', { className: 'intro', attributes: { 'aria-labelledby': 'intro' } });

const portrait = createElement('div', { className: 'intro__portrait' });
portrait.append(
  createElement('img', {
    className: 'intro__portrait-image',
    attributes: {
      src: './assets/foto.webp',
      alt: 'Natalia Lebedeva',
      width: '420',
      height: '420',
      fetchpriority: 'high',
    },
  }),
);

const githubLink = createElement('a', {
  textContent: 'GitHub · natanchik',
  attributes: { href: 'https://github.com/natanchik', target: '_blank', rel: 'noopener noreferrer' },
});
const linkedInLink = createElement('a', {
  textContent: 'LinkedIn',
  attributes: {
    href: 'https://www.linkedin.com/in/natalia-lebedeva-b0391b293/',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
});
const introContent = createElement('div', {
  className: 'intro__content',
  children: [
    createElement('p', { className: 'eyebrow', textContent: 'Software engineer · Community builder' }),
    createElement('h1', {
      attributes: { id: 'intro' },
      children: [document.createTextNode('Natalia '), createElement('span', { textContent: 'Lebedeva' })],
    }),
    createElement('p', {
      className: 'intro__lead',
      textContent: 'Building software and helping developer communities grow across Kazakhstan and Kyrgyzstan.',
    }),
    createElement('ul', {
      className: 'intro__roles',
      children: ['Software Engineer', 'Community Builder', 'Mentor', 'Speaker'].map((role) =>
        createElement('li', { textContent: role }),
      ),
    }),
    createElement('div', {
      className: 'intro__actions',
      children: [
        createElement('a', {
          className: 'button button--primary',
          textContent: 'View projects',
          attributes: { href: '#projects' },
        }),
        createElement('a', {
          className: 'button button--outline',
          textContent: 'Community impact',
          attributes: { href: '#community-impact' },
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
      children: [createElement('span', { textContent: 'Find me on' }), githubLink, linkedInLink],
    }),
  ],
});

intro.append(introContent, portrait);
