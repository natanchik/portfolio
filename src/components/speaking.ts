import { createElement } from './dom';

export const speaking = createElement('section', {
  className: 'speaking section-shell',
  attributes: { id: 'speaking', 'aria-labelledby': 'speaking-heading' },
});

const events = [
  {
    type: 'Online community meetup',
    title: 'Algorithms for Technical Interviews',
    eventLinks: [
      { label: 'Event page', url: 'https://wearecommunity.io/events/rs-school-meetup/talks/67164' },
      { label: 'Recording', url: 'https://www.youtube.com/watch?v=4Am6o6lsjqE' },
    ],
    date: 'Nov 2023 · RS School',
    role: 'Speaker',
    description:
      'Practical approaches to interview preparation, with a focus on algorithms, problem solving and interview readiness.',
    impact: ['150+ live attendees', '2,400+ livestream views', '11,000+ recording views'],
  },
  {
    type: 'In-person community meetup',
    title: 'RS Meetup Kazakhstan',
    eventLinks: [{ label: 'Event page', url: 'https://wearecommunity.io/events/rs-meetup-kz' }],
    date: 'Dec 2024 · Almaty',
    role: 'Speaker and co-organizer',
    description:
      'The first large-scale RS community meetup in Kazakhstan, organized by a local team formed through the monthly meetups.',
    impact: ['About 60 in-person attendees'],
  },
  {
    type: 'Open day',
    title: 'RS Open Day 2025',
    eventLinks: [
      { label: 'Talk page', url: 'https://wearecommunity.io/events/rs-open-day-2025q1-kz/talks/84498' },
      { label: 'Event page', url: 'https://wearecommunity.io/events/rs-open-day-2025q1-kz' },
    ],
    date: 'Jan 2025 · Almaty and online',
    role: 'Speaker and co-organizer',
    description:
      'Talk: “Preparing for Success: Tips for Passing Technical Interviews”. The event introduced participants to RS School learning opportunities, community initiatives and career paths.',
    impact: ['20+ in-person attendees', '30+ online participants'],
  },
  {
    type: 'Open day',
    title: 'RS Open Day for Everyone',
    eventLinks: [{ label: 'Event page', url: 'https://wearecommunity.io/events/rs-open-day-2025q4' }],
    date: 'Nov 2025 · Almaty and online',
    role: 'Speaker and co-organizer',
    description: 'A community event on education, collaboration and developer growth.',
    impact: ['20+ in-person attendees', '30+ online participants'],
  },
  {
    type: 'Conference',
    title: 'AWS Community Day Central Asia',
    eventLinks: [],
    date: 'Nov 2023 · Almaty',
    role: 'AWS GameDay participant',
    description: 'A hands-on AWS challenge at the regional AWS community conference.',
    impact: ['4th place with a cross-functional team: DevOps, information security, frontend and AI'],
  },
];

speaking.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Speaking & events' }),
      createElement('h2', { attributes: { id: 'speaking-heading' }, textContent: 'Knowledge is better shared' }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'Talks and community events built around learning, practical skills and connection.',
      }),
    ],
  }),
  createElement('div', {
    className: 'speaking__grid',
    children: events.map((event) =>
      createElement('article', {
        className: 'event-card reveal',
        children: [
          createElement('div', {
            className: 'event-card__meta',
            children: [
              createElement('span', { className: 'card-kicker', textContent: event.type }),
              createElement('span', { className: 'event-card__role', textContent: event.role }),
            ],
          }),
          createElement('h3', { textContent: event.title }),
          createElement('p', { className: 'event-card__date', textContent: event.date }),
          createElement('p', { className: 'event-card__description', textContent: event.description }),
          createElement('ul', {
            className: 'event-card__impact',
            attributes: { 'aria-label': 'Event reach' },
            children: event.impact.map((stat) => createElement('li', { textContent: stat })),
          }),
          createElement('div', {
            className: 'event-card__links',
            children: event.eventLinks.map((link) =>
              createElement('a', {
                className: 'event-card__link',
                textContent: link.label,
                attributes: {
                  href: link.url,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  'aria-label': `${link.label} for ${event.title} (opens in a new tab)`,
                },
              }),
            ),
          }),
        ],
      }),
    ),
  }),
);
