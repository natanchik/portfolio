import { createElement } from './dom';

export const communityImpact = createElement('section', {
  className: 'community section-shell',
  attributes: { id: 'community', 'aria-labelledby': 'community-heading' },
});

const metrics = [
  { value: '4', label: 'Speaking events' },
  { value: '150+', label: 'Largest live audience' },
  { value: '2,400+', label: 'Livestream views' },
  { value: '11,000+', label: 'Recording views' },
  { value: '2', label: 'Countries coordinated' },
];

const roles = [
  {
    icon: '01',
    title: 'Community coordinator',
    description:
      'Coordinate The Rolling Scopes community in Kazakhstan and Kyrgyzstan: local events, learning programs and support for learners and mentors.',
  },
  {
    icon: '02',
    title: 'Technical interviewer',
    description:
      'Run mock technical interviews for RS School students on JavaScript, TypeScript, React, asynchronous programming, frontend fundamentals and problem solving, with feedback that prepares them for real interviews.',
  },
  {
    icon: '03',
    title: 'Mentor & educator',
    description:
      'Take on mentees in RS School courses and guide them through their learning path: code review, feedback on code quality and preparation for real interviews and work.',
  },
  {
    icon: '04',
    title: 'Speaker & organizer',
    description: 'Co-organize meetups and open days and speak about technical interviews and career growth.',
  },
];

communityImpact.append(
  createElement('div', {
    className: 'section-heading section-heading--light reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Beyond the code' }),
      createElement('h2', { attributes: { id: 'community-heading' }, textContent: 'Community impact' }),
      createElement('p', {
        className: 'section-intro',
        textContent:
          'Helping people learn, meet and grow is part of the work. Here is how that shows up across Kazakhstan and Kyrgyzstan.',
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
            textContent: metric.value,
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
  createElement('div', {
    className: 'community__meetups reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'In person, together' }),
      createElement('h3', {
        attributes: { id: 'community-impact' },
        textContent: 'Community meetups in Almaty',
      }),
      createElement('p', {
        textContent:
          'Since October 2023, I have organized monthly offline community meetups in Almaty where developers, students and mentors get to know each other, talk and share experience. The core RS team in Kazakhstan formed at these meetups and went on to organize RS Meetup Kazakhstan and RS Open Days.',
      }),
    ],
  }),
);
