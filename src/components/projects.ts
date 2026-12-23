import { createElement } from './dom';

export const projects = createElement('section', {
  className: 'projects section-shell',
  attributes: { id: 'projects', 'aria-labelledby': 'projects-heading' },
});

const projectItems = createElement('div', { className: 'projects__items' });
projects.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Selected work' }),
      createElement('h2', { attributes: { id: 'projects-heading' }, textContent: 'Engineering in action' }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'Projects I’ve worked on — and the impact I made on each.',
      }),
    ],
  }),
  projectItems,
);

type ProjectLink = { label: string; url: string };
type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  contribution: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageWidth?: string;
  imageHeight?: string;
  links: ProjectLink[];
};

const projectList: Project[] = [
  {
    id: 'project-rs-school',
    title: 'RS School website',
    subtitle: 'Open source · live production website, 50+ volunteer contributors · Apr 2024 – Present',
    description:
      'The official website of RS School, a free community-run online school for developers that has been running since 2013. This is where future students find courses and start dates and sign up, and where developers learn how to become mentors. More than 500 volunteer mentors teach at the school, and over 1,500 people have completed its six-month program.',
    contribution: [
      'Core team member: we made architecture and tooling decisions together (Feature-Sliced Design, the move to Next.js, CodeRabbit reviews, Playwright end-to-end tests) and discussed UX; I helped new contributors understand how the project is built and how we work.',
      'One site instead of two: the community site rollingscopes.com and the school site rs.school had confusing navigation, and the school had become the main focus, so we merged them into one site. My part: the reworked school menu (courses in recommended learning order, adaptive layout), the redirect from the old domain, page titles and cleaner URLs.',
      'Built a reusable link component with design-system-style options (size, style, shape, icon) and moved the buttons and links of the whole site onto it (67 files).',
      'Made course status labels (available, upcoming, planned) update automatically from start dates, with unit tests; keep course dates, registration links and mentor information up to date.',
      'Made the photo slider accessible (alt text, list markup, ARIA roles) and added autoplay, swipe, keyboard navigation and an infinite loop.',
      'Lighthouse SEO score of 99/100 as a team effort; my part: moved all images to WebP, removed an unused font, and improved semantic tags and accessible markup.',
      'Now adding an Events section that loads upcoming events from a CDN (open pull request).',
      'One of the top 5 of 50+ contributors by commits; 15 merged pull requests.',
    ],
    stack: ['React', 'TypeScript', 'SCSS', 'Next.js', 'Feature-Sliced Design', 'Playwright', 'CodeRabbit', 'Jest'],
    image: 'rs-school',
    imageAlt: 'RS School website home page',
    imageWidth: '998',
    imageHeight: '479',
    links: [
      { label: 'Live site', url: 'https://rs.school/' },
      { label: 'GitHub', url: 'https://github.com/rolling-scopes/site' },
    ],
  },
  {
    id: 'project-code-wizards',
    title: 'Code Wizards',
    subtitle: 'Web studio website · early-stage startup, team of about 11 developers · Jan – Jun 2024',
    description:
      'A marketing website for a web studio startup where clients could order landing pages, corporate sites and online stores; it went live on the studio’s domain and backed the launch ad campaign.',
    contribution: [
      'Built the Services section with service cards, prices, order and service description modals.',
      'Built a responsive navbar with a mobile side menu and burger menu logic.',
      'Added success and error notifications shared across the app through React context.',
      'Created pixel-perfect responsive layouts for 1440, 1280, 834 and 390 px; fixed cross-browser issues.',
      'Added stricter phone and name validation in all lead forms and accessible labels for icon-only buttons.',
      '15 merged pull requests and 21 code reviews.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'SCSS Modules', 'React Hook Form', 'Yup'],
    image: 'code-wizards',
    imageAlt: 'Code Wizards homepage hero with service badges, a project inquiry form and laptop artwork',
    imageWidth: '1440',
    imageHeight: '610',
    links: [
      { label: 'Live demo', url: 'https://code-wizards-site.vercel.app/' },
      {
        label: 'Archived site (May 2024)',
        url: 'https://web.archive.org/web/20240529174221/https://code-wizards.team/',
      },
      { label: 'GitHub', url: 'https://github.com/Team-Code-Wizards/frontend' },
    ],
  },
  {
    id: 'project-ecommerce',
    title: 'eCommerce Application',
    subtitle: 'RS School team project, 3 developers · Aug – Sep 2023',
    description:
      'An online toy store built on the commercetools platform: registration and login, catalog with filters and sorting, product pages, user profile and shopping cart.',
    contribution: [
      'Set up the toolchain: Webpack development and production builds, TypeScript, ESLint, Prettier, Husky, Jest and the deploy script.',
      'Implemented login and registration with client-side validation, including country-specific postal codes and shipping and billing addresses.',
      'Built user profile features for editing personal data, email and password; adding, editing, deleting and setting default addresses through the commercetools Customer API.',
      'Built shopping cart features: quantities, removal, clearing, promo codes, discounted totals and a live item counter in the header.',
      'Wrote 17 of the project’s 32 unit test files; reviewed 21 of teammates’ 24 pull requests.',
    ],
    stack: ['TypeScript', 'Webpack', 'SCSS', 'Jest', 'REST API', 'commercetools'],
    image: 'e-comm',
    imageAlt: 'eCommerce toy store homepage with a baby-toy discount banner',
    imageWidth: '1600',
    imageHeight: '747',
    links: [{ label: 'GitHub', url: 'https://github.com/kris-vadi/eCommerce-Application' }],
  },
  {
    id: 'project-graphql',
    title: 'GraphQL Sandbox',
    subtitle: 'RS School team project, 3 developers · Dec 2023 – Jan 2024',
    description:
      'A browser-based GraphQL IDE for the Rick and Morty API with a query editor, schema documentation, variables, headers and a JSON response view.',
    contribution: [
      'Implemented Firebase email and password authentication with sign-in and registration forms validated with React Hook Form and Zod.',
      'Added English and Russian localization across the app, with the language choice saved between visits.',
      'Built a GraphQL query formatter with bracket-balance checking.',
      'Wrote tests for authentication, localization and query formatting (Jest, React Testing Library).',
      '6 merged pull requests.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'Firebase', 'Zod', 'Jest'],
    image: 'graphql',
    imageAlt: 'GraphQL Sandbox homepage with API introduction, language toggle and sign-in buttons',
    imageWidth: '1440',
    imageHeight: '550',
    links: [
      { label: 'Demo video', url: 'https://youtu.be/4C0i0UDLRac' },
      { label: 'Live app', url: 'https://graphi-ql-ten.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/dkon70/graphiql-app' },
    ],
  },
];

const caseStudies = [
  {
    title: 'Session renewal across new and legacy pages',
    problem: 'Students moving between new micro-frontend pages and the legacy platform hit avoidable re-logins.',
    work: 'Designed and delivered session renewal across the micro-frontend shell, a BFF and the legacy ASP.NET platform.',
    result: 'Students keep their session when they move between new and legacy pages.',
  },
  {
    title: 'Student home page on micro-frontends',
    work: 'Built course pages (current and all courses, course outline, recordings), a redesigned daily progress module and live lesson reminders with in-page banners and browser notifications, delivered across three codebases with Webpack Module Federation.',
    result: 'The redesigned home page is live in pilot schools.',
  },
  {
    title: 'AI-assisted grading for teachers',
    work: 'Took the app from proof of concept to a production MVP, covering the teacher flow from setting grading criteria to reviewing AI-drafted grades and feedback: grading-criteria setup, file upload and validation, rubric preview for PDF and DOCX.',
    result: 'Production MVP, 78 merged pull requests.',
  },
  {
    title: 'Accessible student grid for a teacher workspace',
    work: 'Built a customizable student grid with screen-reader announcements, focus management and keyboard navigation.',
    result:
      '0 axe violations, Lighthouse accessibility score 100, verified at 200% zoom and 320px reflow, tested with NVDA.',
  },
];

const createExternalLink = (project: Project, link: ProjectLink): HTMLAnchorElement =>
  createElement('a', {
    className: 'project__link',
    textContent: link.label,
    attributes: {
      href: link.url,
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': `${link.label} for ${project.title} (opens in a new tab)`,
    },
  });

const createTags = (title: string, stack: string[]): HTMLUListElement =>
  createElement('ul', {
    className: 'project__stack',
    attributes: { 'aria-label': `${title} technology stack` },
    children: stack.map((technology) => createElement('li', { textContent: technology })),
  });

const caseStudy = createElement('article', {
  className: 'project__item project__item--case-study reveal',
  attributes: { id: 'case-learning-platform' },
  children: [
    createElement('div', {
      className: 'project__content',
      children: [
        createElement('span', {
          className: 'card-kicker',
          textContent: 'EPAM Solutions LLP · client project under NDA · Jul 2025 – Present',
        }),
        createElement('h3', { textContent: 'Digital learning platform' }),
        createElement('p', {
          className: 'project__subtitle',
          textContent: 'A frontend engineering case study',
        }),
        createElement('p', {
          className: 'project__description',
          textContent:
            'A large-scale digital learning platform for schools, moving from a legacy ASP.NET application to micro-frontends. Client and product names are not disclosed.',
        }),
        createElement('div', {
          className: 'case-study__grid',
          children: caseStudies.map((study) =>
            createElement('article', {
              className: 'case-study__item',
              children: [
                createElement('h4', { textContent: study.title }),
                ...(study.problem
                  ? [
                      createElement('p', {
                        children: [
                          createElement('strong', { textContent: 'Problem: ' }),
                          document.createTextNode(study.problem),
                        ],
                      }),
                    ]
                  : []),
                createElement('p', {
                  children: [
                    createElement('strong', { textContent: 'What I did: ' }),
                    document.createTextNode(study.work),
                  ],
                }),
                createElement('p', {
                  children: [
                    createElement('strong', { textContent: 'Result: ' }),
                    document.createTextNode(study.result),
                  ],
                }),
              ],
            }),
          ),
        }),
        createTags('Digital learning platform', [
          'React',
          'TypeScript',
          'Webpack Module Federation',
          'Redux Toolkit',
          'React Query',
          'Material UI',
          'Vite',
          'Jest',
          'Vitest',
          'axe',
        ]),
      ],
    }),
  ],
});

projectItems.append(caseStudy);

projectList.forEach((project) => {
  const imageWidth = project.imageWidth ?? '1200';
  const imageHeight = project.imageHeight ?? '675';
  const image = createElement('img', {
    className: 'projects__img',
    attributes: {
      src: `./assets/${project.image}.webp`,
      alt: project.imageAlt ?? '',
      loading: 'lazy',
      width: imageWidth,
      height: imageHeight,
    },
  });
  const visual = createElement('div', {
    className: 'project__visual',
    children: [image],
  });
  const card = createElement('article', {
    className: 'project__item reveal',
    attributes: { id: project.id },
    children: [
      visual,
      createElement('div', {
        className: 'project__content',
        children: [
          createElement('h3', { textContent: project.title }),
          createElement('p', { className: 'project__subtitle', textContent: project.subtitle }),
          createElement('p', { className: 'project__description', textContent: project.description }),
          createElement('h4', { className: 'project__contribution-title', textContent: 'My contribution' }),
          createElement('ul', {
            className: 'project__contribution',
            children: project.contribution.map((item) => createElement('li', { textContent: item })),
          }),
          createTags(project.title, project.stack),
          createElement('div', {
            className: 'project__actions',
            children: project.links.map((link) => createExternalLink(project, link)),
          }),
        ],
      }),
    ],
  });

  projectItems.append(card);
});
