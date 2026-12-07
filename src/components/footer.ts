import { createElement } from './dom';

export const footer = createElement('footer', {
  className: 'footer',
  children: [
    createElement('span', { textContent: '© 2026 Natalia Lebedeva' }),
    createElement('a', { textContent: 'Back to top ↑', attributes: { href: '#intro' } }),
  ],
});
