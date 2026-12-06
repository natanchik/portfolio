import { openLightbox } from './modal';
import { createElement } from './dom';

type MeetupAlbum = {
  title: string;
  date: string;
  description: string;
  attendeeCount?: string;
  photos: { src: string; alt: string }[];
};

const meetupAlbums: MeetupAlbum[] = [
  {
    title: 'RS Almaty Community Meetups',
    date: 'Monthly',
    description:
      'Recurring offline gatherings that bring together developers, students, mentors, contributors, and community members to exchange experience, discuss technology, and share learning resources.',
    photos: [],
  },
];

export const meetups = createElement('section', {
  className: 'meetups section-shell',
  attributes: { 'aria-labelledby': 'meetups' },
});

const createPhoto = (photo: MeetupAlbum['photos'][number]): HTMLButtonElement => {
  const button = createElement('button', {
    className: 'meetup-gallery__photo',
    attributes: { type: 'button', 'aria-label': `Open photo: ${photo.alt}` },
    children: [
      createElement('img', {
        attributes: { src: photo.src, alt: photo.alt, loading: 'lazy' },
      }),
    ],
  });

  button.addEventListener('click', () => openLightbox(photo.src, photo.alt));
  return button;
};

const createAlbum = (album: MeetupAlbum): HTMLElement => {
  const photoGrid =
    album.photos.length > 0
      ? createElement('div', {
          className: 'meetup-gallery',
          attributes: { 'aria-label': `${album.title} photo gallery` },
          children: album.photos.map(createPhoto),
        })
      : undefined;

  return createElement('article', {
    className: `meetup-album${photoGrid ? '' : ' meetup-album--text-only'} reveal`,
    children: [
      ...(photoGrid ? [photoGrid] : []),
      createElement('div', {
        className: 'meetup-album__content',
        children: [
          createElement('span', { className: 'card-kicker', textContent: album.date }),
          createElement('h3', { textContent: album.title }),
          createElement('p', { textContent: album.description }),
          ...(album.attendeeCount
            ? [createElement('span', { className: 'meetup-album__attendees', textContent: album.attendeeCount })]
            : []),
        ],
      }),
    ],
  });
};

meetups.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'In person, together' }),
      createElement('h2', { attributes: { id: 'meetups' }, textContent: 'RS Almaty meetups' }),
      createElement('p', {
        className: 'section-intro',
        textContent:
          'Monthly offline gatherings make space for developers to exchange experience, learn from one another, and build lasting connections.',
      }),
    ],
  }),
  createElement('div', { className: 'meetups__albums', children: meetupAlbums.map(createAlbum) }),
);
