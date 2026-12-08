// Change reasons, directions and the date here, then redeploy.
// Move an entire entry to change its rank (the character follows the entry).
export type Character = 'skiers' | 'dark-haired-duo' | 'brunette-duo' | 'brunette-man' | 'silver-dress';
export type Ranking = { name: string; reason: string; movement: 'up' | 'down'; character: Character };
export const rankings: Ranking[] = [
  { name: 'uoepisteofme', reason: '', movement: 'up', character: 'skiers' },
  { name: 'fruzzsta', reason: '', movement: 'down', character: 'dark-haired-duo' },
  { name: 'spikeybrownpubstompers', reason: '', movement: 'down', character: 'brunette-duo' },
  { name: 'Max Kent', reason: '', movement: 'down', character: 'brunette-man' },
  { name: 'Christine Martin', reason: '', movement: 'down', character: 'silver-dress' },
];

export const LAST_UPDATED = 'Tuesday 8th December (before the ball)';

// Add or remove rows as needed. Dates and names are deliberately blank for now.
export const cleaners: { name: string; date: string }[] = [
  { name: 'Choppo-Hollicks', date: 'Wednesday 9th (morning after the ball' },
  { name: '', date: '' },
  { name: '', date: '' },
];
