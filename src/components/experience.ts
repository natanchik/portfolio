import { createElement } from './dom';

const experience = createElement('section', {
  className: 'experience section-shell',
  attributes: { id: 'experience', 'aria-labelledby': 'experience-heading' },
});

const createRole = (title: string, details: string[], link?: { label: string; href: string }): HTMLElement =>
  createElement('div', {
    className: 'experience__role',
    children: [
      createElement('h4', { textContent: title }),
      createElement('ul', {
        children: details.map((detail) => createElement('li', { textContent: detail })),
      }),
      ...(link
        ? [
            createElement('a', {
              className: 'experience__link',
              textContent: link.label,
              attributes: { href: link.href },
            }),
          ]
        : []),
    ],
  });

const createEntry = (title: string, meta: string, children: Node[]): HTMLElement =>
  createElement('article', {
    className: 'experience__entry reveal',
    children: [
      createElement('h3', { textContent: title }),
      createElement('p', { className: 'experience__meta', textContent: meta }),
      ...children,
    ],
  });

experience.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: "Where I've worked" }),
      createElement('h2', { attributes: { id: 'experience-heading' }, textContent: 'Experience' }),
    ],
  }),
  createElement('div', {
    className: 'experience__list',
    children: [
      createEntry('EPAM Solutions LLP', 'Remote, Kazakhstan', [
        createRole(
          'Engineer · Jul 2025 – Present',
          [
            'Designed and delivered session renewal across the micro-frontend shell, a BFF and the legacy ASP.NET platform, so students no longer hit avoidable re-logins when moving between new and legacy pages.',
            'Built parts of the redesigned student home page on micro-frontends, now live in pilot schools: course pages, a redesigned daily progress module and live lesson reminders.',
            'Took an AI-assisted grading app for teachers from proof of concept to a production MVP (78 merged PRs).',
            'Built an accessible, customizable student grid for a new teacher workspace: 0 axe violations, Lighthouse accessibility 100.',
          ],
          { label: 'Read the case study', href: '#case-learning-platform' },
        ),
        createRole('Developer · Aug 2024 – Jun 2025', [
          'Worked on a LegalTech platform: a large international monolith with country-specific products and localizations.',
          'Fixed UI accessibility issues to bring the product in line with accessibility regulations.',
          'Made targeted fixes at the right level of the override hierarchy, in UI code and XML-based document templates, so changes reached only the intended country products.',
          'Contributed to server-side rendering, picking up .NET where the work required it.',
        ]),
        createRole('Frontend Developer · Internship · Jun 2024 – Aug 2024', [
          'Worked on a FinTech application for financial decision-making with analytics and simulation.',
          'Fixed bugs of varying complexity, wrote and maintained unit tests, and took part in code reviews.',
        ]),
      ]),
      createEntry('Code Wizards', 'Frontend Developer · Jan 2024 – Jun 2024 · Remote', [
        createRole(
          'Frontend Developer',
          [
            "At an early-stage web studio startup, built the Services section, order and service description modals, and responsive navbar for the studio's website (Next.js, TypeScript) in a team of about 11 developers; the site went live and backed the launch ad campaign.",
            '15 merged pull requests and 21 code reviews.',
          ],
          { label: 'Project details', href: '#project-code-wizards' },
        ),
      ]),
      createEntry('Prachka.Com', 'Frontend Developer, part-time · Nov 2022 – Jan 2024 · Remote', [
        createRole('Frontend Developer', [
          'Developed and maintained internal services and applications for an international laundry network; refactored code for performance and maintainability; reviewed teammates’ code.',
        ]),
      ]),
      createEntry('The Rolling Scopes School', 'Community, education and open source', [
        createRole(
          'Community Coordinator, Kazakhstan & Kyrgyzstan · Oct 2024 – Present',
          ['Coordinate the local community and its learning programs and events.'],
          { label: 'Community impact', href: '#community' },
        ),
        createRole('Educational Mentor · Feb 2024 – Present', [
          'Take on mentees in RS School courses, review code, run mock interviews and help learners prepare for real interviews and work.',
        ]),
        createElement('div', {
          className: 'experience__role',
          children: [
            createElement('h4', { textContent: 'Student · 2023' }),
            createElement('p', {
              className: 'experience__copy',
              children: [
                document.createTextNode('Completed frontend and React courses; final team projects '),
                createElement('a', {
                  textContent: 'eCommerce Application',
                  attributes: { href: '#project-ecommerce' },
                }),
                document.createTextNode(' and '),
                createElement('a', {
                  textContent: 'GraphQL Sandbox',
                  attributes: { href: '#project-graphql' },
                }),
                document.createTextNode('.'),
              ],
            }),
          ],
        }),
      ]),
      createEntry('Before software', 'Civil engineering · 10+ years', [
        createRole('Civil engineer', ['Progressed from estimator to lead engineer and principal specialist.']),
      ]),
    ],
  }),
);

export { experience };
