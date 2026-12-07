import { createElement } from './dom';

const highlights = [
  { value: '150+', label: 'merged pull requests', note: 'across 7 repositories since mid-2025' },
  { value: '~360', label: 'code reviews', note: 'across 24 repositories since mid-2025' },
  { value: '100', label: 'Lighthouse accessibility score', note: 'with 0 axe violations on a customizable data grid' },
  { value: '11,000+', label: 'recording views', note: 'of my talk on algorithms for technical interviews' },
];

export const highlightsSection = createElement('section', {
  className: 'highlights',
  attributes: { id: 'highlights', 'aria-labelledby': 'highlights-heading' },
  children: [
    createElement('h2', {
      className: 'visually-hidden',
      attributes: { id: 'highlights-heading' },
      textContent: 'Highlights',
    }),
    createElement('ul', {
      className: 'highlights__list',
      children: highlights.map((highlight) =>
        createElement('li', {
          className: 'highlight',
          children: [
            createElement('span', { className: 'highlight__value', textContent: highlight.value }),
            createElement('span', { className: 'highlight__label', textContent: highlight.label }),
            createElement('span', { className: 'highlight__note', textContent: highlight.note }),
          ],
        }),
      ),
    }),
  ],
});
