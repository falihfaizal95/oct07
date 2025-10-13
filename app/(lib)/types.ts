export type MemoryPhoto = {
  src: string;        // '/assets/…'
  alt: string;
  caption?: string;
  date?: string;      // '2023-05-18'
  location?: string;  // 'Atlanta, GA'
};

export type Milestone = {
  date: string;       // 'YYYY-MM-DD'
  title: string;
  description?: string;
  emoji?: string;     // '🥰'
  photo?: MemoryPhoto;
};

export type YearBlock = {
  yearLabel: string;      // 'Year 1 (2022–2023)'
  summary: string;        // short paragraph
  song?: { label: string; spotifyUrl?: string; audioSrc?: string };
  photos?: MemoryPhoto[];
  milestones?: Milestone[];
  favorites?: string[];   // chips (optional)
};

export type Timeline = {
  couple: { you: string; partner: string; startedOn: string; anniversary: string };
  years: YearBlock[];
  finale: { message: string; quote?: string; surpriseHref?: string };
};
