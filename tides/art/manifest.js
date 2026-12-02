/* Which illustrated (Tier B) art files exist. Games use these when listed and fall back to code art when not,
   so art can arrive one file at a time without touching game code (ART_DIRECTION.md §1).
   Paths are relative to the art/ folder. Every file here needs a line in CREDITS.md first. */
window.ART_MANIFEST = {
  portraits: {
    // 'pip-neutral': 'crew/pip-neutral.png',
    // 'pip-happy':   'crew/pip-happy.png'
  },
  sprites: {
    // 'hero': { file: 'sprites/hero.png', frame: 32 }   // 3 columns × 4 rows: down, left, right, up
  },
  tiles: null       // 'tiles/islands.png' once a painted tileset exists (same 32 px grid and order as voyage/art.js)
};
