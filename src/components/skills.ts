import { createElement } from './dom';

export const stack = createElement('section', {
  className: 'stack section-shell',
  attributes: { id: 'toolkit', 'aria-labelledby': 'toolkit-heading' },
});

const groups = [
  {
    title: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Next.js',
      'Redux Toolkit',
      'React Query',
      'Webpack Module Federation',
      'Vite',
      'Material UI',
      'HTML',
      'CSS / SCSS',
    ],
  },
  {
    title: 'Testing and accessibility',
    items: ['Jest', 'Vitest', 'React Testing Library', 'Playwright', 'axe', 'Lighthouse', 'NVDA'],
  },
  {
    title: 'APIs and platform',
    items: ['REST', 'GraphQL', 'BFF APIs', 'AWS (S3, CloudFront)', 'Firebase'],
  },
  { title: 'Tools', items: ['Git', 'GitHub', 'GitHub Copilot', 'Jira', 'Figma'] },
  { title: 'Studied in courses', items: ['Node.js and Docker (RS School)', 'Python', 'Deep Learning (MIPT)'] },
];

stack.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Tools of the trade' }),
      createElement('h2', { attributes: { id: 'toolkit-heading' }, textContent: 'My toolkit' }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'Technologies and tools I use to build, test and improve frontend products.',
      }),
    ],
  }),
  createElement('div', {
    className: 'stack__groups',
    children: groups.map((group) =>
      createElement('div', {
        className: `stack__group${group.title === 'Frontend' ? ' stack__group--featured' : ''}`,
        children: [
          createElement('h3', {
            attributes: { id: `toolkit-${group.title.toLowerCase().replace(/[^a-z]+/g, '-')}` },
            textContent: group.title,
          }),
          createElement('ul', {
            className: 'stack__items',
            children: group.items.map((name) => createElement('li', { textContent: name })),
          }),
        ],
      }),
    ),
  }),
);
