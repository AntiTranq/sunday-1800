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

const themes = [
  ['sevkabel newholland berthold', '#ee846a', 'Каток, огоньки, прогулки', 'Если на льду придётся держаться за руки, я тут совершенно ни при чём.'],
  ['hroniki coffee22 camorra', '#78cfab', 'Бары, вино, приглушённый свет', 'Столик в полумраке. Два места рядом. Антону, кстати, повезло.'],
  ['podpisnye solaris mkv', '#86beeb', 'Книги, музыка, разговоры', 'Кажется, вы из тех, кто собирался на часок, а потом в кафе уже ставят стулья на столы.'],
  ['chang slurp tigerlily', '#edbd56', 'Горячий ужин, тепло и уют', 'Я бы взяла два разных блюда. Будет повод придвинуться и попробовать у него.'],
];

const faculties = houses.map(([name, src], id) => {
  const [rooms, color, theme, line] = themes[id];
  return { id, name, src, color, theme, line, rooms: rooms.split(' ') };
});

export function houseOf(venue) {
  return faculties.find(h => h.rooms.includes(venue.id));
}

export function crest(house) {
  return `<img class="crest" src="${house.src}" alt="${house.name}" title="${house.name}">`;
}

// Relative support from all three venues. A five-point match gap halves a vote.
export function distribute(venues, match) {
  const ranked = faculties.map(h => {
    const scores = venues.filter(v => houseOf(v) === h).map(match);
    const weight = scores.reduce((sum, score) => sum + 2 ** ((score - 99) / 5), 0);
    return { ...h, weight, best: Math.max(...scores) };
  }).sort((a,b) => b.weight - a.weight || b.best - a.best);
  const total = ranked.reduce((sum,h) => sum + h.weight, 0);
  // Allocate remaining percentage points by largest remainder.
  for (const h of ranked) {
    h.share = 100 * h.weight / total;
    h.percent = Math.floor(h.share);
  }
  const left = 100 - ranked.reduce((sum,h) => sum + h.percent, 0);
  [...ranked].sort((a,b) => (b.share-b.percent) - (a.share-a.percent))
    .slice(0,left).forEach(h => h.percent++);
  return ranked;
}
