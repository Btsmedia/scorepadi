/* Leagues shown first, in this order. The id is API-Football's own league id. */
export const LEAGUES = [
  { id: 2, slug: 'champions-league', name: 'Champions League', place: 'Europe', snap: 'ucl' },
  { id: 39, slug: 'premier-league', name: 'Premier League', place: 'England', snap: 'pl' },
  { id: 399, slug: 'npfl', name: 'NPFL', place: 'Nigeria', snap: 'npfl' },
  { id: 140, slug: 'la-liga', name: 'La Liga', place: 'Spain', snap: 'liga' },
  { id: 135, slug: 'serie-a', name: 'Serie A', place: 'Italy', snap: 'seriea' },
  { id: 78, slug: 'bundesliga', name: 'Bundesliga', place: 'Germany' },
  { id: 61, slug: 'ligue-1', name: 'Ligue 1', place: 'France' },
  { id: 3, slug: 'europa-league', name: 'Europa League', place: 'Europe' },
  { id: 848, slug: 'conference-league', name: 'Conference League', place: 'Europe' },
  { id: 12, slug: 'caf-champions-league', name: 'CAF Champions League', place: 'Africa' },
  { id: 20, slug: 'caf-confederation-cup', name: 'CAF Confederation Cup', place: 'Africa' },
  { id: 6, slug: 'afcon', name: 'Africa Cup of Nations', place: 'Africa', cup: true },
  { id: 1, slug: 'world-cup', name: 'World Cup', place: 'World', cup: true },
  { id: 45, slug: 'fa-cup', name: 'FA Cup', place: 'England', cup: true },
  { id: 48, slug: 'league-cup', name: 'League Cup', place: 'England', cup: true },
  { id: 40, slug: 'championship', name: 'Championship', place: 'England' },
  { id: 88, slug: 'eredivisie', name: 'Eredivisie', place: 'Netherlands' },
  { id: 94, slug: 'primeira-liga', name: 'Primeira Liga', place: 'Portugal' },
];
export const RANK = Object.fromEntries(LEAGUES.map((l, i) => [l.id, i]));
export const byId = Object.fromEntries(LEAGUES.map((l) => [l.id, l]));
export const bySlug = Object.fromEntries(LEAGUES.map((l) => [l.slug, l]));
