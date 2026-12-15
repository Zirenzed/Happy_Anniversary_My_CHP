// Image registry. To use your own photo, drop a file into src/assets/images/
// with the SAME base name (e.g. hero.jpg, gallery-1.webp). A real photo
// (jpg/jpeg/png/webp) automatically wins over the labeled placeholder .svg.

const found = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default'
});

const rank = (p) => (p.endsWith('.svg') ? 0 : 1);
const byName = {};
for (const [path, url] of Object.entries(found)) {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '');
  if (!byName[name] || rank(path) > byName[name].r) byName[name] = { url, r: rank(path) };
}

export const img = (name) => byName[name]?.url ?? '';
export const isPlaceholder = (name) => !byName[name] || byName[name].r === 0;

// Audio: drop theme.mp3 / .m4a / .ogg / .wav into src/assets/audio/
const audioFiles = import.meta.glob('../assets/audio/theme.{mp3,m4a,ogg,wav}', {
  eager: true,
  query: '?url',
  import: 'default'
});
export const audioUrl = Object.values(audioFiles)[0] ?? null;
