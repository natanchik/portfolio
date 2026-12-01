import { createElement } from './dom';

export const aboutMe = createElement('section', {
  className: 'about-me section-shell',
  attributes: { 'aria-labelledby': 'about' },
});

const engineeringHighlights = [
  {
    title: 'EPAM Systems',
    description:
      'Build and enhance enterprise-scale web applications with React, TypeScript, Next.js, micro-frontends, reusable component systems, testing, accessibility, and AI-assisted engineering workflows.',
    label: 'Software engineering',
  },
  {
    title: 'The Rolling Scopes School',
    description:
      'Contribute to the official learning platform through feature development, user experience improvements, testing, and long-term maintenance.',
    label: 'Open source · Education',
  },
  {
    title: 'Code Wizards',
    description:
      'Collaborate on a team-built web application through feature implementation, code reviews, technical discussions, and shared engineering practices.',
    label: 'Product collaboration',
  },
];

aboutMe.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'A little about my work' }),
      createElement('h2', { attributes: { id: 'about' }, textContent: 'Engineering with a community mindset' }),
      createElement('p', {
        className: 'section-intro',
        textContent:
          'I build enterprise web applications with React, TypeScript, and modern frontend architecture. At EPAM Systems, I contribute to scalable products, reusable components, quality, accessibility, and AI-assisted development.',
      }),
      createElement('p', {
        className: 'section-intro',
        textContent:
          'Outside of engineering, I coordinate community activities for The Rolling Scopes across Kazakhstan and Kyrgyzstan, and support developers through mentoring, interviews, speaking, and education.',
      }),
    ],
  }),
  createElement('div', {
    className: 'engineering-grid',
    children: engineeringHighlights.map((item) =>
      createElement('article', {
        className: 'engineering-card reveal',
        children: [
          createElement('span', { className: 'card-kicker', textContent: item.label }),
          createElement('h3', { textContent: item.title }),
          createElement('p', { textContent: item.description }),
        ],
      }),
    ),
  }),
);
