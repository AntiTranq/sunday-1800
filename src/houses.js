// Source pages: https://logos-world.net/{gryffindor,slytherin,ravenclaw,hufflepuff}-logo/
import lion from './crests/Gryffindor.png?inline';
import snake from './crests/Slytherin.png?inline';
import eagle from './crests/Ravenclaw.png?inline';
import badger from './crests/Hufflepuff.png?inline';

const houses = [
  ['Гриффиндор', lion],
  ['Слизерин', snake],
  ['Когтевран', eagle],
  ['Пуффендуй', badger],
];

export function houseBanners(step) {
  return `<div class="house-banners" aria-hidden="true">${houses.map(([name, src], i) => `
    <img alt="${name}" src="${src}" class="${i === step ? 'current' : i > step ? 'upcoming' : ''}">
  `).join('')}</div>`;
}
