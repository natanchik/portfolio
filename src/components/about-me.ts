import { createElement } from './dom';

export const aboutMe = createElement('section', {
  className: 'about-me section-shell',
  attributes: { id: 'about', 'aria-labelledby': 'about-heading' },
  children: [
    createElement('div', {
      className: 'section-heading reveal',
      children: [
        createElement('p', { className: 'eyebrow', textContent: 'A little about my work' }),
        createElement('h2', {
          attributes: { id: 'about-heading' },
          textContent: 'Engineering with a community mindset',
        }),
        createElement('p', {
          className: 'section-intro',
          textContent:
            'I build enterprise web applications with React, TypeScript, and modern frontend architecture. At EPAM, I contribute to scalable products, reusable components, quality, accessibility, and AI-assisted development.',
        }),
        createElement('p', {
          className: 'section-intro',
          textContent:
            'Outside of engineering, I coordinate community activities for The Rolling Scopes across Kazakhstan and Kyrgyzstan, and support developers through mentoring, interviews, speaking, and education.',
        }),
      ],
    }),
  ],
});
