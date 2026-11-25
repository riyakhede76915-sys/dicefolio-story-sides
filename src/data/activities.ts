/** Additional Experience & Activities — only facts Riya provided. `year: null` = no date given. */
export type Activity = { title: string; detail: string; year: string | null };

export const ACTIVITIES: Activity[] = [
  { title: "Prestige International Film Festival", detail: "Managed marketing.", year: "2022–2023" },
  { title: "Social Media Conclave, DAVV, Indore", detail: "Volunteered.", year: "2022" },
  { title: "News Bulletin", detail: "Hosted a news bulletin.", year: null },
  { title: "Short Film", detail: "Managed art direction.", year: null },
  { title: "Hindi Debate Competition", detail: "Hosted a Hindi debate competition at school.", year: null },
  { title: "Interschool Spell Bee", detail: "Participated in interschool-level Spell Bee competitions.", year: null },
];
