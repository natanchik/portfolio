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
      details.length === 1
        ? createElement('p', { className: 'experience__copy', textContent: details[0] })
        : createElement('ul', {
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
      createEntry('EPAM Solutions LLP', 'Almaty, Kazakhstan · Hybrid', [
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
            createElement('h4', { textContent: 'Student · 2023 – 2024' }),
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
      createEntry('Code Wizards', 'Frontend Developer · Jan 2024 – Jun 2024 · Remote', [
        createRole(
          'Frontend Developer',
          [
            "Built the service catalog with the ordering flow and the responsive navigation for the studio's marketing website (Next.js, React, TypeScript) in a team of about 11 developers; tightened lead-form validation and took part in code review. The site went live on the studio's domain and backed the launch ad campaign.",
          ],
          { label: 'Project details', href: '#project-code-wizards' },
        ),
      ]),
    ],
  }),
);

export { experience };
