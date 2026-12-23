import { createElement } from './dom';

export const timeline = createElement('section', {
  className: 'timeline section-shell',
  attributes: { id: 'milestones', 'aria-labelledby': 'milestones-heading' },
});

const milestones = [
  {
    date: 'Oct 2023',
    title: 'Started RS Almaty meetups',
    description: 'Monthly offline meetups that grew into the core of the local RS community.',
  },
  {
    date: 'Nov 2023',
    title: 'Algorithms for Technical Interviews',
    description: '150+ live attendees, 2,400+ livestream views and 11,000+ recording views.',
  },
  {
    date: 'Feb 2024',
    title: 'RS School mentor',
    description: 'Started mentoring and interviewing RS School students.',
  },
  {
    date: 'Aug 2024',
    title: 'Hired by EPAM Solutions',
    description: 'After a summer internship on a real FinTech project.',
  },
  {
    date: 'Oct 2024',
    title: 'Community Coordinator',
    description: 'The Rolling Scopes community in Kazakhstan and Kyrgyzstan.',
  },
  {
    date: 'Dec 2024',
    title: 'RS Meetup Kazakhstan',
    description: 'Speaker and co-organizer, about 60 in-person attendees.',
  },
  {
    date: 'Jan 2025',
    title: 'RS Open Day 2025',
    description: 'Speaker and co-organizer; welcomed 20+ in-person attendees and 30+ online participants.',
  },
  {
    date: 'Nov 2025',
    title: 'RS Open Day for Everyone',
    description: 'Speaker and co-organizer; welcomed 20+ in-person attendees and 30+ online participants.',
  },
];

timeline.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'A few milestones' }),
      createElement('h2', {
        attributes: { id: 'milestones-heading' },
        textContent: 'Milestones across engineering and community',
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
