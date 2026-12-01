import { createElement } from './dom';

export const lightbox = createElement('dialog', {
  className: 'lightbox',
  attributes: { 'aria-label': 'Photo viewer' },
});

const image = createElement('img', { attributes: { alt: '' } });
const closeButton = createElement('button', {
  className: 'lightbox__close',
  textContent: 'Close',
  attributes: { type: 'button', 'aria-label': 'Close photo viewer' },
});

closeButton.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
lightbox.append(closeButton, image);

export const openLightbox = (src: string, alt: string): void => {
  image.src = src;
  image.alt = alt;
  lightbox.showModal();
};
