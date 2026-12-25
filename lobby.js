import { games } from './games.js';

const make = (tag, className, text = '') =>
  Object.assign(document.createElement(tag), { className, textContent: text });

document.getElementById('hall').append(...games.map((game) => {
  const cabinet = make('a', 'cabinet');
  cabinet.href = game.url;
  cabinet.style.setProperty('--paint', game.color);

  const screen = make('span', 'screen');
  const cover = make('img', '');
  Object.assign(cover, { src: `covers/${game.id}.webp`, alt: '', width: 640, height: 480 });
  screen.append(cover);

  const panel = make('span', 'panel');
  panel.setAttribute('aria-hidden', 'true');
  panel.append(make('i', 'stick'), make('i', 'key'), make('i', 'key'), make('i', 'key'));

  const front = make('span', 'front');
  front.append(make('span', 'about', game.about), make('span', 'players', game.players));

  cabinet.append(make('strong', 'marquee', game.name), screen, panel, front);
  const item = make('li', '');
  item.append(cabinet);
  return item;
}));
