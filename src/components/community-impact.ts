import { createElement } from './dom';

export const communityImpact = createElement('section', {
  className: 'community section-shell',
  attributes: { 'aria-labelledby': 'community-impact' },
});

const metrics = [
  { value: 4, suffix: '+', label: 'Speaking events' },
  { value: 150, suffix: '+', label: 'Largest live audience' },
  { value: 2400, suffix: '+', label: 'Livestream views' },
  { value: 11000, suffix: '+', label: 'Recording views' },
  { value: 2, label: 'Countries coordinated' },
];

const roles = [
  {
    icon: '01',
    title: 'Community coordinator',
    description:
      'Coordinate community activities for The Rolling Scopes across Kazakhstan and Kyrgyzstan, supporting local developers, learning programs, and events.',
  },
  {
    icon: '02',
    title: 'Technical interviewer',
    description:
      'Interview frontend engineers on JavaScript, TypeScript, React, asynchronous programming, frontend fundamentals, and problem solving.',
  },
  {
    icon: '03',
    title: 'Mentor & educator',
    description:
      'Support aspiring engineers with mentoring, interview preparation, learning activities, feedback, and technical guidance.',
  },
  {
    icon: '04',
    title: 'Speaker & organizer',
    description:
      'Share practical engineering knowledge and help organize events that connect developers and strengthen the local ecosystem.',
  },
];

communityImpact.append(
  createElement('div', {
    className: 'section-heading section-heading--light reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Beyond the code' }),
      createElement('h2', { attributes: { id: 'community-impact' }, textContent: 'Community impact' }),
      createElement('p', {
        className: 'section-intro',
        textContent:
          'Helping people learn, meet, and grow is part of the work. Here are a few ways that shows up across the region.',
      }),
    ],
  }),
  createElement('div', {
    className: 'community__metrics',
    children: metrics.map((metric) =>
      createElement('div', {
        className: 'metric reveal',
        children: [
          createElement('span', {
            className: 'metric__value',
            textContent: '0',
            attributes: {
              'data-count': String(metric.value),
              'data-suffix': metric.suffix ?? '',
              'aria-label': `${metric.value}${metric.suffix ?? ''}`,
            },
          }),
          createElement('span', { className: 'metric__label', textContent: metric.label }),
        ],
      }),
    ),
  }),
  createElement('div', {
    className: 'community__roles',
    children: roles.map((role) =>
      createElement('article', {
        className: 'community-card reveal',
        children: [
          createElement('span', {
            className: 'community-card__number',
            textContent: role.icon,
            attributes: { 'aria-hidden': 'true' },
          }),
          createElement('h3', { textContent: role.title }),
          createElement('p', { textContent: role.description }),
        ],
      }),
    ),
  }),
);
