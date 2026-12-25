import { games } from './games.js';

const make = (tag, className, text = '') =>
  Object.assign(document.createElement(tag), { className, textContent: text });

document.getElementById('hall').append(...games.map((game) => {
  const link = make('a', '');
  link.href = game.url;

  const cabinet = make('span', 'cabinet');
  cabinet.style.backgroundImage = `url(art/cabinet-${game.id}.svg)`;
  const name = make('strong', 'name', game.name);
  name.style.color = game.color;
  const cover = make('img', 'cover');
  Object.assign(cover, { src: `covers/${game.id}.webp`, alt: '', width: 640, height: 480 });
  cabinet.append(name, cover);

  const info = make('span', 'info', game.about);
  info.append(make('span', 'players', game.players));

  link.append(cabinet, info);
  const item = make('li', '');
  item.append(link);
  return item;
}));
