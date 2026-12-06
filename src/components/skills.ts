import { createElement } from './dom';

export const stack = createElement('section', {
  className: 'stack section-shell',
  attributes: { 'aria-labelledby': 'skills' },
});

const skillNames = ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Jest', 'Python', 'Docker', 'AWS'];
const skillsGrid = createElement('div', { className: 'stack__items' });

const createSkillCard = (name: string): HTMLDivElement => {
  const image = createElement('div', {
    className: 'stack__img',
    attributes: { role: 'img', 'aria-label': `${name} icon` },
  });
  const iconName = name === 'Next.js' ? 'Next' : name;
  image.style.backgroundImage = `url('./assets/icons/${iconName}.svg')`;

  return createElement('div', {
    className: 'stack__item',
    children: [image, createElement('p', { textContent: name })],
  });
};

stack.append(
  createElement('div', {
    className: 'section-heading reveal',
    children: [
      createElement('p', { className: 'eyebrow', textContent: 'Tools of the trade' }),
      createElement('h2', { attributes: { id: 'skills' }, textContent: 'My toolkit' }),
      createElement('p', {
        className: 'section-intro',
        textContent: 'Technologies I use to create, test, and ship thoughtful frontend experiences.',
      }),
    ],
  }),
  skillsGrid,
);

skillNames.forEach((name) => {
  skillsGrid.append(createSkillCard(name));
});
