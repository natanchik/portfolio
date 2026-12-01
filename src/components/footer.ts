import { createElement } from './dom';

export const footer = createElement('footer', {
  className: 'footer',
  children: [
    createElement('span', { textContent: `© ${new Date().getFullYear()} Natalia Lebedeva` }),
    createElement('a', { textContent: 'Back to top ↑', attributes: { href: '#intro' } }),
  ],
});
