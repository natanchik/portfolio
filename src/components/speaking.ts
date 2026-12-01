import { createElement } from './dom';

export const speaking = createElement('section', {
  className: 'speaking section-shell',
  attributes: { 'aria-labelledby': 'speaking' },
});

const events = [
  {
    type: 'Talk',
    title: 'Algorithms for Technical Interviews',
    eventUrl: 'https://wearecommunity.io/events/rs-school-meetup/talks/67164',
    role: 'Speaker',
    description:
      'Practical approaches to interview preparation, with a focus on algorithms, problem solving, and interview readiness.',
    impact: ['150+ live attendees', '2,400+ livestream views', '11,000+ recording views'],
  },
  {
    type: 'Community meetup',
    title: 'RS Meetup Kazakhstan',
    eventUrl: 'https://wearecommunity.io/events/rs-meetup-kz',
    role: 'Speaker & co-organizer',
    description:
      'A community meetup for knowledge sharing, networking, and strengthening developer connections in Kazakhstan.',
    impact: ['Approximately 60 offline attendees'],
  },
  {
    type: 'Open day',
    title: 'RS Open Day Kazakhstan 2025 Q1',
    eventUrl: 'https://wearecommunity.io/events/rs-open-day-2025q1-kz',
    role: 'Speaker & co-organizer',
    description:
      'Introduced participants to learning opportunities, community initiatives, and career development pathways.',
    impact: ['20+ offline attendees', '30+ online participants'],
  },
  {
    type: 'Open day',
    title: 'RS Open Day 2025 Q4',
    eventUrl: 'https://wearecommunity.io/events/rs-open-day-2025q4',
    role: 'Speaker & co-organizer',
    description:
      'A community event focused on education, collaboration, networking, and engagement in the local developer ecosystem.',
    impact: ['20+ offline attendees', '30+ online participants'],
  },
];

speaking.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Speaking & events' }),
      createElement('h2', { attributes: { id: 'speaking' }, textContent: 'Knowledge is better shared' }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'Talks and community events built around learning, practical skills, and connection.',
      }),
    ],
  }),
  createElement('div', {
    className: 'speaking__grid',
    children: events.map((event) =>
      createElement('article', {
        className: 'event-card reveal',
        children: [
          createElement('span', { className: 'card-kicker', textContent: event.type }),
          createElement('h3', { textContent: event.title }),
          createElement('p', { className: 'event-card__role', textContent: event.role }),
          createElement('p', { className: 'event-card__description', textContent: event.description }),
          createElement('ul', {
            className: 'event-card__impact',
            attributes: { 'aria-label': 'Event reach' },
            children: event.impact.map((stat) => createElement('li', { textContent: stat })),
          }),
          createElement('a', {
            className: 'event-card__link',
            attributes: {
              href: event.eventUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': `View event page for ${event.title} (opens in a new tab)`,
            },
            children: [
              document.createTextNode('View event page'),
              createElement('span', {
                textContent: '↗',
                attributes: { 'aria-hidden': 'true' },
              }),
            ],
          }),
        ],
      }),
    ),
  }),
);
