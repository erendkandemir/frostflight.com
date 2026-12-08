// Change reasons, directions and the date here, then redeploy.
// Move an entire entry to change its rank (the character follows the entry).
export type Character = 'skiers' | 'dark-haired-duo' | 'brunette-duo' | 'brunette-man' | 'silver-dress';
export type Ranking = { name: string; reason: string; movement: 'up' | 'down'; character: Character };
export const rankings: Ranking[] = [
  { name: 'uoepisteofme', reason: 'toilet brush incident', movement: 'up', character: 'skiers' },
  { name: 'fruzzsta', reason: 'anti-sigma propaganda', movement: 'down', character: 'dark-haired-duo' },
  { name: 'spikeybrownpubstompers', reason: 'fruzzsta puppet', movement: 'down', character: 'brunette-duo' },
  { name: 'Max Kent', reason: 'terrible spotify wrapped', movement: 'down', character: 'brunette-man' },
  { name: 'Christine Martin', reason: 'wont draw for us', movement: 'down', character: 'silver-dress' },
];

export const LAST_UPDATED = '';

// Add or remove rows as needed. Dates and names are deliberately blank for now.
export const cleaners: { name: string; date: string }[] = [
  { name: '', date: '' },
  { name: '', date: '' },
  { name: '', date: '' },
];

export type SigmaMonthTheme = 'pending' | 'dino' | 'celebrity' | 'lightning' | 'tropical';
export type SigmaMonth = {
  month: string;
  year: string;
  theme: SigmaMonthTheme;
  sigma: string;
  reason: string;
  honourableMention: string;
};

// Latest month first. December is intentionally set to pending.
export const sigmaMonths: SigmaMonth[] = [
  { month: 'December', year: '2026', theme: 'pending', sigma: 'Pending', reason: '', honourableMention: '' },
  { month: 'November', year: '2026', theme: 'dino', sigma: 'KLAID', reason: 'had a very active November', honourableMention: 'Jake had a shower' },
  { month: 'October', year: '2026', theme: 'celebrity', sigma: 'FREDDIE', reason: 'lving his best life', honourableMention: 'Eren as a smurf' },
  { month: 'September', year: '2026', theme: 'tropical', sigma: 'SAMI', reason: 'BANNED FROM TP', honourableMention: 'Freddie fell off the roof' },
];
