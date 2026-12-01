if (location.hostname.endsWith('.github.io') && !document.documentElement.dataset.apiOrigin) {
  const game = new URL('index.html', location.href);
  const code = new URLSearchParams(location.search).get('room');
  if (code) game.searchParams.set('room', code);
  game.hash = code ? 'join' : 'online';
  location.replace(game.href);
} else {
  await import('./rooms.mjs');
}
