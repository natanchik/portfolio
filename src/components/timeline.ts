import { createElement } from './dom';

export const timeline = createElement('section', {
  className: 'timeline section-shell',
  attributes: { 'aria-labelledby': 'timeline' },
});

const milestones = [
  {
    date: 'October 2023',
    title: 'Started RS Almaty Community Meetups',
    description:
      'Started recurring offline meetups for The Rolling Scopes in Almaty. These gatherings became the foundation for a growing local developer community and helped establish a core group of active contributors who later organized larger community initiatives, educational programs, and public events across Kazakhstan.',
  },
  {
    date: 'November 2023',
    title: 'Algorithms for Technical Interviews',
    description:
      'Speaker. Reached 150+ live attendees, 2,400+ livestream views, and 11,000+ recording views after publication.',
  },
  {
    date: 'June 2024',
    title: 'Joined EPAM Systems',
    description:
      'Started working as a Software Engineer on enterprise-scale products, contributing to frontend development, architecture, quality engineering practices, and AI-enabled solutions.',
  },
  {
    date: 'Autumn 2024',
    title: 'Community Coordinator',
    description:
      'Became Community Coordinator for The Rolling Scopes in Kazakhstan and Kyrgyzstan, supporting community growth, mentorship programs, educational initiatives, local events, and developer engagement.',
  },
  {
    date: 'December 2024',
    title: 'RS Meetup Kazakhstan #1',
    description:
      'Speaker & co-organizer. The first large-scale Kazakhstan community meetup, organized with a local team formed through recurring community activities since October 2023. Approximately 60 in-person attendees.',
  },
  {
    date: 'January 2025',
    title: 'RS Open Day 2025',
    description:
      'Speaker & co-organizer. A hybrid community event in Almaty with 20+ in-person attendees and 30+ online participants.',
  },
  {
    date: 'November 2025',
    title: 'RS Open Day 2025 for Everyone',
    description:
      'Speaker & co-organizer. A hybrid community event focused on educational opportunities, community engagement, and developer growth, with 20+ in-person attendees and 30+ online participants.',
  },
];

timeline.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'A few milestones' }),
      createElement('h2', {
        attributes: { id: 'timeline' },
        textContent: 'Milestones across engineering and community',
      }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'A dated journey through engineering, community building, speaking, and events.',
      }),
    ],
  }),
  createElement('ol', {
    className: 'timeline__list',
    children: milestones.map((milestone) =>
      createElement('li', {
        className: 'timeline__item reveal',
        children: [
          createElement('span', { className: 'timeline__date', textContent: milestone.date }),
          createElement('div', {
            className: 'timeline__content',
            children: [
              createElement('h3', { textContent: milestone.title }),
              createElement('p', { textContent: milestone.description }),
            ],
          }),
        ],
      }),
    ),
  }),
);
