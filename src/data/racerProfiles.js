// ─── All racer profiles (active + departed) ───
// Sourced from Sleeper API career stats across 2024–2026

export const ACTIVE_RACERS = [
  {
    name: 'Connor Johnson',
    character: 'Funky Kong',
    ownerId: '1116491330982637568',
    slug: 'funky-kong',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 61, losses: 41 },
    seasonBreakdown: '2024: 26-16 | 2025: 24-18 | 2026: 11-7',
    totalPoints: '14,111',
    bestFinish: '11-3 (Flower 2024)',
    worstFinish: '5-9 (Mushroom 2024)',
    tagline: 'The Surfer King',
    superlative: 'Best Career Win %',
    bio: 'Funky Kong rides waves and rides winning streaks. The league\'s top career win percentage says it all — Connor makes it look easy.',
    notableMoments: [
      'Posted an 11-3 Flower Cup 2024 record — the best Best Ball performance in league history',
      'Only manager to finish above .500 in every season so far',
      'Led the league in total career points through two seasons',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '10-4', flower: '11-3', star: '5-9' },
      { season: '2025', mushroom: '5-9', flower: '10-4', star: '9-5' },
      { season: '2026', mushroom: '3-3', flower: '5-1', star: '3-3' },
    ],
  },
  {
    name: 'Jamison Thies',
    character: 'Bowser',
    ownerId: '706215196338761728',
    slug: 'bowser',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 56, losses: 46 },
    seasonBreakdown: '2024: 21-21 | 2025: 26-16 | 2026: 9-9',
    totalPoints: '13,949',
    bestFinish: '11-3 (Mushroom 2025)',
    worstFinish: '6-8 (Mushroom 2024)',
    tagline: 'The Final Boss',
    superlative: 'Biggest Year-Over-Year Leap',
    bio: 'Bowser went from perfectly average in 2024 to a 26-16 wrecking ball in 2025. When this fire-breather gets hot, nobody is safe.',
    notableMoments: [
      'Flipped from 21-21 in 2024 to 26-16 in 2025 — biggest single-season improvement',
      'Matched Connor\'s 11-3 with an 11-3 Mushroom Cup 2025',
      'One of only three managers with 45+ career wins',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '6-8', flower: '8-6', star: '7-7' },
      { season: '2025', mushroom: '11-3', flower: '7-7', star: '8-6' },
      { season: '2026', mushroom: '3-3', flower: '2-4', star: '4-2' },
    ],
  },
  {
    name: 'Drew Kahler',
    character: 'Wario',
    ownerId: '463127531231375360',
    slug: 'wario',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 54, losses: 47 },
    seasonBreakdown: '2024: 23-19 | 2025: 23-18 | 2026: 8-10',
    totalPoints: '13,960',
    bestFinish: '10-4 (Mushroom 2025)',
    worstFinish: '6-8 (Star 2024)',
    tagline: 'The Commissioner',
    superlative: 'League Commissioner',
    bio: 'The man who runs the show. Drew built the power-up system, wrote the bylaws, and somehow still finds time to post consistent 23-win seasons. The house always wins.',
    notableMoments: [
      'Designed the entire power-up system and scoring structure',
      'Posted nearly identical records both years: 23-19 and 23-18',
      'Second-highest career point total despite never having an 11-win league',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '8-6', flower: '9-5', star: '6-8' },
      { season: '2025', mushroom: '10-4', flower: '6-8', star: '7-6' },
      { season: '2026', mushroom: '2-4', flower: '2-4', star: '4-2' },
    ],
  },
  {
    name: 'Ben Nutsch',
    character: 'Toad',
    ownerId: '705859646421803008',
    slug: 'toad',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 53, losses: 49 },
    seasonBreakdown: '2024: 23-19 | 2025: 21-21 | 2026: 9-9',
    totalPoints: '13,707',
    bestFinish: '10-4 (Star 2025)',
    worstFinish: '4-10 (Mushroom 2025)',
    tagline: 'The Wildcard',
    superlative: 'Widest Single-Season Spread',
    bio: 'Toad is feast or famine — 10-4 in one league, 4-10 in another, same season. You never know which Ben you\'re getting, and neither does he.',
    notableMoments: [
      'Had the league\'s widest same-season spread in 2025: 10-4 Star vs 4-10 Mushroom',
      'Matched Drew\'s 23-19 in their 2024 debut',
      'Quietly sits in 4th place all-time in career wins',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '8-6', flower: '7-7', star: '8-6' },
      { season: '2025', mushroom: '4-10', flower: '7-7', star: '10-4' },
      { season: '2026', mushroom: '5-1', flower: '3-3', star: '1-5' },
    ],
  },
  {
    name: 'Dan Housekeeper',
    character: 'Dry Bones',
    ownerId: '1119389966993399808',
    slug: 'dry-bones',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 48, losses: 54 },
    seasonBreakdown: '2024: 19-23 | 2025: 24-18 | 2026: 5-13',
    totalPoints: '12,428',
    bestFinish: '9-5 (Star 2025)',
    worstFinish: '5-9 (Flower 2024)',
    tagline: 'The Comeback Skeleton',
    superlative: 'Best Redemption Arc',
    bio: 'Written off after a losing 2024, Dry Bones rattled back to life with a 24-18 revenge tour in 2025. You can\'t kill what\'s already dead.',
    notableMoments: [
      'Came back from 19-23 in 2024 to post 24-18 in 2025',
      'Went from 5-9 Flower Cup to solid across the board in year two',
      'Lowest career point total among winning-record managers — wins ugly',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '7-7', flower: '5-9', star: '7-7' },
      { season: '2025', mushroom: '8-6', flower: '7-7', star: '9-5' },
      { season: '2026', mushroom: '3-3', flower: '1-5', star: '1-5' },
    ],
  },
  {
    name: 'Lance Sovde',
    character: 'Mario',
    ownerId: '704399963739717632',
    slug: 'mario',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 51, losses: 51 },
    seasonBreakdown: '2024: 30-12 | 2025: 13-29 | 2026: 8-10',
    totalPoints: '12,858',
    bestFinish: '11-3 (Mushroom 2024)',
    worstFinish: '2-12 (Star 2025)',
    tagline: 'The Fallen Hero',
    superlative: 'Biggest Fall From Grace',
    bio: 'Mario went 30-12 in 2024 — the single best season in Cup history. Then 13-29 in 2025. The higher they climb, the harder they get blue-shelled.',
    notableMoments: [
      'Posted the best single-season record ever at 30-12 in 2024',
      'Cratered to 2-12 in 2025 Star Cup — tied for worst league record in history',
      'The 17-win swing from 2024 to 2025 is the largest collapse on record',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '11-3', flower: '9-5', star: '10-4' },
      { season: '2025', mushroom: '5-9', flower: '6-8', star: '2-12' },
      { season: '2026', mushroom: '2-4', flower: '4-2', star: '2-4' },
    ],
  },
  {
    name: 'Justin Harris',
    character: 'Luigi',
    ownerId: '854901967166734336',
    slug: 'luigi',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 48, losses: 53 },
    seasonBreakdown: '2024: 20-22 | 2025: 22-19 | 2026: 6-12',
    totalPoints: '13,235',
    bestFinish: '9-4 (Star 2025)',
    worstFinish: '5-9 (Star 2024)',
    tagline: 'Player Two',
    superlative: 'Most Improved Trajectory',
    bio: 'Always in his brother\'s shadow, always quietly climbing. Luigi improved every season and sits right at .500 with room to grow.',
    notableMoments: [
      'Went from 5-9 in Star 2024 to 9-4 in Star 2025 — biggest single-league turnaround',
      'One of only three managers to improve their record year over year',
      'Living proof that Player Two can hang with the best',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '8-6', flower: '7-7', star: '5-9' },
      { season: '2025', mushroom: '6-8', flower: '7-7', star: '9-4' },
      { season: '2026', mushroom: '0-6', flower: '4-2', star: '2-4' },
    ],
  },
  {
    name: 'Demar Amacker',
    character: 'Donkey Kong',
    ownerId: '863922541440425984',
    slug: 'donkey-kong',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 52, losses: 50 },
    seasonBreakdown: '2024: 17-25 | 2025: 24-18 | 2026: 11-7',
    totalPoints: '13,591',
    bestFinish: '10-4 (Flower 2025)',
    worstFinish: '4-10 (Star 2024)',
    tagline: 'The App Builder',
    superlative: 'Cup App Creator',
    bio: 'Built the Fantasy Cup app from scratch and endured a brutal 17-25 debut before bouncing back with a vengeance. DK doesn\'t just barrel through — he builds the course.',
    notableMoments: [
      'Built the entire Mario Kart Fantasy Cup web app',
      'Went from 4-10 Star Cup in 2024 to 10-4 Flower Cup in 2025',
      'Jumped from 17-25 to 24-18 — second-biggest year-over-year improvement',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '6-8', flower: '7-7', star: '4-10' },
      { season: '2025', mushroom: '7-7', flower: '10-4', star: '7-7' },
      { season: '2026', mushroom: '4-2', flower: '4-2', star: '3-3' },
    ],
  },
  {
    name: 'Nick Weinmeister',
    character: 'Yoshi',
    ownerId: '703682735146901504',
    slug: 'yoshi',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 45, losses: 57 },
    seasonBreakdown: '2024: 18-24 | 2025: 21-21 | 2026: 6-12',
    totalPoints: '13,503',
    bestFinish: '9-5 (Flower 2025)',
    worstFinish: '4-10 (Flower 2024)',
    tagline: 'The Egg Layer',
    superlative: 'Highest Points Per Win',
    bio: 'Yoshi keeps laying eggs that haven\'t quite hatched yet. Improved from 18-24 to 21-21, but .500 isn\'t a trophy case — it\'s a participation ribbon.',
    notableMoments: [
      'Went from 4-10 Flower Cup 2024 to 9-5 Flower Cup 2025 — major growth in Best Ball',
      'Has the 4th highest career point total despite a losing record',
      'The gap between his scoring and his wins suggests terrible luck or terrible timing',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '7-7', flower: '4-10', star: '7-7' },
      { season: '2025', mushroom: '6-8', flower: '9-5', star: '6-8' },
      { season: '2026', mushroom: '2-4', flower: '1-5', star: '3-3' },
    ],
  },
  {
    name: 'Jordan Thies',
    character: 'Princess Peach',
    ownerId: '706674136713359360',
    slug: 'princess-peach',
    yearsActive: '2024–present',
    seasonsPlayed: 3,
    status: 'active',
    careerRecord: { wins: 44, losses: 58 },
    seasonBreakdown: '2024: 19-23 | 2025: 17-25 | 2026: 8-10',
    totalPoints: '13,249',
    bestFinish: '8-6 (Star 2024)',
    worstFinish: '5-9 (Mushroom 2024)',
    tagline: 'The Princess in Peril',
    superlative: 'Most Likely to Need a Power-Up',
    bio: 'Peach has been in another castle for two straight seasons. Going from 19-23 to 17-25 is heading the wrong direction on Rainbow Road.',
    notableMoments: [
      'Best league record of 8-6 tells you everything — the ceiling is "okay"',
      'Declined from 19-23 to 17-25 in year two while most managers improved',
      'The Thies family rivalry tilts heavily in Bowser\'s favor (47-37 vs 36-48)',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '5-9', flower: '6-8', star: '8-6' },
      { season: '2025', mushroom: '6-8', flower: '5-9', star: '6-8' },
      { season: '2026', mushroom: '2-4', flower: '1-5', star: '5-1' },
    ],
  },
  {
    name: 'Josh Weinstein',
    character: 'Waluigi',
    ownerId: '862405907403968512',
    slug: 'waluigi',
    yearsActive: '2026–present',
    seasonsPlayed: 1,
    status: 'active',
    careerRecord: { wins: 13, losses: 5 },
    seasonBreakdown: '2026: 13-5',
    totalPoints: '2,434',
    bestFinish: '5-1 (Mushroom & Flower 2026)',
    worstFinish: '3-3 (Star 2026)',
    tagline: 'The New Villain',
    superlative: 'Rookie to Watch',
    bio: 'Waluigi finally got his invite. Replacing Koopa Troopa\'s 29-55 record shouldn\'t be hard, but knowing Waluigi, he\'ll find a way to make it dramatic.',
    notableMoments: [
      'Replaces Jon Dinsdale (Koopa Troopa) and his 34.5% career win rate',
      'First season pending — 2026 will define the Waluigi era',
      'The bar is literally on the floor. Just don\'t go 2-12.',
    ],
    leagueHistory: [
      { season: '2026', mushroom: '5-1', flower: '5-1', star: '3-3' },
    ],
  },
  {
    name: 'Shay Melby',
    character: 'King Boo',
    ownerId: '706673856089223168',
    slug: 'king-boo',
    yearsActive: '2026–present',
    seasonsPlayed: 1,
    status: 'active',
    careerRecord: { wins: 14, losses: 4 },
    seasonBreakdown: '2026: 14-4',
    totalPoints: '2,777',
    bestFinish: '5-1 (Mushroom & Star 2026)',
    worstFinish: '4-2 (Flower 2026)',
    tagline: 'The Ghost Reborn',
    superlative: 'Dark Horse',
    bio: 'King Boo rises from the grave with a new face behind the mask. Shay inherits the ghost crown and Eric\'s 43-41 record to live up to.',
    notableMoments: [
      'Takes over the King Boo mantle from Eric Schwickerath',
      'First season pending — 2026 is the proving ground',
      'Inheriting an above-.500 legacy is a double-edged sword',
    ],
    leagueHistory: [
      { season: '2026', mushroom: '5-1', flower: '4-2', star: '5-1' },
    ],
  },
];

export const DEPARTED_RACERS = [
  {
    name: 'Jon Dinsdale',
    character: 'Koopa Troopa',
    ownerId: '968217113603219456',
    slug: 'koopa-troopa',
    yearsActive: '2024–2025',
    seasonsPlayed: 2,
    status: 'departed',
    careerRecord: { wins: 29, losses: 55 },
    seasonBreakdown: '2024: 16-26 | 2025: 13-29',
    totalPoints: '9,991',
    bestFinish: '7-7 (Mushroom, twice)',
    worstFinish: '2-12 (Star 2025)',
    tagline: 'The Slow Shell',
    superlative: 'DNF',
    replacedBy: { name: 'Josh Weinstein', character: 'Waluigi' },
    bio: 'Retreated into his shell one final time.',
    roast: 'Jon went 29-55 across two seasons. That is a 34.5% win rate. Replacement-level managers in the NFL would get fired faster. Koopa Troopa walked so Waluigi could run — and by walked, we mean slowly. Very, very slowly.',
    legacy: 'Proved that consistency matters — Jon was consistently bad. His 2-12 Star Cup 2025 campaign will be studied as a cautionary tale for generations of Fantasy Cup managers.',
    notableMoments: [
      'Went 2-12 in the 2025 Star Cup — the worst single-league record in Cup history',
      'Managed to go exactly 7-7 in Mushroom Cup both years, the definition of mediocrity',
      'Posted a 3-11 Flower Cup 2024 record then somehow got worse the next year at 4-10',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '7-7', flower: '3-11', star: '6-8' },
      { season: '2025', mushroom: '7-7', flower: '4-10', star: '2-12' },
    ],
  },
  {
    name: 'Eric Schwickerath',
    character: 'King Boo OG',
    ownerId: '704557122054057984',
    slug: 'king-boo-og',
    yearsActive: '2024–2025',
    seasonsPlayed: 2,
    status: 'departed',
    careerRecord: { wins: 43, losses: 41 },
    seasonBreakdown: '2024: 20-22 | 2025: 23-19',
    totalPoints: '11,310',
    bestFinish: '8-6 (Star, twice)',
    worstFinish: '6-8 (Multiple)',
    tagline: 'The Vanishing Act',
    superlative: 'DNF',
    replacedBy: { name: 'Shay Melby', character: 'King Boo' },  // Shay is the current "King Boo"
    bio: 'Vanished like the ghost he always was.',
    roast: 'Eric went 43-41 — a winning record. Let that sink in. King Boo was actually above .500 and still got replaced. Sometimes being mid just is not enough to keep your seat at the table.',
    legacy: 'The only departed member with a winning career record. Eric proved you can win more than you lose and still not be missed. His Star Cup dominance will be remembered. Everything else? Already forgotten.',
    notableMoments: [
      'Went 8-6 in the Star Cup both years — the Auction King who could not translate it elsewhere',
      'Improved from 20-22 to 23-19 in his second season, peaking right before getting replaced',
      'Outscored Jon Dinsdale by 1,319 career points despite them being "in the same tier"',
    ],
    leagueHistory: [
      { season: '2024', mushroom: '6-8', flower: '6-8', star: '8-6' },
      { season: '2025', mushroom: '7-7', flower: '8-6', star: '8-6' },
    ],
  },
];

export const ALL_RACERS = [...ACTIVE_RACERS, ...DEPARTED_RACERS];

// ─── Prior season records (pre-2026, static historical data) ───
// These are the cumulative W/L from 2024-2025 and don't change.
// 2026 records are pulled live from Sleeper to stay current with power-ups.
const PRIOR_SEASON_RECORDS = {
  '1116491330982637568': { wins: 50, losses: 34 },  // Funky Kong (2024: 26-16, 2025: 24-18)
  '706215196338761728':  { wins: 47, losses: 37 },  // Bowser     (2024: 21-21, 2025: 26-16)
  '463127531231375360':  { wins: 46, losses: 37 },  // Wario      (2024: 23-19, 2025: 23-18)
  '705859646421803008':  { wins: 44, losses: 40 },  // Toad       (2024: 23-19, 2025: 21-21)
  '1119389966993399808': { wins: 43, losses: 41 },  // Dry Bones  (2024: 19-23, 2025: 24-18)
  '704399963739717632':  { wins: 43, losses: 41 },  // Mario      (2024: 30-12, 2025: 13-29)
  '854901967166734336':  { wins: 42, losses: 41 },  // Luigi      (2024: 20-22, 2025: 22-19)
  '863922541440425984':  { wins: 41, losses: 43 },  // Donkey Kong(2024: 17-25, 2025: 24-18)
  '703682735146901504':  { wins: 39, losses: 45 },  // Yoshi      (2024: 18-24, 2025: 21-21)
  '706674136713359360':  { wins: 36, losses: 48 },  // Peach      (2024: 19-23, 2025: 17-25)
  '862405907403968512':  { wins: 0,  losses: 0  },  // Waluigi    (2026 rookie)
  '706673856089223168':  { wins: 0,  losses: 0  },  // King Boo   (2026 rookie)
  '968217113603219456':  { wins: 29, losses: 55 },  // Koopa Troopa (departed)
  '704557122054057984':  { wins: 43, losses: 41 },  // King Boo OG (departed)
};

// Compute dynamic career record by combining prior seasons + live Sleeper data
// leaderboard = sleeper.data.leaderboard (from useSleeper hook)
export function getDynamicCareerRecord(ownerId, leaderboard) {
  const prior = PRIOR_SEASON_RECORDS[ownerId] || { wins: 0, losses: 0 };
  if (!leaderboard) return prior;

  // Find this owner's current-season aggregate W/L from leaderboard
  const entry = leaderboard.find(t => t.ownerId === ownerId);
  if (!entry) return prior;

  // Sum wins/losses across all cups for this season
  let seasonWins = 0, seasonLosses = 0;
  if (entry.cups) {
    Object.values(entry.cups).forEach(cup => {
      seasonWins += cup.wins || 0;
      seasonLosses += cup.losses || 0;
    });
  }

  return {
    wins: prior.wins + seasonWins,
    losses: prior.losses + seasonLosses,
  };
}

export function getRacerBySlug(slug) {
  return ALL_RACERS.find(r => r.slug === slug) || null;
}
