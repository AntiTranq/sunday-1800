// Small heraldic silhouettes drawn for a 32px banner.
const houses = [
  ['Гриффиндор', '#962c35', '#ffcf77', `
    <path d="M24 7 30 11 38 10 36 17 41 24 35 25 36 32 30 31 24 39 18 31 12 32 13 25 7 24 12 17 10 10 18 11Z"/>
    <path fill="var(--cloth)" d="M14 15 21 16 24 13 27 16 34 15 32 22 30 29 24 33 18 29 16 22Z"/>
    <path d="M16 19 22 21 21 23 18 22ZM32 19 26 21 27 23 30 22ZM19 27 22 24H26L29 27 24 30Z"/>`],
  ['Слизерин', '#185947', '#e3ece1', `
    <path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M30 14C19 5 8 19 23 22S36 36 18 34"/>
    <path d="M25 14 29 10 37 15 36 19 29 19ZM23 32Q14 34 10 27Q11 36 22 36Z"/>
    <circle cx="32" cy="15" r="1.4" fill="var(--cloth)"/>`],
  ['Когтевран', '#254a7b', '#efc39a', `
    <path d="M24 22 21 14 24 11 30 14 26 15 27 20 34 13 42 9 38 17 32 20 40 18 35 24 29 25 36 26 30 30 26 27 30 36 24 33 18 36 22 27 18 30 12 26 19 25 13 24 8 18 16 20 10 17 6 9 14 13Z"/>`],
  ['Пуффендуй', '#e7ac39', '#30201c', `
    <circle cx="13" cy="16" r="5"/><circle cx="35" cy="16" r="5"/>
    <path d="M10 24Q11 9 24 9T38 24L28 34Q24 38 20 34Z"/>
    <path fill="var(--cloth)" d="M22 11H26L29 24 27 30H21L19 24ZM12 19 19 13 14 26ZM36 19 29 13 34 26Z"/>
    <circle cx="17" cy="22" r="1.6" fill="#fff1cd"/><circle cx="31" cy="22" r="1.6" fill="#fff1cd"/>`],
];

export function houseBanners(step) {
  return `<div class="house-banners" aria-hidden="true">${houses.map(([name, cloth, ink, animal], i) => `
    <svg viewBox="0 0 48 56" style="--cloth:${cloth};color:${ink}"
      class="${i === step ? 'current' : i > step ? 'upcoming' : ''}">
      <title>${name}</title>
      <path d="M2 2H46V39L24 54 2 39Z" fill="var(--cloth)" stroke="#d7ad72" stroke-width="1.6"/>
      <path d="M5 5H43V37L24 50 5 37Z" fill="none" stroke="currentColor" opacity=".55"/>
      <g fill="currentColor">${animal}</g>
      <path d="m24 40 2 3-2 3-2-3Z" fill="currentColor"/>
    </svg>`).join('')}</div>`;
}
