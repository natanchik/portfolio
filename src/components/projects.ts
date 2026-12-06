import { createElement } from './dom';

export const projects = createElement('section', {
  className: 'projects section-shell',
  attributes: { 'aria-labelledby': 'projects' },
});

const projectsItems = createElement('div', { className: 'projects__items' });
projects.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Selected work' }),
      createElement('h2', { attributes: { id: 'projects' }, textContent: 'Engineering in action' }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'A few collaborative products and platforms I have helped build and improve.',
      }),
    ],
  }),
  projectsItems,
);

type Project = {
  title: string;
  description: string;
  stack: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
};

const projectList: Project[] = [
  {
    title: 'The Rolling Scopes School',
    description:
      'A learning platform for an international developer education initiative. Contributed to platform improvements, feature development, user experience, testing, and ongoing maintenance.',
    stack: ['React', 'TypeScript', 'FSD', 'Playwright', 'CodeRabbit', 'Jest'],
    image: 'rs-school',
    demoUrl: 'https://rs.school/',
    githubUrl: 'https://github.com/rolling-scopes/site',
  },
  {
    title: 'Code Wizards',
    description:
      'A team-based web application built collaboratively, with contributions to feature implementation, code reviews, and shared engineering practices.',
    stack: ['Next.js', 'TypeScript', 'Pixel Perfect', 'CSS Modules', 'Yandex.Metrica'],
    image: 'code-wizards',
    demoUrl: 'https://code-wizards-site.vercel.app/',
    githubUrl: 'https://github.com/Team-Code-Wizards/frontend',
  },
  {
    title: 'GraphQL Sandbox',
    description: 'An interactive GraphQL workspace built with a modern frontend stack and Firebase.',
    stack: ['Next.js', 'Firebase', 'GraphQL', 'shadcn/ui', 'Tailwind'],
    image: 'graphql',
    demoUrl: 'https://graphi-ql-ten.vercel.app/',
    githubUrl: 'https://github.com/dkon70/graphiql-app',
  },
];

const createProjectLink = (item: Project, label: string, url: string, modifier: string): HTMLAnchorElement =>
  createElement('a', {
    className: `project__link project__link--${modifier}`,
    attributes: {
      href: url,
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': `${label} for ${item.title} (opens in a new tab)`,
    },
    children: [
      document.createTextNode(label),
      createElement('span', {
        textContent: '↗',
        attributes: { 'aria-hidden': 'true' },
      }),
    ],
  });

const createProjectCard = (item: Project): HTMLElement => {
  const imageUrl = `./assets/${item.image}.webp`;
  const image = createElement('img', {
    className: 'projects__img',
    attributes: {
      src: imageUrl,
      alt: `${item.title} website preview`,
      loading: 'lazy',
      width: '800',
      height: '360',
    },
  });
  const visual = createElement('div', {
    className: item.image === 'rs-school' ? 'project__visual project__visual--brand-backdrop' : 'project__visual',
    children: [image],
  });
  if (item.image !== 'rs-school') {
    visual.style.backgroundImage = `url('${imageUrl}')`;
  }

  const stack = createElement('ul', {
    className: 'project__stack',
    attributes: { 'aria-label': `${item.title} technology stack` },
    children: item.stack.map((technology) => createElement('li', { textContent: technology })),
  });

  const actions = createElement('div', {
    className: 'project__actions',
    children: [
      createProjectLink(item, 'Live Demo', item.demoUrl, 'primary'),
      createProjectLink(item, 'GitHub', item.githubUrl, 'secondary'),
    ],
  });

  const content = createElement('div', {
    className: 'project__content',
    children: [
      createElement('h3', { textContent: item.title }),
      createElement('p', { className: 'project__description', textContent: item.description }),
      stack,
      actions,
    ],
  });

  return createElement('article', {
    className: 'project__item reveal',
    children: [visual, content],
  });
};

projectList.forEach((item) => {
  projectsItems.append(createProjectCard(item));
});
