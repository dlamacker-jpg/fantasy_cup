// ─── Weekly Newsletter System ───
// Each newsletter is a structured object rendered by NewsletterPage.
// Sections are rendered in order. Type determines layout.

export const NEWSLETTERS = [
  {
    slug: 'preseason-2026',
    edition: 'Preseason Edition',
    title: 'The Starting Grid',
    subtitle: 'Season 3 is here. New faces. Old rivalries. One cup.',
    date: 'August 2026',
    season: 2026,
    coverEmoji: '🏁',
    sections: [
      {
        type: 'hero',
        title: 'Welcome to Season 3',
        body: `The engines are revving. The trash talk is flowing. And for the third consecutive year, 12 managers will battle across three leagues for Fantasy Cup supremacy.\n\nAfter two seasons of chaos — from Mario's historic 30-12 campaign to his equally historic collapse, from Koopa Troopa's legendary futility to Funky Kong's quiet dominance — we enter 2026 with fresh blood, unfinished business, and a whole lot of scores to settle.`,
      },
      {
        type: 'roster-moves',
        title: 'New Arrivals & Departures',
        arrivals: [
          {
            character: 'Waluigi',
            name: 'Josh Weinstein',
            slug: 'waluigi',
            headline: 'The New Villain',
            blurb: 'Replacing Jon Dinsdale\'s 29-55 Koopa Troopa disaster. The bar is on the floor — just don\'t go 2-12 in any single league and you\'ve already improved.',
          },
          {
            character: 'King Boo',
            name: 'Shay Melby',
            slug: 'king-boo',
            headline: 'The Ghost Reborn',
            blurb: 'Takes the King Boo mantle from Eric Schwickerath. Inheriting a 43-41 record is a double-edged sword — there\'s a legacy to live up to.',
          },
        ],
        departures: [
          {
            character: 'Koopa Troopa',
            name: 'Jon Dinsdale',
            slug: 'koopa-troopa',
            headline: 'The Slow Shell',
            blurb: '29-55 career record (34.5% win rate). Posted a 2-12 Star Cup — the worst single-league record in Cup history. Retreated into his shell one final time.',
          },
          {
            character: 'King Boo OG',
            name: 'Eric Schwickerath',
            slug: 'king-boo-og',
            headline: 'The Vanishing Act',
            blurb: '43-41 career record — the only departed member with a winning record. Proved you can win more than you lose and still not be missed.',
          },
        ],
      },
      {
        type: 'league-preview',
        title: 'The Three Cups',
        leagues: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            format: 'Standard',
            preview: 'The bread-and-butter league. Set your lineup, manage your waivers, and hope your gut calls pan out. Bowser dominated here in 2025 (11-3). Can anyone dethrone The Final Boss?',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            format: 'Best Ball',
            preview: 'No lineup decisions — your best players auto-slot each week. This is where draft skill shines. Funky Kong owns the Best Ball crown (11-3 in 2024). The format that rewards roster depth.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            format: 'Auction',
            preview: 'Budget your dollars. Build your roster. Live with your decisions. The auction format separates the strategists from the gamblers. Toad surprised everyone with a 10-4 run last year.',
          },
        ],
      },
      {
        type: 'power-rankings',
        title: 'Preseason Power Rankings',
        intro: 'Based on career performance, trajectory, and vibes. These will age poorly.',
        rankings: [
          { rank: 1, character: 'Funky Kong', name: 'Connor Johnson', record: '50-34', rationale: 'Best career win percentage in the league. Only manager above .500 in every single season. The standard.' },
          { rank: 2, character: 'Bowser', name: 'Jamison Thies', record: '47-37', rationale: 'Went from 21-21 to 26-16. The biggest year-over-year leap says the arrow is pointing straight up.' },
          { rank: 3, character: 'Wario', name: 'Drew Kahler', record: '46-37', rationale: 'The Commissioner doesn\'t just run the league — he competes in it. Two 23-win seasons of quiet excellence.' },
          { rank: 4, character: 'Toad', name: 'Ben Nutsch', record: '44-40', rationale: 'The wildcard. Can go 10-4 or 4-10 in the same season. If the ceiling shows up, watch out.' },
          { rank: 5, character: 'Dry Bones', name: 'Dan Housekeeper', record: '43-41', rationale: 'The comeback skeleton flipped 19-23 into 24-18. Momentum is real.' },
          { rank: 6, character: 'Mario', name: 'Lance Sovde', record: '43-41', rationale: 'Fell from 30-12 to 13-29. The question isn\'t whether he bounces back — it\'s whether the 2024 version was the fluke.' },
          { rank: 7, character: 'Luigi', name: 'Justin Harris', record: '42-41', rationale: 'Improved every season. The quiet climber. Player Two might finally have his year.' },
          { rank: 8, character: 'Donkey Kong', name: 'Demar Amacker', record: '41-43', rationale: 'Built the app AND jumped from 17-25 to 24-18. DK is trending up and has something to prove.' },
          { rank: 9, character: 'Yoshi', name: 'Nick Weinmeister', record: '39-45', rationale: 'Highest points-per-win suggests bad luck. If the bounces go his way, Yoshi could leap into the top half.' },
          { rank: 10, character: 'Princess Peach', name: 'Jordan Thies', record: '36-48', rationale: 'Going the wrong direction. Dropped from 19-23 to 17-25. The Thies family rivalry is not close.' },
          { rank: 11, character: 'King Boo', name: 'Shay Melby', record: '0-0', rationale: 'Rookie. Inherits a winning legacy but zero track record. The ghost could haunt — or get haunted.' },
          { rank: 12, character: 'Waluigi', name: 'Josh Weinstein', record: '0-0', rationale: 'Rookie. Replacing the worst record in Cup history means expectations are... manageable.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Bold Predictions',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: 'Lance posted the best season ever in 2024. That kind of talent doesn\'t just vanish. He\'ll finish at least 24-18.' },
          { icon: '💀', prediction: 'A rookie finishes top 6 in total Cup points', detail: 'Whether it\'s Waluigi or King Boo, one of the newcomers is going to surprise people.' },
          { icon: '🏆', prediction: 'Bowser three-peats an 11-3 league', detail: 'Jameson has the trajectory and the talent. He\'ll post at least one dominant league record again.' },
          { icon: '😤', prediction: 'The Thies family lead flips', detail: 'Jordan (36-48) has been getting smoked by Jameson (47-37). This is the year Peach closes the gap.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: 'Demar went from 17-25 to 24-18. Year three is where the leap becomes a landing.' },
          { icon: '👻', prediction: 'King Boo outperforms King Boo OG\'s pace', detail: 'Shay beats Eric\'s first-season 20-22 record. The ghost gets an upgrade.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Storylines to Watch',
        items: [
          { emoji: '📉', icon: '/icons/downtrend.svg', title: 'The Mario Redemption Arc', body: 'Can Lance recover from the biggest single-season collapse in Cup history? Going 30-12 to 13-29 is the kind of fall that either breaks you or fuels the comeback tour of a lifetime.' },
          { emoji: '👊', icon: '/icons/punch.svg', title: 'Thies vs. Thies', body: 'Bowser leads Peach 47-37 to 36-48. That\'s an 11-game gap between brothers. Family dinners must be fun.' },
          { emoji: '🆕', icon: '/icons/new.svg', title: 'Rookie Watch', body: 'Waluigi (Josh) and King Boo (Shay) enter the league as complete unknowns. Will fresh eyes and no bad habits be an advantage? Or will the veterans eat them alive?' },
          { emoji: '🦍', icon: '/icons/gorilla.svg', title: 'The App Builder\'s Revenge', body: 'Demar built the whole Fantasy Cup platform and went 17-25 in year one. After a 24-18 bounce back, year three is about proving he belongs in the top tier.' },
          { emoji: '🏄', icon: '/icons/surf.svg', title: 'Can Anyone Catch Funky Kong?', body: 'Connor\'s 50-34 career record sets the pace. He\'s never had a losing season. At what point do we just call him the GOAT?' },
        ],
      },
      {
        type: 'closing',
        title: 'See You on the Track',
        body: 'Drafts are coming. Power-ups are loading. The 2026 Fantasy Cup season is about to begin.\n\nStay tuned for Week 1 — the first weekly newsletter drops after the opening matchups.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  // ─── Week 1 ───
  {
    slug: 'week-1-2026',
    edition: 'Week 1 Recap',
    title: 'Opening Day Chaos',
    subtitle: 'Princess Peach goes 3-0. Toad goes 0-3. The preseason rankings are already trash.',
    date: 'September 2026',
    season: 2026,
    coverEmoji: '🏎️',
    sections: [
      {
        type: 'hero',
        title: 'Week 1 Is in the Books',
        body: `One week in and the preseason power rankings are already catching strays. Princess Peach — ranked 10th — opened the season 3-0 with 495.16 combined points. Toad — ranked 4th — went 0-3 with 413.52.\n\nFunky Kong dropped the week's highest single score (192.48 in the Flower Cup), and Luigi turned in an 81.92 stinker in the Star Cup. Welcome to the Fantasy Cup, where nothing makes sense and your preseason predictions are a liability.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 1 Results',
        intro: 'All scores from the opening week across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Dry Bones', winScore: '177.16', loser: 'Toad', loseScore: '154.34' },
              { winner: 'Funky Kong', winScore: '161.36', loser: 'Donkey Kong', loseScore: '132.46' },
              { winner: 'King Boo', winScore: '169.80', loser: 'Waluigi', loseScore: '127.86' },
              { winner: 'Yoshi', winScore: '130.52', loser: 'Bowser', loseScore: '107.32' },
              { winner: 'Mario', winScore: '113.16', loser: 'Luigi', loseScore: '99.56' },
              { winner: 'Princess Peach', winScore: '160.70', loser: 'Wario', loseScore: '136.50' },
            ],
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Luigi', winScore: '165.22', loser: 'Toad', loseScore: '119.46' },
              { winner: 'Donkey Kong', winScore: '159.20', loser: 'Yoshi', loseScore: '100.82' },
              { winner: 'Funky Kong', winScore: '192.48', loser: 'King Boo', loseScore: '169.06' },
              { winner: 'Mario', winScore: '153.90', loser: 'Wario', loseScore: '152.96' },
              { winner: 'Princess Peach', winScore: '171.36', loser: 'Waluigi', loseScore: '154.76' },
              { winner: 'Bowser', winScore: '165.06', loser: 'Dry Bones', loseScore: '124.40' },
            ],
            note: 'Mario beat Wario by 0.94 — the tightest margin of the week.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Donkey Kong', winScore: '154.96', loser: 'Bowser', loseScore: '113.66' },
              { winner: 'Waluigi', winScore: '133.06', loser: 'Luigi', loseScore: '81.92' },
              { winner: 'Yoshi', winScore: '164.54', loser: 'Mario', loseScore: '133.86' },
              { winner: 'King Boo', winScore: '140.30', loser: 'Dry Bones', loseScore: '119.40' },
              { winner: 'Princess Peach', winScore: '163.10', loser: 'Toad', loseScore: '139.72' },
              { winner: 'Wario', winScore: '161.16', loser: 'Funky Kong', loseScore: '94.20' },
            ],
            note: 'Luigi\'s 81.92 is the lowest score of the week. Funky Kong\'s 94.20 wasn\'t far behind.',
          },
        ],
        topScorer: {
          character: 'Funky Kong',
          points: '192.48',
          context: 'Flower Cup — highest single score of Week 1 across all leagues',
        },
      },
      {
        type: 'power-rankings',
        title: 'Week 1 Power Rankings',
        intro: 'One week of data. Overreacting accordingly.',
        rankings: [
          { rank: 1, character: 'Princess Peach', name: 'Jordan Thies', record: '3-0', rationale: 'Went from preseason #10 to the only 3-0 start. 495.16 combined points. The Thies family gap is closing fast.' },
          { rank: 2, character: 'Funky Kong', name: 'Connor Johnson', record: '2-1', rationale: 'Posted the week\'s highest single score (192.48) but fell to Wario in the Star Cup. Still elite.' },
          { rank: 3, character: 'King Boo', name: 'Shay Melby', record: '2-1', rationale: 'Rookie goes 2-1 with 479.16 total points. The ghost is not messing around.' },
          { rank: 4, character: 'Donkey Kong', name: 'Demar Amacker', record: '2-1', rationale: 'Strong opener at 446.62 combined. The DK train keeps rolling.' },
          { rank: 5, character: 'Wario', name: 'Drew Kahler', record: '1-2', rationale: 'Record doesn\'t tell the story. Lost to Peach and Mario by razor-thin margins. 450.62 total is solid.' },
          { rank: 6, character: 'Mario', name: 'Lance Sovde', record: '2-1', rationale: 'The redemption arc is alive. Beat Wario by less than a point. Needs more consistency.' },
          { rank: 7, character: 'Bowser', name: 'Jamison Thies', record: '1-2', rationale: 'The preseason #2 stumbles out of the gate. 385.98 total is underwhelming for The Final Boss.' },
          { rank: 8, character: 'Yoshi', name: 'Nick Weinmeister', record: '2-1', rationale: 'Quiet 2-1 start. Not flashy, but Yoshi rarely is.' },
          { rank: 9, character: 'Dry Bones', name: 'Dan Housekeeper', record: '1-2', rationale: 'Huge Mushroom Cup win (177.16) but dropped the other two. Inconsistent skeleton energy.' },
          { rank: 10, character: 'Waluigi', name: 'Josh Weinstein', record: '1-2', rationale: 'Rookie got a Star Cup win. 415.68 total isn\'t bad. Building.' },
          { rank: 11, character: 'Luigi', name: 'Justin Harris', record: '1-2', rationale: 'The 81.92 Star Cup dud is hard to overlook. Flower Cup win (165.22) provides hope.' },
          { rank: 12, character: 'Toad', name: 'Ben Nutsch', record: '0-3', rationale: 'Preseason #4 goes winless. 413.52 points isn\'t terrible — just unlucky matchups? Or a real problem?' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 1 Storylines',
        items: [
          { emoji: '👑', title: 'The Peach Uprising', body: 'Jordan Thies was ranked dead last among veterans. She responded with the only 3-0 week in the league. 495.16 total points — the highest combined output of any manager. The Thies family rivalry has a new chapter.' },
          { emoji: '🍄', title: 'Toad\'s Nightmare Start', body: 'Ben Nutsch was a top-4 preseason pick and opened 0-3. His 413.52 points would\'ve beaten several opponents — he just drew the wrong ones. Is it bad luck or bad omen?' },
          { emoji: '👻', title: 'Rookie Boo Means Business', body: 'King Boo (Shay Melby) went 2-1 with 479.16 combined. For a first-timer, that\'s an impressive debut. The ghost is here to compete, not just participate.' },
          { emoji: '🔥', title: 'Funky Kong: Still That Guy', body: 'Connor\'s 192.48 Flower Cup score was the highest of any manager in any league this week. Even his "bad" week (94.20 in Star Cup) shows the range. The GOAT conversation continues.' },
          { emoji: '😬', title: 'Luigi\'s 81.92 Stinker', body: 'Justin Harris posted the week\'s lowest score in the Star Cup. To his credit, his 165.22 Flower Cup win was excellent. The gap between his best and worst is a full 83 points.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Week 1 Predictions Check-In',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: 'Started 2-1. On pace at 28-14. Early returns say the redemption arc is real — but it\'s one week.' },
          { icon: '💀', prediction: 'A rookie finishes top 6 in Cup points', detail: 'King Boo is 2-1 and looking sharp. Waluigi at 1-2 is still finding footing. Verdict: alive.' },
          { icon: '🏆', prediction: 'Bowser three-peats an 11-3 league', detail: 'Started 1-2. Not great, Bob. The Final Boss needs a bounce-back week.' },
          { icon: '😤', prediction: 'The Thies family lead flips', detail: 'Peach 3-0, Bowser 1-2. After one week Jordan is AHEAD. This one might actually hit.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: 'DK is 2-1 with strong points. Tracking toward the prediction.' },
          { icon: '👻', prediction: 'King Boo outperforms OG\'s pace', detail: 'OG\'s first-season pace was 20-22. KB is at 3-0 pace (but it\'s week 1). Hot start.' },
        ],
      },
      {
        type: 'closing',
        title: 'That\'s a Wrap on Week 1',
        body: 'The opening week delivered everything we wanted — upsets, high scores, and instant regret about our preseason rankings.\n\nNext week we\'ll see if Princess Peach can keep the magic going, if Toad bounces back, and if any of us have any idea what we\'re doing.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  // ─── Week 2 ───
  {
    slug: 'week-2-2026',
    edition: 'Week 2 Recap',
    title: 'The Five-Way Pile-Up',
    subtitle: 'Five teams tied at 4-2. Mario drops a 67.88. Welcome to parity.',
    date: 'September 2026',
    season: 2026,
    coverEmoji: '🏁',
    sections: [
      {
        type: 'hero',
        title: 'Week 2: Total Chaos',
        body: `Two weeks in and we have a five-way tie at the top. Funky Kong, Wario, Princess Peach, Donkey Kong, and Waluigi are all sitting at 4-2 — separated by just 79.50 points in total scoring.\n\nMeanwhile, Mario dropped a 67.88 in the Mushroom Cup — the kind of score that makes you check if your roster actually had players in it. Luigi is 1-5. Dry Bones is 1-5. The gap between the haves and have-nots is already forming, and we\'re only 14 games deep.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 2 Results',
        intro: 'Full results from Week 2 across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Donkey Kong', winScore: '118.34', loser: 'Dry Bones', loseScore: '96.92' },
              { winner: 'Toad', winScore: '139.48', loser: 'King Boo', loseScore: '114.06' },
              { winner: 'Bowser', winScore: '137.22', loser: 'Funky Kong', loseScore: '131.72' },
              { winner: 'Waluigi', winScore: '115.40', loser: 'Luigi', loseScore: '108.78' },
              { winner: 'Yoshi', winScore: '109.46', loser: 'Princess Peach', loseScore: '96.18' },
              { winner: 'Wario', winScore: '163.26', loser: 'Mario', loseScore: '67.88' },
            ],
            note: 'Mario\'s 67.88 is the lowest score of the season so far — and it\'s not close.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Toad', winScore: '150.68', loser: 'Donkey Kong', loseScore: '126.98' },
              { winner: 'Funky Kong', winScore: '168.70', loser: 'Luigi', loseScore: '157.86' },
              { winner: 'Wario', winScore: '139.68', loser: 'Yoshi', loseScore: '117.38' },
              { winner: 'King Boo', winScore: '160.98', loser: 'Princess Peach', loseScore: '137.34' },
              { winner: 'Mario', winScore: '162.68', loser: 'Bowser', loseScore: '140.86' },
              { winner: 'Waluigi', winScore: '162.12', loser: 'Dry Bones', loseScore: '117.98' },
            ],
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Bowser', winScore: '166.38', loser: 'Luigi', loseScore: '95.38' },
              { winner: 'Donkey Kong', winScore: '132.20', loser: 'Yoshi', loseScore: '120.98' },
              { winner: 'Waluigi', winScore: '113.52', loser: 'Dry Bones', loseScore: '96.88' },
              { winner: 'Princess Peach', winScore: '139.98', loser: 'Mario', loseScore: '137.12' },
              { winner: 'Funky Kong', winScore: '137.76', loser: 'King Boo', loseScore: '131.90' },
              { winner: 'Wario', winScore: '121.28', loser: 'Toad', loseScore: '120.36' },
            ],
            note: 'Peach beat Mario by 2.86 and Wario beat Toad by 0.92 — two nailbiters.',
          },
        ],
        topScorer: {
          character: 'Funky Kong',
          points: '168.70',
          context: 'Flower Cup — back-to-back weeks as the top scorer in at least one league',
        },
      },
      {
        type: 'power-rankings',
        title: 'Week 2 Power Rankings',
        intro: 'Two weeks in. Five teams at 4-2. Rankings are vibes at this point.',
        rankings: [
          { rank: 1, character: 'Funky Kong', name: 'Connor Johnson', record: '4-2', rationale: 'League-high 886.22 total points. Leads the 5-way tie on scoring alone. Two weeks, two top-scorer awards. The standard remains the standard.' },
          { rank: 2, character: 'Wario', name: 'Drew Kahler', record: '4-2', rationale: '874.84 total — second only to Funky Kong. The 163.26 Mushroom Cup demolition of Mario was chef\'s kiss.' },
          { rank: 3, character: 'Princess Peach', name: 'Jordan Thies', record: '4-2', rationale: 'Came back to earth after the 3-0 start (went 1-2 in Week 2) but 868.66 total still ranks third. Peach is for real.' },
          { rank: 4, character: 'Waluigi', name: 'Josh Weinstein', record: '4-2', rationale: 'Went 3-0 in Week 2 after a 1-2 opener. The rookie is figuring it out. 806.72 total.' },
          { rank: 5, character: 'Donkey Kong', name: 'Demar Amacker', record: '4-2', rationale: 'Consistent 824.14 output. No flashy weeks but no disasters either. DK just keeps winning.' },
          { rank: 6, character: 'Bowser', name: 'Jamison Thies', record: '3-3', rationale: 'Bounced back with 2-1 in Week 2. The 166.38 Star Cup score was the single highest of any team this week. The ceiling is there.' },
          { rank: 7, character: 'Mario', name: 'Lance Sovde', record: '3-3', rationale: 'The 67.88 Mushroom Cup score is a season-low by 14 points. Saved by a 162.68 Flower Cup win. Wildly inconsistent.' },
          { rank: 8, character: 'King Boo', name: 'Shay Melby', record: '3-3', rationale: 'Went 0-2 in Weeks 2 after a 2-1 opener. Week 2 regression is real but 3-3 is fine.' },
          { rank: 9, character: 'Yoshi', name: 'Nick Weinmeister', record: '3-3', rationale: 'Won the Mushroom Cup but dropped Flower and Star. Middle of the pack in points. Yoshi is doing Yoshi things.' },
          { rank: 10, character: 'Toad', name: 'Ben Nutsch', record: '2-4', rationale: 'The 0-3 Week 1 was followed by a 2-1 Week 2. Toad is climbing out of the hole. 823.04 total points is actually competitive.' },
          { rank: 11, character: 'Luigi', name: 'Justin Harris', record: '1-5', rationale: 'Two sub-100 scores in two weeks (99.56, 95.38). The floor keeps dropping. Year-three breakthrough this is not.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '1-5', rationale: 'After a big Week 1 Mushroom Cup win, it\'s been all losses. The comeback skeleton has reversed course.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 2 Storylines',
        items: [
          { emoji: '🏎️', title: 'The Five-Way Tie', body: 'Funky Kong, Wario, Princess Peach, Donkey Kong, and Waluigi are all 4-2. That\'s nearly half the league sharing first place. The pecking order won\'t stay this flat for long — but right now, any of them could be the real deal.' },
          { emoji: '😱', title: 'Mario\'s 67.88 Nightmare', body: 'Lance Sovde posted a 67.88 in the Mushroom Cup — the lowest single score of the entire season. For context, that\'s 14 points below the previous low (Luigi\'s 81.92 in Week 1). The redemption arc hit a pothole.' },
          { emoji: '💜', title: 'Waluigi\'s Breakout', body: 'The rookie went 3-0 in Week 2 after a 1-2 start. Josh Weinstein is tied for first place. Nobody saw this coming — especially not the people who ranked him 12th.' },
          { emoji: '💀', title: 'Dry Bones & Luigi: The Basement Buddies', body: 'Both sitting at 1-5. Luigi has two sub-100 scores. Dry Bones followed a 177.16 opener with three straight losses. The bottom of the standings is getting crowded.' },
          { emoji: '🐸', title: 'Toad\'s Bounce-Back', body: 'After the 0-3 Week 1, Toad went 2-1 with a 139.48 Mushroom Cup win and a 150.68 Flower Cup win. Panic averted? Maybe. The 120.36 Star Cup loss (by 0.92) still stings.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Week 2 Predictions Check-In',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: '3-3 after two weeks. On pace for 21-21 — below .500. The 67.88 isn\'t helping. Verdict: shaky.' },
          { icon: '💀', prediction: 'A rookie finishes top 6', detail: 'Waluigi is TIED FOR FIRST at 4-2. King Boo is 3-3. This prediction is cooking.' },
          { icon: '🏆', prediction: 'Bowser three-peats 11-3', detail: '3-3 through two weeks. Needs to go 8-0 from here for 11-3. Unlikely. Verdict: fading.' },
          { icon: '😤', prediction: 'Thies family lead flips', detail: 'Peach 4-2, Bowser 3-3. Jordan leads Jameson after two weeks. It\'s happening.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: '4-2 and tied for first. Demar is currently IN the top 4. On pace.' },
          { icon: '👻', prediction: 'King Boo outperforms OG\'s pace', detail: '3-3 is a 21-21 pace vs OG\'s 20-22. Barely ahead. Needs a strong Week 3.' },
        ],
      },
      {
        type: 'closing',
        title: 'See You Next Week',
        body: 'Two weeks down. Five teams tied for first. Two teams already looking at a long season. And Mario just posted the worst single score in league history.\n\nThis is what we signed up for.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  // ─── Week 3 ───
  {
    slug: 'week-3-2026',
    edition: 'Week 3 Recap',
    title: 'The Ghost Goes Nuclear',
    subtitle: 'King Boo drops a 204.16. Bowser goes 0-3. Luigi hits rock bottom at 64.56.',
    date: 'September 2026',
    season: 2026,
    coverEmoji: '👻',
    sections: [
      {
        type: 'hero',
        title: 'Week 3: The Haunting',
        body: `King Boo went 3-0 and dropped a 204.16 in the Flower Cup — the highest single score of the 2026 season, obliterating Funky Kong's 192.48 from Week 1. Shay Melby isn't just competing anymore. The ghost is haunting the entire league.\n\nMeanwhile, Bowser — the preseason #2 — went 0-3 and fell to 3-6. Luigi posted a 64.56 in the Star Cup, a new season-low that makes Mario's 67.88 look respectable by comparison. And Funky Kong quietly went 3-0 to take the overall lead at 7-2.\n\nThree weeks in and the standings are already telling a story nobody predicted.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 3 Results',
        intro: 'Full results from Week 3 across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'King Boo', winScore: '165.38', loser: 'Dry Bones', loseScore: '99.16' },
              { winner: 'Donkey Kong', winScore: '169.92', loser: 'Bowser', loseScore: '115.70' },
              { winner: 'Toad', winScore: '165.96', loser: 'Luigi', loseScore: '152.64' },
              { winner: 'Funky Kong', winScore: '136.80', loser: 'Princess Peach', loseScore: '129.88' },
              { winner: 'Waluigi', winScore: '125.74', loser: 'Wario', loseScore: '122.24' },
              { winner: 'Mario', winScore: '105.44', loser: 'Yoshi', loseScore: '83.22' },
            ],
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'King Boo', winScore: '204.16', loser: 'Dry Bones', loseScore: '119.78' },
              { winner: 'Waluigi', winScore: '177.70', loser: 'Mario', loseScore: '101.34' },
              { winner: 'Funky Kong', winScore: '171.04', loser: 'Toad', loseScore: '122.58' },
              { winner: 'Yoshi', winScore: '153.40', loser: 'Bowser', loseScore: '148.74' },
              { winner: 'Donkey Kong', winScore: '150.10', loser: 'Wario', loseScore: '139.44' },
              { winner: 'Luigi', winScore: '141.46', loser: 'Princess Peach', loseScore: '120.12' },
            ],
            note: 'Yoshi beat Bowser by just 4.66 — the tightest margin of the week.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Yoshi', winScore: '184.76', loser: 'Bowser', loseScore: '160.44' },
              { winner: 'Princess Peach', winScore: '172.78', loser: 'Donkey Kong', loseScore: '125.64' },
              { winner: 'Wario', winScore: '171.00', loser: 'Mario', loseScore: '95.78' },
              { winner: 'King Boo', winScore: '158.50', loser: 'Toad', loseScore: '86.72' },
              { winner: 'Funky Kong', winScore: '152.44', loser: 'Waluigi', loseScore: '118.56' },
              { winner: 'Dry Bones', winScore: '91.64', loser: 'Luigi', loseScore: '64.56' },
            ],
            note: 'Luigi\'s 64.56 is the new season-low. Wario beat Mario by 75.22 (after power-up adjustments) — the biggest blowout of the week.',
          },
        ],
        topScorer: {
          character: 'King Boo',
          points: '204.16',
          context: 'Flower Cup — new season-high single score, dethroning Funky Kong\'s 192.48 from Week 1',
        },
      },
      {
        type: 'power-up-results',
        title: '🎮 Week 3 Power-Up Results',
        intro: 'The first power-up deployment week of the 2026 season. Six deploys, one hold, and the debut of the Blue Spiked Shell.',
        deploys: [
          {
            order: 1,
            character: 'Funky Kong',
            emoji: '🍌',
            powerUp: 'Blue Spiked Shell',
            tier: 5,
            result: 'HIT — Funky Kong launched the legendary Blue Spiked Shell at Waluigi in the Star Cup. Guaranteed hit, -5 points. Waluigi\'s raw 123.56 dropped to 118.56. Funky Kong was already winning 152.44 to 123.56 — the shell just added insult to a comfortable margin. But the message is clear: the league leader has T5 firepower.',
          },
          {
            order: 2,
            character: 'Mario',
            emoji: '🔴',
            powerUp: 'Bullet Bill',
            tier: 3,
            result: '+10 PTS — Mario deployed a Bullet Bill in the Star Cup, boosting his raw 85.78 to 95.78. Still lost to Wario\'s 171.00, but the +10 made the gap slightly less embarrassing. Sometimes a power-up is just a consolation prize.',
          },
          {
            order: 3,
            character: 'Dry Bones',
            emoji: '💀',
            powerUp: 'Mushroom',
            tier: 1,
            result: '+5 PTS — Dry Bones deployed a Mushroom in the Mushroom Cup, boosting his raw 94.16 to 99.16. Didn\'t change the outcome — King Boo\'s 165.38 was unreachable — but cracking 99 is better than staying in the low 90s.',
          },
          {
            order: 4,
            character: 'Bowser',
            emoji: '🐢',
            powerUp: 'Triple Green Shell',
            tier: 2,
            result: 'MIXED — Bowser fired 3 Green Shells at Donkey Kong in the Mushroom Cup: Shot 1 MISS, Shot 2 HIT (-5), Shot 3 MISS (targeted Yoshi in Star Cup). One hit out of three. DK\'s raw 174.92 dropped to 169.92. Still lost to DK by 54+ points. The shells had teeth but Bowser needed a miracle, not a scratch.',
          },
          {
            order: 5,
            character: 'Wario',
            emoji: '💛',
            powerUp: 'Bullet Bill',
            tier: 3,
            result: '+10 PTS — Wario deployed a Bullet Bill in the Mushroom Cup, boosting his raw 112.24 to 122.24. Still lost to Waluigi\'s 125.74 — but the gap narrowed from 13.50 to just 3.50. Without the Bullet Bill, this wouldn\'t have been close. With it, Wario nearly stole a win.',
          },
          {
            order: 6,
            character: 'Luigi',
            emoji: '💚',
            powerUp: 'Mushroom',
            tier: 1,
            result: '+5 PTS — Luigi deployed a Mushroom in the Mushroom Cup, boosting his raw 147.64 to 152.64. Still lost to Toad\'s 165.96, but the gap closed from 18.32 to 13.32. A moral victory for Player Two.',
          },
        ],
        holds: [
          { character: 'Toad', powerUp: 'Triple Green Shell', tier: 2 },
        ],
        earnings: [
          { character: 'Luigi', rolls: 1 },
          { character: 'Wario', rolls: 1 },
          { character: 'Dry Bones', rolls: 1 },
          { character: 'Princess Peach', rolls: 1 },
          { character: 'King Boo', rolls: 1 },
        ],
        note: 'The first power-up deployment week produced no flipped outcomes — every matchup winner would have won regardless. But Wario\'s Bullet Bill nearly changed a result, narrowing a 13.50-point Mushroom Cup deficit to just 3.50. The power-up meta is emerging.',
      },
      {
        type: 'power-rankings',
        title: 'Week 3 Power Rankings',
        intro: 'Three weeks in. The cream is rising — and the bottom is sinking fast.',
        rankings: [
          { rank: 1, character: 'Funky Kong', name: 'Connor Johnson', record: '7-2', rationale: 'Went 3-0 and now holds the outright lead. Seven wins through three weeks. The standard is running away from the field.' },
          { rank: 2, character: 'King Boo', name: 'Shay Melby', record: '6-3', rationale: 'The 204.16 Flower Cup bomb was the single best performance of the season. Went 3-0 in Week 3. The rookie is no longer a story — he\'s a threat.' },
          { rank: 3, character: 'Donkey Kong', name: 'Demar Amacker', record: '6-3', rationale: 'Another 2-1 week. DK\'s 174.92 Mushroom Cup score was the second-highest of the week. Quietly building a top-3 resume.' },
          { rank: 4, character: 'Waluigi', name: 'Josh Weinstein', record: '6-3', rationale: 'Went 2-1 and stayed in the top tier. The 177.70 Flower Cup win over Mario was dominant. Both rookies are balling.' },
          { rank: 5, character: 'Yoshi', name: 'Nick Weinmeister', record: '5-4', rationale: 'Two wins including a 184.76 Star Cup outburst — second-highest single score of the week. The dinosaur is waking up.' },
          { rank: 6, character: 'Princess Peach', name: 'Jordan Thies', record: '5-4', rationale: 'Went 1-2 but the 172.78 Star Cup win was massive. Still ahead of Bowser in the Thies family war.' },
          { rank: 7, character: 'Wario', name: 'Drew Kahler', record: '5-4', rationale: 'The 171.00 Star Cup demolition of Mario was fun, but the 1-2 week overall is concerning. Slipping from the pack.' },
          { rank: 8, character: 'Mario', name: 'Lance Sovde', record: '4-5', rationale: 'Below .500 for the first time. The 85.78 and 101.34 scores are painful. The redemption arc is on life support.' },
          { rank: 9, character: 'Toad', name: 'Ben Nutsch', record: '3-6', rationale: 'Got a Mushroom Cup win but dropped two. The 86.72 Star Cup score is rough. Preseason #4 is deep in the basement.' },
          { rank: 10, character: 'Bowser', name: 'Jamison Thies', record: '3-6', rationale: 'Went 0-3 in Week 3. Zero wins. Tied for last place at 3-6. The preseason #2 has completely fallen apart.' },
          { rank: 11, character: 'Luigi', name: 'Justin Harris', record: '2-7', rationale: 'The 64.56 Star Cup score is the worst of the entire season. Got a Flower Cup win but 2-7 is brutal.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '2-7', rationale: 'One win (91.64 over Luigi\'s 64.56 — barely). The skeleton is rattling in last place.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 3 Storylines',
        items: [
          { emoji: '👻', title: 'King Boo Is the Real Deal', body: 'Shay Melby went 3-0 with a 204.16 Flower Cup explosion — the season\'s highest single score. The rookie is 6-3 with 1,333.20 total points. For context, Funky Kong\'s total through three weeks is 1,346.50. King Boo is right there with the league\'s best.' },
          { emoji: '🐢', title: 'Bowser\'s Freefall', body: 'The preseason #2 went 0-3 for the first time in his Fantasy Cup career. Lost to DK by 59, squeaked by Yoshi by 4.66 (and lost), then got beat by Yoshi again in the Star Cup. Bowser is now 3-6 — tied for the basement. The Thies family gap has completely inverted.' },
          { emoji: '🦍', title: 'DK Keeps Climbing', body: 'Donkey Kong went 2-1 with the week\'s second-highest single score (174.92 in the Mushroom Cup). At 6-3, DK is tied for second place and firmly in the top tier. The app builder is backing it up on the field.' },
          { emoji: '📉', title: 'Mario\'s Floor Keeps Dropping', body: 'Two more sub-106 scores this week (105.44, 101.34, 85.78). Lance is now 4-5 — his first time below .500. The 2024 MVP seems like a distant memory. At this pace, the redemption arc is a straight line downward.' },
          { emoji: '🥇', title: 'The Rookie Class Is Legit', body: 'King Boo (6-3) and Waluigi (6-3) are both tied for second place. Combined they\'re 12-6. For two first-year managers, that\'s unprecedented. The veterans should be nervous.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Week 3 Predictions Check-In',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: '4-5 through three weeks. On pace for 18-24 — well below .500. Two sub-86 scores in three weeks. Verdict: dying.' },
          { icon: '💀', prediction: 'A rookie finishes top 6', detail: 'Both rookies are at 6-3, tied for second place. This prediction isn\'t just alive — it might be underselling it.' },
          { icon: '🏆', prediction: 'Bowser three-peats 11-3', detail: '3-6. Would need to go 8-1 the rest of the way for 11-3. Verdict: dead.' },
          { icon: '😤', prediction: 'Thies family lead flips', detail: 'Peach 5-4, Bowser 3-6. Jordan leads Jameson by two full games. It\'s not just flipping — it\'s a blowout.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: '6-3 and ranked #3 in the power rankings. Demar is IN the top 4. Tracking perfectly.' },
          { icon: '👻', prediction: 'King Boo outperforms OG\'s pace', detail: '6-3 is a 28-14 pace vs OG\'s first-season 20-22. Not even close. The ghost upgrade is massive.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 3 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🏃', title: 'Bijan Robinson Goes Off on Thursday Night', body: 'Atlanta\'s Bijan Robinson erupted for 194 rushing yards and 2 TDs on 29 carries as the Falcons blasted Green Bay 35-14 on Thursday Night Football. Drake London added 9 catches for 194 yards. If you didn\'t start them, you felt it.' },
          { emoji: '🏈', title: 'Chiefs and 49ers Stay Perfect at 3-0', body: 'Kansas City beat Miami 24-10 behind a surgical Mahomes (20/24, 246 yds, 2 TD) while San Francisco outlasted Arizona 36-30 with Purdy throwing 4 TDs and Kittle hauling in 2 scores. The Super Bowl rematch is simmering.' },
          { emoji: '⚡', title: 'Jahmyr Gibbs Is the Lion King', body: 'Gibbs went nuclear against the Jets: 20 carries, 99 yards, 2 rushing TDs, plus 7 catches for 65 yards and a receiving TD. That\'s 27 touches and 3 total TDs. The dual-threat ceiling is here.' },
          { emoji: '🎯', title: 'Sam Darnold Looks Legit in Washington', body: 'Darnold threw for 379 yards and 4 TDs against Seattle in a 33-31 shootout. Justin Jefferson\'s replacement JSN went off for 10 catches, 128 yards, and 2 TDs. The Vikings are 3-0 and Darnold has haters re-evaluating.' },
          { emoji: '🤕', title: 'The Injury Parade Continues', body: 'Jaxson Dart is done for the season (MCL). Justin Jefferson, Breece Hall, De\'Von Achane, and Travis Etienne all left games early. Jayden Daniels was ruled out with an elbow injury. Fantasy rosters are getting tested.' },
          { emoji: '🐻', title: 'Case Keenum Leads Bears Past Eagles on MNF', body: 'With Caleb Williams sidelined (hamstring), Case Keenum went 24/34 for 247 yards and 2 TDs as Chicago stunned Philadelphia 27-7. Jalen Hurts struggled all night with a 64.2 passer rating. The Bears are still alive.' },
        ],
      },
      {
        type: 'matchup-preview',
        title: '🔮 Week 4 Look-Ahead',
        intro: 'The matchups that matter most next week across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { home: 'Dry Bones', homeRecord: '2-7', away: 'Bowser', awayRecord: '3-6' },
              { home: 'King Boo', homeRecord: '6-3', away: 'Luigi', awayRecord: '2-7' },
              { home: 'Donkey Kong', homeRecord: '6-3', away: 'Princess Peach', awayRecord: '5-4' },
              { home: 'Wario', homeRecord: '5-4', away: 'Toad', awayRecord: '3-6' },
              { home: 'Mario', homeRecord: '4-5', away: 'Funky Kong', awayRecord: '7-2' },
              { home: 'Waluigi', homeRecord: '6-3', away: 'Yoshi', awayRecord: '5-4' },
            ],
            note: 'Mario vs Funky Kong — the 4-5 redemption arc vs the 7-2 league leader. Must-win for Lance.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { home: 'Wario', homeRecord: '5-4', away: 'Toad', awayRecord: '3-6' },
              { home: 'Princess Peach', homeRecord: '5-4', away: 'Funky Kong', awayRecord: '7-2' },
              { home: 'Donkey Kong', homeRecord: '6-3', away: 'Bowser', awayRecord: '3-6' },
              { home: 'Dry Bones', homeRecord: '2-7', away: 'Luigi', awayRecord: '2-7' },
              { home: 'Waluigi', homeRecord: '6-3', away: 'Yoshi', awayRecord: '5-4' },
              { home: 'King Boo', homeRecord: '6-3', away: 'Mario', awayRecord: '4-5' },
            ],
            note: 'Dry Bones vs Luigi — the battle of the basement. Both 2-7. Someone has to win... right?',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { home: 'Dry Bones', homeRecord: '2-7', away: 'Bowser', awayRecord: '3-6' },
              { home: 'Princess Peach', homeRecord: '5-4', away: 'Yoshi', awayRecord: '5-4' },
              { home: 'Luigi', homeRecord: '2-7', away: 'Funky Kong', awayRecord: '7-2' },
              { home: 'Wario', homeRecord: '5-4', away: 'Donkey Kong', awayRecord: '6-3' },
              { home: 'Waluigi', homeRecord: '6-3', away: 'Toad', awayRecord: '3-6' },
              { home: 'Mario', homeRecord: '4-5', away: 'King Boo', awayRecord: '6-3' },
            ],
            note: 'Mario vs King Boo — the falling veteran vs the rising rookie. Could get ugly.',
          },
        ],
        spotlight: 'Mario faces Funky Kong AND King Boo this week. A 0-3 would drop him to 4-8. The redemption arc needs a miracle.',
      },
      {
        type: 'storylines',
        title: 'Week 4 Storylines to Watch',
        items: [
          { emoji: '🎯', title: 'Mario\'s Gauntlet', body: 'Lance draws Funky Kong (Mushroom), King Boo (Star), and sits at 4-5. Both opponents are 6-3 or better. If Mario goes 0-3, he falls to 4-8. If he pulls off even one upset, the narrative shifts entirely.' },
          { emoji: '🐢', title: 'Bowser\'s Desperation Week', body: 'After an 0-3 disaster, Bowser draws Dry Bones twice (Mushroom and Star) and DK once (Flower). This is as favorable a schedule as it gets. If Bowser can\'t capitalize here, the season might be over at 3-9.' },
          { emoji: '💀', title: 'The 2-7 Bowl', body: 'Dry Bones and Luigi play each other in the Flower Cup. Both are 2-7. Both have posted season-low scores. One of them gets a lifeline. The other sinks deeper. This is the game of the week — for all the wrong reasons.' },
          { emoji: '🏈', title: 'NFL Week 4: Undefeated Showdown', body: 'Chiefs (3-0) at Raiders (3-0) headlines the NFL slate. Pittsburgh at Cleveland on Thursday Night Football. Saints at Falcons on Monday Night. Eleven games have spreads of 4 points or less — expect chaos in your lineups.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Track Heats Up',
        body: 'Three weeks down. Funky Kong is pulling away. King Boo is making a case for Rookie of the Year. And half the preseason predictions are already toast.\n\nThe first quarter of the season wraps up next week. By then, we\'ll know who\'s real and who\'s been riding early-season noise.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  {
    slug: 'week-4-2026',
    edition: 'Week 4 Recap',
    title: 'Wario\'s Insurance Policy & the Three-Way Tie',
    subtitle: 'DK drops a 197.64 season-high but Wario\'s Triple Red Shell turns a 0.60 Star Cup edge into a 15.60 blowout. Three-way tie at the top.',
    date: 'October 2026',
    season: 2026,
    coverEmoji: '🔴',
    sections: [
      {
        type: 'hero',
        title: 'Week 4: Chaos at the Finish Line',
        body: `The headline number: Donkey Kong dropped 197.64 in the Flower Cup — the second-highest single score of the 2026 season and a monster performance. But the week's real drama happened in the Star Cup.\n\nWario deployed a Triple Red Shell on DK — three guaranteed hits, -15 total points. DK's raw Star Cup score was 166.28. After the shells? 151.28. Wario's 166.88 was already barely ahead by 0.60 before the adjustment — the Triple Red Shell turned a photo-finish into a 15.60-point blowout. Wario didn't need the shells to win. He used them anyway. Insurance. The commissioner knows how to play his own game.\n\nMeanwhile, Waluigi and King Boo both went 3-0 to join Funky Kong at 9-3. We have a three-way tie at the top. Mario went 0-3 for the second straight week and is now 4-8. The first quarter of the season is in the books, and the standings are split wide open.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 4 Results',
        intro: 'Full results from Week 4 across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Donkey Kong', winScore: '170.40', loser: 'Princess Peach', loseScore: '164.22' },
              { winner: 'King Boo', winScore: '162.58', loser: 'Luigi', loseScore: '143.30' },
              { winner: 'Funky Kong', winScore: '145.68', loser: 'Mario', loseScore: '123.08' },
              { winner: 'Waluigi', winScore: '139.98', loser: 'Yoshi', loseScore: '115.52' },
              { winner: 'Dry Bones', winScore: '136.32', loser: 'Bowser', loseScore: '100.16' },
              { winner: 'Toad', winScore: '131.98', loser: 'Wario', loseScore: '101.50' },
            ],
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Donkey Kong', winScore: '197.64', loser: 'Bowser', loseScore: '151.38' },
              { winner: 'King Boo', winScore: '174.68', loser: 'Mario', loseScore: '143.96' },
              { winner: 'Funky Kong', winScore: '170.58', loser: 'Princess Peach', loseScore: '153.18' },
              { winner: 'Waluigi', winScore: '164.42', loser: 'Yoshi', loseScore: '150.56' },
              { winner: 'Luigi', winScore: '159.70', loser: 'Dry Bones', loseScore: '143.92' },
              { winner: 'Wario', winScore: '142.56', loser: 'Toad', loseScore: '120.22' },
            ],
            note: 'DK\'s 197.64 is the second-highest single score of the 2026 season.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Bowser', winScore: '179.96', loser: 'Dry Bones', loseScore: '115.60' },
              { winner: 'Wario', winScore: '166.88', loser: 'Donkey Kong', loseScore: '151.28' },
              { winner: 'King Boo', winScore: '153.04', loser: 'Mario', loseScore: '103.68' },
              { winner: 'Luigi', winScore: '143.76', loser: 'Funky Kong', loseScore: '81.50' },
              { winner: 'Princess Peach', winScore: '139.62', loser: 'Yoshi', loseScore: '128.38' },
              { winner: 'Waluigi', winScore: '126.42', loser: 'Toad', loseScore: '112.42' },
            ],
            note: 'DK\'s raw score was 166.28 — Wario\'s Triple Red Shell (-15) dropped it to 151.28. Without shells, Wario still wins by 0.60. With them, 15.60. Funky Kong posted 81.50, the lowest score from any league leader this year.',
          },
        ],
        topScorer: {
          character: 'Donkey Kong',
          points: '197.64',
          context: 'Flower Cup — second-highest single score of 2026, trailing only King Boo\'s 204.16 from Week 3',
        },
      },
      {
        type: 'power-up-results',
        title: '🎮 Week 4 Power-Up Results',
        intro: 'Five power-ups were deployed in Week 4. Deployment order is randomized — and this week, the order was everything.',
        deploys: [
          {
            order: 1,
            character: 'Mario',
            emoji: '🔴',
            powerUp: 'Green Shell',
            tier: 1,
            result: 'MISS — Mario fired a Green Shell at King Boo in the Star Cup. 50% hit chance, and it whiffed. King Boo went on to beat Mario 153.04 to 103.68. Would it have mattered? Not even a little.',
          },
          {
            order: 2,
            character: 'Wario',
            emoji: '💛',
            powerUp: 'Triple Red Shell',
            tier: 3,
            result: 'HIT x3 — Wario unloaded all three Red Shells on Donkey Kong in the Star Cup. Three guaranteed hits, -15 points total. DK\'s raw score was 166.28 — the shells dropped him to 151.28. Wario scored 166.88. Without the shells, Wario barely edges it by 0.60. With them, 15.60. Insurance policy executed to perfection.',
          },
          {
            order: 3,
            character: 'King Boo',
            emoji: '👻',
            powerUp: 'Super Horn',
            tier: 4,
            result: 'NO EFFECT — King Boo deployed the Super Horn, but it\'s been retired from the league. The item resolved with +0 impact. A wasted deploy from the T4 vault.',
          },
          {
            order: 4,
            character: 'Waluigi',
            emoji: '💜',
            powerUp: 'Ghost',
            tier: 3,
            result: 'PENDING — Waluigi deployed the Ghost. This requires manual resolution by the commissioner — a random opponent\'s power-up will be stolen. Results TBD.',
          },
          {
            order: 5,
            character: 'Luigi',
            emoji: '💚',
            powerUp: 'Red Shell',
            tier: 2,
            result: 'HIT — Luigi fired a Red Shell at King Boo in the Mushroom Cup. Guaranteed hit, -5 points. King Boo\'s raw score was 167.58, dropped to 162.58. Still won by 19.28 over Luigi. The shell stung, but the Ghost was unfazed.',
          },
        ],
        holds: [
          { character: 'Dry Bones', powerUp: 'Triple Green Shell', tier: 2 },
        ],
        earnings: [
          { character: 'Funky Kong', rolls: 1 },
          { character: 'Yoshi', rolls: 1 },
          { character: 'Bowser', rolls: 1 },
          { character: 'Donkey Kong', rolls: 1 },
          { character: 'Wario', rolls: 1 },
          { character: 'King Boo', rolls: 1 },
          { character: 'Waluigi', rolls: 1 },
          { character: 'Dry Bones', rolls: 1 },
        ],
        note: 'Wario was already winning the Star Cup by 0.60 before the shells landed. The Triple Red Shell didn\'t flip the result — it was an insurance play that turned a razor-thin edge into a comfortable margin. The commissioner knows his own system.',
      },
      {
        type: 'power-rankings',
        title: 'Week 4 Power Rankings',
        intro: 'Four weeks done. The first quarter is in the books. Three teams are tied at the top and the bottom half is getting desperate.',
        rankings: [
          { rank: 1, character: 'Funky Kong', name: 'Connor Johnson', record: '9-3', rationale: 'Went 2-1 but the 81.50 Star Cup score is alarming. Still tied for first but the lead is gone — Waluigi and King Boo caught up. The margin for error just vanished.' },
          { rank: 2, character: 'King Boo', name: 'Shay Melby', record: '9-3', rationale: 'Another 3-0 week. Nine wins in four weeks. 174.68 Flower Cup score, 162.58 even after eating a Red Shell. The ghost just keeps winning. Tied for first and trending up.' },
          { rank: 3, character: 'Waluigi', name: 'Josh Weinstein', record: '9-3', rationale: 'Third straight 3-0 week. Quietly swept the field with no score under 126. Deployed a Ghost for good measure. The rookie is a machine.' },
          { rank: 4, character: 'Donkey Kong', name: 'Demar Amacker', record: '8-4', rationale: 'The 197.64 Flower Cup bomb is the week\'s headline score. But the Star Cup loss to Wario stings — trailing by 0.60 raw before the Triple Red Shell piled on -15 more. Still, 8-4 is one game off the leaders and the ceiling is clearly elite.' },
          { rank: 5, character: 'Wario', name: 'Drew Kahler', record: '7-5', rationale: 'Already had the Star Cup by 0.60 — then buried DK with the Triple Red Shell for a 15.60 final margin. Beat Toad in the Flower Cup too. The commissioner knows how to play his own game.' },
          { rank: 6, character: 'Princess Peach', name: 'Jordan Thies', record: '6-6', rationale: 'Went 1-2 and dropped to .500. Lost to DK by 6.18 and Funky Kong by 17.40. The tight losses are piling up. Needs a bounce-back week.' },
          { rank: 7, character: 'Luigi', name: 'Justin Harris', record: '4-8', rationale: 'Wait — Luigi went 2-1? Flower Cup and Star Cup wins, including a 143.76 Star Cup upset of Funky Kong. The skeleton is showing signs of life. Still 4-8, but the trajectory is up for the first time all season.' },
          { rank: 8, character: 'Yoshi', name: 'Nick Weinmeister', record: '5-7', rationale: 'Went 0-3 for the first time this season. Got swept by Waluigi, Princess Peach, and lost to Waluigi again. The dinosaur is cold.' },
          { rank: 9, character: 'Bowser', name: 'Jamison Thies', record: '4-8', rationale: 'The 179.96 Star Cup score was the week\'s second-highest — but he went 1-2 overall. Lost to DK and Dry Bones. The flashes are there but the consistency isn\'t.' },
          { rank: 10, character: 'Toad', name: 'Ben Nutsch', record: '4-8', rationale: 'Went 1-2. Beat Wario in the Mushroom Cup but dropped the other two. Tied with Bowser, Mario, and Luigi at 4-8. The middle of the pack is a crowded basement.' },
          { rank: 11, character: 'Mario', name: 'Lance Sovde', record: '4-8', rationale: 'Second consecutive 0-3 week. Zero wins in six straight matchups. The 103.68 Star Cup score is painful. The 2024 MVP is officially in crisis.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '3-9', rationale: 'Got a Mushroom Cup win over Bowser and a Flower Cup loss to Luigi. Still alone in last place at 3-9. The road back is long.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 4 Storylines',
        items: [
          { emoji: '🔴', title: 'The Triple Red Shell Insurance Policy', body: 'Wario fired all three Red Shells at Donkey Kong in the Star Cup: -5, -5, -5. That\'s -15 points off DK\'s raw 166.28, dropping him to 151.28. Wario was already ahead 166.88 to 166.28 — a 0.60-point edge. The shells turned a photo-finish into a 15.60-point blowout. Wario didn\'t need the power-up to win. He used it anyway. That\'s commissioner energy.' },
          { emoji: '🏆', title: 'Three-Way Tie at the Top', body: 'Funky Kong, King Boo, and Waluigi are all 9-3. Two rookies are tied with the preseason favorite for first place. Nobody predicted this. The Mushroom Cup title race is officially a dogfight.' },
          { emoji: '🦍', title: 'DK\'s Season-High Gets Overshadowed', body: 'Donkey Kong\'s 197.64 Flower Cup score is the second-best single performance of 2026. He also went 2-1 on the week. But the Star Cup loss stings — DK was already trailing Wario by 0.60 before the Triple Red Shell dropped his score from 166.28 to 151.28. A great week that could have been a perfect one.' },
          { emoji: '📉', title: 'Mario\'s Losing Streak Hits Six', body: 'Mario went 0-3 for the second straight week. That\'s six consecutive losses — the longest active streak in the league. At 4-8, Lance is tied for 8th place with three other teams. The Green Shell he fired at King Boo missed. Even the power-ups are failing him.' },
          { emoji: '💀', title: 'Luigi\'s Unlikely Surge', body: 'Luigi went 2-1 in Week 4 — his best week of the season. The 159.70 Flower Cup score and the 143.76 Star Cup upset of Funky Kong were both legitimate wins. Is it too little too late at 4-8? Maybe. But Justin Harris isn\'t going quietly.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Week 4 Predictions Check-In',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: '4-8 through four weeks. Zero wins in the last six matchups. On pace for 14-28. Verdict: flatlined.' },
          { icon: '💀', prediction: 'A rookie finishes top 6', detail: 'Both rookies are 9-3 and TIED FOR FIRST. This prediction was too conservative. They\'re not just top 6 — they\'re leading the league.' },
          { icon: '🏆', prediction: 'Bowser three-peats 11-3', detail: '4-8. Would need to go 7-0 the rest of the way. Verdict: mathematically alive, spiritually dead.' },
          { icon: '😤', prediction: 'Thies family lead flips', detail: 'Peach 6-6, Bowser 4-8. Jordan leads Jamison by two full games. The flip happened in Week 2 and hasn\'t looked back.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: '8-4 and ranked #4. Still tracking. The Triple Red Shell loss stings but the record is solid.' },
          { icon: '👻', prediction: 'King Boo outperforms OG\'s pace', detail: '9-3 is a 31-11 full-season pace vs OG\'s first-season 20-22. Not remotely close. The ghost upgrade is generational.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 4 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🏈', title: 'Three Teams Stay Perfect Through Four Weeks', body: 'The 49ers, Chiefs, and Vikings are all 4-0. Minnesota\'s path is the weirdest — they haven\'t scored a touchdown in two of their four wins, beating the Dolphins 15-10 on five field goals. Sam Darnold is making it work despite Justin Jefferson missing Week 4 with an ankle injury.' },
          { emoji: '🐏', title: 'Rams Pull Off Improbable Comeback vs Eagles', body: 'Down 20-7 entering the fourth quarter, the Rams rattled off 17 unanswered points to beat Philadelphia 24-20. The Eagles\' collapse continued a troubling trend — Philly has now blown double-digit leads in three of their last five games dating back to last season.' },
          { emoji: '🏴', title: 'Drake Maye Arrives in New England', body: 'Patriots QB Drake Maye threw for 312 yards and 3 TDs in a 29-26 win over the Bills. The second-year QB is starting to look like the franchise player New England drafted him to be. Buffalo falls to 2-2 and the AFC East race just got interesting.' },
          { emoji: '🤠', title: 'Cowboys Win a Shootout in Houston', body: 'Dallas outlasted the Texans in a high-scoring affair. Both offenses put up massive numbers, but the Cowboys came out on top. Fantasy managers with players in this game feasted — or got burned depending on which side they were on.' },
          { emoji: '🐻', title: 'Bears Handle the Jets', body: 'Chicago beat New York 23-12 in a game that was never really close. The Bears defense dominated, and the Jets continue to look lost. Gang Green is now 1-3 and the Aaron Rodgers era (if it\'s still happening) is sputtering.' },
          { emoji: '🤕', title: 'Injury Bug Keeps Biting', body: 'Justin Jefferson (ankle), Jonathan Taylor, Rashee Rice, Malik Nabers, and Davante Adams all missed or left Week 4 games early. Christian Gonzalez was ruled out pre-game. Fantasy rosters are being held together with duct tape heading into Week 5.' },
        ],
      },
      {
        type: 'matchup-preview',
        title: '🔮 Week 5 Look-Ahead',
        intro: 'The matchups that matter most next week across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { home: 'Dry Bones', homeRecord: '3-9', away: 'Luigi', awayRecord: '4-8' },
              { home: 'Bowser', homeRecord: '4-8', away: 'Princess Peach', awayRecord: '6-6' },
              { home: 'Wario', homeRecord: '7-5', away: 'King Boo', awayRecord: '9-3' },
              { home: 'Donkey Kong', homeRecord: '8-4', away: 'Mario', awayRecord: '4-8' },
              { home: 'Toad', homeRecord: '4-8', away: 'Yoshi', awayRecord: '5-7' },
              { home: 'Waluigi', homeRecord: '9-3', away: 'Funky Kong', awayRecord: '9-3' },
            ],
            note: 'Waluigi vs Funky Kong — the marquee matchup. Both 9-3, both rookies (well, Funky Kong was preseason #1). This one matters.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { home: 'Princess Peach', homeRecord: '6-6', away: 'Toad', awayRecord: '4-8' },
              { home: 'Wario', homeRecord: '7-5', away: 'Bowser', awayRecord: '4-8' },
              { home: 'Dry Bones', homeRecord: '3-9', away: 'Funky Kong', awayRecord: '9-3' },
              { home: 'Waluigi', homeRecord: '9-3', away: 'Donkey Kong', awayRecord: '8-4' },
              { home: 'Luigi', homeRecord: '4-8', away: 'Mario', awayRecord: '4-8' },
              { home: 'King Boo', homeRecord: '9-3', away: 'Yoshi', awayRecord: '5-7' },
            ],
            note: 'Waluigi vs DK — the co-leaders face off. Luigi vs Mario — the battle of the 4-8 basement.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { home: 'Bowser', homeRecord: '4-8', away: 'Princess Peach', awayRecord: '6-6' },
              { home: 'Dry Bones', homeRecord: '3-9', away: 'Funky Kong', awayRecord: '9-3' },
              { home: 'Wario', homeRecord: '7-5', away: 'Yoshi', awayRecord: '5-7' },
              { home: 'Luigi', homeRecord: '4-8', away: 'Toad', awayRecord: '4-8' },
              { home: 'Donkey Kong', homeRecord: '8-4', away: 'King Boo', awayRecord: '9-3' },
              { home: 'Mario', homeRecord: '4-8', away: 'Waluigi', awayRecord: '9-3' },
            ],
            note: 'DK vs King Boo — the 8-4 juggernaut vs the 9-3 co-leader. Bowser vs Princess Peach — Thies family rivalry round 2.',
          },
        ],
        spotlight: 'Waluigi faces Funky Kong AND DK this week. If he sweeps, he could take sole possession of first place. The rookie is coming for the crown.',
      },
      {
        type: 'storylines',
        title: 'Week 5 Storylines to Watch',
        items: [
          { emoji: '🏆', title: 'The Three-Way Tie Breaker', body: 'Waluigi draws Funky Kong (Mushroom) and DK (Flower). King Boo draws Wario (Mushroom) and Yoshi (Star). Funky Kong draws Waluigi (Mushroom) and Dry Bones twice. At least one of the 9-3 trio will separate from the pack — or they\'ll all stay tied. This is the week the standings get real.' },
          { emoji: '🐢', title: 'Thies Family Part 2', body: 'Bowser (4-8) faces Princess Peach (6-6) in both the Mushroom and Star Cup. Jordan leads Jamison by two full games and a loss in both would put Bowser in an almost unrecoverable hole. Meanwhile Peach needs wins to keep pace with the top tier.' },
          { emoji: '📉', title: 'Mario\'s Last Stand?', body: 'Mario draws DK (Mushroom), Waluigi (Star), and faces Luigi in the Flower Cup. A third 0-3 would drop him to 4-11 — the worst record in the league. Even one win stops the bleeding. The Luigi matchup feels like a desperation bowl.' },
          { emoji: '🏈', title: 'NFL Week 5: Undefeated Tests Continue', body: '49ers at Seahawks. Vikings at Saints. Bills at Rams on Monday Night. Chiefs and Panthers are on bye. Multiple 1-3 and 2-2 teams are fighting for their seasons. The injury report is brutal heading into Week 5 — expect chaos.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Race Tightens',
        body: 'Four weeks down. Three teams tied at the top. A power-up that flipped a matchup. A six-game losing streak. A season-high score from a team that didn\'t even win the week.\n\nThe first quarter of the Fantasy Cup season is in the books. The leaderboard says parity. The power-up log says drama. And the schedule says Week 5 is where the separation begins.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  // ─── Week 5 ───
  {
    slug: 'week-5-2026',
    edition: 'Week 5 Recap',
    title: 'The Ghost Takes the Throne',
    subtitle: 'King Boo drops a 217.24 — the new season-high — and takes sole possession of first place at 12-3. Wario goes 0-3. Princess Peach goes 0-3.',
    date: 'October 2026',
    season: 2026,
    coverEmoji: '👻',
    sections: [
      {
        type: 'hero',
        title: 'Week 5: The Separation',
        body: `The three-way tie lasted exactly one week. King Boo went 3-0 again — including a 217.24 Flower Cup explosion that obliterates his own 204.16 season-high from Week 3 — and now sits alone at 12-3. Funky Kong and Waluigi went 2-1 and slipped to 11-4.\n\nBut the real Week 5 story is the extremes. Bowser went 3-0 after being stuck at 4-8, climbing back to .500 range. Meanwhile, Wario — the commissioner — went 0-3 for the first time all season and dropped to 7-8. Princess Peach also went 0-3 and fell to 6-9.\n\nToad put up the week's second-highest score (181.84 in the Mushroom Cup) but also posted the week's lowest (81.32 in the Star Cup). That's a 100-point gap between your best and worst in the same week. Peak Toad energy.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 5 Results',
        intro: 'Full results from Week 5 across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Dry Bones', winScore: '167.50', loser: 'Luigi', loseScore: '163.30' },
              { winner: 'Bowser', winScore: '125.96', loser: 'Princess Peach', loseScore: '115.16' },
              { winner: 'King Boo', winScore: '117.52', loser: 'Wario', loseScore: '96.44' },
              { winner: 'Donkey Kong', winScore: '136.76', loser: 'Mario', loseScore: '122.60' },
              { winner: 'Toad', winScore: '181.84', loser: 'Yoshi', loseScore: '144.90' },
              { winner: 'Waluigi', winScore: '132.48', loser: 'Funky Kong', loseScore: '123.72' },
            ],
            note: 'Dry Bones edged Luigi by 4.20 — the tightest margin of the week. Toad\'s 181.84 is the week\'s second-highest score.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Toad', winScore: '147.30', loser: 'Princess Peach', loseScore: '132.96' },
              { winner: 'Bowser', winScore: '144.14', loser: 'Wario', loseScore: '122.70' },
              { winner: 'Funky Kong', winScore: '168.88', loser: 'Dry Bones', loseScore: '102.66' },
              { winner: 'Waluigi', winScore: '186.20', loser: 'Donkey Kong', loseScore: '109.84' },
              { winner: 'Mario', winScore: '136.10', loser: 'Luigi', loseScore: '100.20' },
              { winner: 'King Boo', winScore: '217.24', loser: 'Yoshi', loseScore: '195.34' },
            ],
            note: 'King Boo\'s 217.24 is the new 2026 season-high — breaking his own 204.16 from Week 3. Yoshi posted 195.34 and still lost.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Bowser', winScore: '130.90', loser: 'Princess Peach', loseScore: '82.66' },
              { winner: 'Funky Kong', winScore: '137.94', loser: 'Dry Bones', loseScore: '108.68' },
              { winner: 'Yoshi', winScore: '189.52', loser: 'Wario', loseScore: '139.72' },
              { winner: 'Luigi', winScore: '164.86', loser: 'Toad', loseScore: '81.32' },
              { winner: 'King Boo', winScore: '147.74', loser: 'Donkey Kong', loseScore: '145.24' },
              { winner: 'Mario', winScore: '144.34', loser: 'Waluigi', loseScore: '124.40' },
            ],
            note: 'Toad\'s 81.32 is the week\'s lowest score. Yoshi\'s 189.52 was the highest Star Cup score of the week.',
          },
        ],
        topScorer: {
          character: 'King Boo',
          points: '217.24',
          context: 'Flower Cup — new 2026 season-high, breaking his own 204.16 from Week 3. Yoshi scored 195.34 in the same game and LOST.',
        },
      },
      {
        type: 'power-up-results',
        title: '🎮 Week 5 Power-Up Results',
        intro: 'Eight power-ups deployed in Week 5 — the most active deployment week of the season. DK\'s Triple Red Shell, a Lightning strike, and the Ghost\'s debut all made appearances.',
        deploys: [
          {
            order: 1,
            character: 'Princess Peach',
            emoji: '👑',
            powerUp: 'Red Shell',
            tier: 2,
            result: 'HIT — Princess Peach fired a Red Shell at Bowser in the Mushroom Cup. Guaranteed hit, -5 points. Bowser\'s raw 130.96 dropped to 125.96. Still won against Peach\'s 115.16, but the sibling rivalry got physical.',
          },
          {
            order: 2,
            character: 'Donkey Kong',
            emoji: '🦍',
            powerUp: 'Triple Red Shell',
            tier: 3,
            result: 'HIT x3 — DK unloaded all three Red Shells on King Boo in the Star Cup. Three guaranteed hits, -15 points total. King Boo\'s raw 162.74 dropped to 147.74. DK\'s 145.24 was suddenly just 2.50 behind — the closest margin of the week. Without the shells, DK loses by 17.50. With them, he loses by 2.50. Heartbreakingly close to flipping the result.',
          },
          {
            order: 3,
            character: 'King Boo',
            emoji: '👻',
            powerUp: 'Bullet Bill',
            tier: 3,
            result: '+10 PTS — King Boo deployed a Bullet Bill in the Mushroom Cup, boosting his raw 107.52 to 117.52. Was already winning against Wario\'s 91.44 (now 96.44 after Wario\'s own Mushroom). The Bullet Bill turned a 16-point edge into a 21-point gap. Overkill from the league leader.',
          },
          {
            order: 4,
            character: 'Yoshi',
            emoji: '🦎',
            powerUp: 'Red Shell',
            tier: 2,
            result: 'HIT — Yoshi fired a Red Shell at Wario in the Star Cup. Guaranteed hit, -5 points. Wario\'s raw 144.72 dropped to 139.72. Yoshi was already winning 189.52 to 144.72 — this was target practice on a team that was already down 44 points.',
          },
          {
            order: 5,
            character: 'Luigi',
            emoji: '💚',
            powerUp: 'Ghost',
            tier: 3,
            result: 'PENDING — Luigi deployed the Ghost, which requires manual resolution by the commissioner. A random opponent\'s power-up will be stolen. This is the second Ghost deployment of the season.',
          },
          {
            order: 6,
            character: 'Funky Kong',
            emoji: '🍌',
            powerUp: 'Green Shell',
            tier: 1,
            result: 'MISS — Funky Kong fired a Green Shell at Waluigi in the Mushroom Cup. 50% hit chance, and it whiffed. Waluigi went on to beat Funky Kong 132.48 to 123.72. If it had hit, the margin would have tightened from 8.76 to 3.76. Instead, the shell is in a ditch somewhere.',
          },
          {
            order: 7,
            character: 'Wario',
            emoji: '💛',
            powerUp: 'Mushroom',
            tier: 1,
            result: '+5 PTS — Wario deployed a Mushroom in the Mushroom Cup, boosting his raw 91.44 to 96.44. Still lost to King Boo\'s adjusted 117.52. The commissioner\'s worst week got a tiny consolation.',
          },
          {
            order: 8,
            character: 'Waluigi',
            emoji: '💜',
            powerUp: 'Lightning',
            tier: 4,
            result: 'LIGHTNING STRIKE — Waluigi unleashed the T4 Lightning, hitting all 11 opponents for -5 points each. The ultimate equalizer — everyone gets zapped except the deployer. The raw damage across the league is -55 total points. Waluigi went 2-1 this week, but every opponent who faced him was 5 points lighter.',
          },
        ],
        earnings: [
          { character: 'Luigi', rolls: 1 },
          { character: 'Yoshi', rolls: 1 },
          { character: 'Waluigi', rolls: 1 },
          { character: 'Wario', rolls: 1 },
          { character: 'Funky Kong', rolls: 1 },
          { character: 'Bowser', rolls: 1 },
          { character: 'Toad', rolls: 2 },
        ],
        note: 'DK\'s Triple Red Shell on King Boo was the week\'s most dramatic moment — turning a 17.50-point Star Cup deficit into a razor-thin 2.50 loss. The Ghost deployment and Lightning are the first T3+ special items to see action this season. The power-up arms race is officially on.',
      },
      {
        type: 'power-rankings',
        title: 'Week 5 Power Rankings',
        intro: 'Five weeks in. The ghost has separated from the pack. The middle is chaos.',
        rankings: [
          { rank: 1, character: 'King Boo', name: 'Shay Melby', record: '12-3', rationale: 'Third 3-0 week of the season. 217.24 Flower Cup score — the highest single performance in 2026. Sole possession of first place. The rookie isn\'t just good. He\'s historically good.' },
          { rank: 2, character: 'Waluigi', name: 'Josh Weinstein', record: '11-4', rationale: 'Went 2-1 with a 186.20 Flower Cup win over DK. The only loss was to Mario in the Star Cup. Still firmly in the top tier.' },
          { rank: 3, character: 'Funky Kong', name: 'Connor Johnson', record: '11-4', rationale: 'Went 2-1 despite a 123.72 Mushroom Cup loss to Waluigi. The 168.88 Flower Cup score kept the standard alive. Tied with Waluigi at 11-4.' },
          { rank: 4, character: 'Donkey Kong', name: 'Demar Amacker', record: '9-6', rationale: 'A rough 1-2 week. The 109.84 Flower Cup was uncharacteristically low and the Star Cup loss to King Boo stings. Still 9-6 but the gap to the top just widened.' },
          { rank: 5, character: 'Bowser', name: 'Jamison Thies', record: '7-8', rationale: 'The comeback is ON. Went 3-0 for the first time since Week 1 preseason power rankings predicted him at #2. Beat Princess Peach, Wario, and Princess Peach again. Climbing fast.' },
          { rank: 6, character: 'Toad', name: 'Ben Nutsch', record: '6-9', rationale: 'The 181.84 Mushroom Cup and 147.30 Flower Cup were excellent. The 81.32 Star Cup was a disaster. Toad in a nutshell — 100-point range in a single week.' },
          { rank: 7, character: 'Mario', name: 'Lance Sovde', record: '6-9', rationale: 'Went 2-1 — beating Luigi and Waluigi. The six-game losing streak is over. At 6-9 the hole is deep but the trajectory finally flipped.' },
          { rank: 8, character: 'Yoshi', name: 'Nick Weinmeister', record: '6-9', rationale: 'Scored 195.34 in the Flower Cup and lost. That tells you everything about Yoshi\'s season — great output, bad matchup luck. The 189.52 Star Cup win was massive, though.' },
          { rank: 9, character: 'Wario', name: 'Drew Kahler', record: '7-8', rationale: 'The commissioner went 0-3 for the first time this season. 91.44 in the Mushroom Cup — his lowest score of the year. Dropped from 7-5 to 7-8. The fall from the top tier is swift.' },
          { rank: 10, character: 'Princess Peach', name: 'Jordan Thies', record: '6-9', rationale: 'Second 0-3 week of the season. Lost to Bowser twice and Toad once. The 82.66 Star Cup score is painful. The Thies family gap is narrowing — Bowser is catching up.' },
          { rank: 11, character: 'Luigi', name: 'Justin Harris', record: '5-10', rationale: 'Went 1-2 but the 164.86 Star Cup upset of Toad was massive. The 163.30 Mushroom Cup loss to Dry Bones by 4.20 stings. Close but not close enough.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '4-11', rationale: 'Got a Mushroom Cup win but dropped both other games. Still in last place at 4-11. The 167.50 win over Luigi was nice — but the 102.66 and 108.68 scores are the norm.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 5 Storylines',
        items: [
          { emoji: '👻', title: 'King Boo Breaks His Own Record', body: 'Shay Melby\'s 217.24 Flower Cup score is the new 2026 season-high — and he set the old one too (204.16 in Week 3). The ghost is 12-3 and has sole possession of first place for the first time. The rookie is running away with it.' },
          { emoji: '🐢', title: 'Bowser\'s 3-0 Resurrection', body: 'After falling to 4-8, Bowser went 3-0 — sweeping Princess Peach twice and beating Wario. Jamison Thies is now 7-8 and climbing. The preseason #2 isn\'t dead yet.' },
          { emoji: '📉', title: 'Wario\'s Worst Week', body: 'The commissioner went 0-3 for the first time. Lost to King Boo (91.44 to 107.52), Bowser (122.70 to 144.14), and got demolished by Yoshi (144.72 to 189.52). The 91.44 Mushroom Cup score is Drew\'s lowest of the year.' },
          { emoji: '🐸', title: 'Toad\'s 100-Point Swing', body: 'Toad scored 181.84 in the Mushroom Cup and 81.32 in the Star Cup — a 100.52-point difference. In the same week. You literally cannot predict what you\'re going to get from Ben Nutsch on any given matchup.' },
          { emoji: '😢', title: 'Yoshi\'s Cursed 195.34', body: 'Nick Weinmeister scored 195.34 in the Flower Cup — the kind of score that wins 99% of matchups. His opponent? King Boo, who dropped 217.24. Sometimes the game just hates you.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Week 5 Predictions Check-In',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: '6-9 through five weeks. Went 2-1 — best week since opening day. But on pace for 16-26, still well below .500. Verdict: pulse found, but critical.' },
          { icon: '💀', prediction: 'A rookie finishes top 6', detail: 'King Boo is in FIRST PLACE at 12-3. Waluigi is second at 11-4. This prediction was comically conservative.' },
          { icon: '🏆', prediction: 'Bowser three-peats 11-3', detail: '7-8 after the 3-0 week. Would need to go 4-1 the rest of the way for 11-3. Mathematically alive again.' },
          { icon: '😤', prediction: 'Thies family lead flips', detail: 'Peach 6-9, Bowser 7-8. Bowser has re-taken the lead after Peach went 0-3 and Bowser went 3-0 in the same week. The flip flipped back.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: '9-6 and ranked #4. Still tracking but the gap to the top three widened after a 1-2 week.' },
          { icon: '👻', prediction: 'King Boo outperforms OG\'s pace', detail: '12-3 is a 33-9 full-season pace. OG\'s best season was 23-19. This is a different universe.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 5 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🏈', title: 'Bucs Edge Cowboys on Thursday Night', body: 'Tampa Bay beat Dallas 24-16 on TNF to open the Week 5 slate. The Cowboys\' offensive struggles continued — fantasy managers who started Dallas skill players were left wanting.' },
          { emoji: '🦁', title: 'Lions Demolish Cardinals 45-21', body: 'Detroit put up 45 points on Arizona with Jahmyr Gibbs going off for 207 total yards and 2 TDs on 30 touches. The Lions\' offense continues to be a fantasy goldmine.' },
          { emoji: '🏴', title: 'Drake Maye\'s Five-TD Day', body: 'The Patriots\' QB lit up the Raiders with 374 yards, 4 TD passes, and a rushing score in a 45-17 blowout. New England is becoming a legitimate fantasy offense.' },
          { emoji: '🤝', title: 'Giants and Commanders TIE 27-27', body: 'The NFC East rivalry ended in a tie — just the third tie in the NFL since 2020. Both teams had chances to win in OT and couldn\'t convert. Fantasy managers got full-game stats but no closure.' },
          { emoji: '🏆', title: 'Niners and Vikings Stay Unbeaten', body: 'San Francisco improved to 5-0 with a 32-29 win over Seattle. Minnesota stayed perfect at 5-0 by beating New Orleans 23-13. The two unbeaten streaks are the NFL\'s best.' },
          { emoji: '🐦', title: 'Ravens Survive Falcons in OT', body: 'Baltimore edged Atlanta 30-23 in overtime on Sunday Night Football. A back-and-forth game that went to the wire — exactly the kind of game that produces monster fantasy stat lines for both sides.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Ghost Pulls Away',
        body: 'Five weeks in. King Boo sits alone at the top with 12-3 — and he owns the two highest single-game scores of the season. The three-way tie is broken. The commissioner went winless. And Toad proved he can score 181 and 81 in the same week.\n\nThe second half of the season is approaching. The standings are starting to crystalize — and the power-up arms race is about to heat up.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  // ─── Week 6 ───
  {
    slug: 'week-6-2026',
    edition: 'Week 6 Recap',
    title: 'Toad\'s Perfect Week & Funky Kong\'s Freefall',
    subtitle: 'Toad goes 3-0 to climb back to .500. Funky Kong goes 0-3 for the first time ever. Dry Bones posts a 66.48 — the new season-low.',
    date: 'October 2026',
    season: 2026,
    coverEmoji: '🐸',
    sections: [
      {
        type: 'hero',
        title: 'Week 6: The Toad Awakening',
        body: `Toad went 3-0. For a team that was 0-3 in Week 1, that sentence alone is a storyline. But it gets better — Toad climbed to 9-9 and is suddenly in the thick of the playoff race. The Mushroom Cup win over Funky Kong, the Flower Cup win over Bowser, and the Star Cup win over Dry Bones were all convincing.\n\nSpeaking of Funky Kong: the preseason #1, the career winningest manager, the "standard" — went 0-3 for the first time in his Fantasy Cup career. Not just this season. Ever. Lost to Toad, Mario, and Bowser. At 11-7, he's still fourth overall, but the gap to King Boo (14-4) just became a canyon.\n\nDry Bones hit rock bottom with a 66.48 Star Cup score — the new season-low, dethroning Luigi's 64.56 from Week 3. And Mario quietly went 2-1 for the second straight week, climbing to 8-10. The redemption arc might actually be breathing.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 6 Results',
        intro: 'Full results from Week 6 across all three cups.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Princess Peach', winScore: '106.06', loser: 'Dry Bones', loseScore: '86.80' },
              { winner: 'Wario', winScore: '110.82', loser: 'Luigi', loseScore: '81.18' },
              { winner: 'Bowser', winScore: '128.80', loser: 'Mario', loseScore: '127.84' },
              { winner: 'King Boo', winScore: '155.04', loser: 'Yoshi', loseScore: '115.36' },
              { winner: 'Waluigi', winScore: '106.72', loser: 'Donkey Kong', loseScore: '89.30' },
              { winner: 'Toad', winScore: '117.42', loser: 'Funky Kong', loseScore: '100.98' },
            ],
            note: 'Bowser beat Mario by 0.96 — the tightest margin of the week. DK\'s 89.30 is his lowest Mushroom Cup score this season.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Toad', winScore: '128.28', loser: 'Bowser', loseScore: '85.98' },
              { winner: 'Dry Bones', winScore: '134.76', loser: 'Princess Peach', loseScore: '108.50' },
              { winner: 'Waluigi', winScore: '138.90', loser: 'Wario', loseScore: '136.34' },
              { winner: 'Mario', winScore: '141.00', loser: 'Funky Kong', loseScore: '138.84' },
              { winner: 'Donkey Kong', winScore: '149.44', loser: 'King Boo', loseScore: '116.30' },
              { winner: 'Luigi', winScore: '147.32', loser: 'Yoshi', loseScore: '114.90' },
            ],
            note: 'Waluigi beat Wario by 2.56 and Mario beat Funky Kong by 2.16 — two nailbiters. Bowser\'s 80.98 is his worst Flower Cup score of the year.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Bowser', winScore: '149.04', loser: 'Funky Kong', loseScore: '129.12' },
              { winner: 'Princess Peach', winScore: '112.96', loser: 'Wario', loseScore: '109.18' },
              { winner: 'Toad', winScore: '99.48', loser: 'Dry Bones', loseScore: '66.48' },
              { winner: 'King Boo', winScore: '128.76', loser: 'Yoshi', loseScore: '115.64' },
              { winner: 'Mario', winScore: '144.58', loser: 'Luigi', loseScore: '117.10' },
              { winner: 'Donkey Kong', winScore: '137.14', loser: 'Waluigi', loseScore: '80.90' },
            ],
            note: 'Dry Bones\' 66.48 is the new season-low. Waluigi\'s 80.90 isn\'t far behind. Princess Peach edged Wario by 3.78.',
          },
        ],
        topScorer: {
          character: 'King Boo',
          points: '155.04',
          context: 'Mushroom Cup — not his flashiest score, but still the highest of the week across any league',
        },
      },
      {
        type: 'power-up-results',
        title: '🎮 Week 6 Power-Up Results',
        intro: 'Three power-ups deployed in Week 6 — Luigi\'s Triple Red Shell hit three different opponents across three leagues, Yoshi\'s Triple Green Shell found King Boo twice, and Bowser got a small Mushroom boost.',
        deploys: [
          {
            order: 1,
            character: 'Luigi',
            emoji: '💚',
            powerUp: 'Triple Red Shell',
            tier: 3,
            result: 'HIT x3 — Luigi fired all three Red Shells at different targets across three leagues. Hit Wario in the Mushroom Cup (-5, 115.82→110.82), Hit Yoshi in the Flower Cup (-5, 119.90→114.90), Hit Mario in the Star Cup (-5, 149.58→144.58). Three guaranteed hits, three leagues, three victims. Luigi lost to all three of his targets this week, but he made sure they felt it.',
          },
          {
            order: 2,
            character: 'Yoshi',
            emoji: '🦎',
            powerUp: 'Triple Green Shell',
            tier: 2,
            result: 'HIT x2, MISS x1 — Yoshi launched three Green Shells at King Boo in the Star Cup. First shell: HIT (-5). Second shell: MISS. Third shell: HIT (-5). King Boo\'s raw 138.76 dropped to 128.76 (-10 total). Still won against Yoshi\'s 115.64, but Yoshi\'s shells took a chunk out of the league leader.',
          },
          {
            order: 3,
            character: 'Bowser',
            emoji: '🐢',
            powerUp: 'Mushroom',
            tier: 1,
            result: '+5 PTS — Bowser deployed a Mushroom in the Flower Cup, boosting his raw 80.98 to 85.98. Still lost to Toad\'s 128.28 — the gap went from 47.30 to 42.30. A drop in the ocean.',
          },
        ],
        earnings: [
          { character: 'Mario', rolls: 1 },
          { character: 'Donkey Kong', rolls: 1 },
          { character: 'Toad', rolls: 1 },
          { character: 'Luigi', rolls: 1 },
          { character: 'Yoshi', rolls: 1 },
          { character: 'King Boo', rolls: 2, note: 'Commissioner grant' },
        ],
        note: 'Luigi\'s Triple Red Shell was the star of the week — hitting three different opponents in three different leagues with surgical precision. Yoshi\'s two-hit Green Shell combo on King Boo was the biggest single-target damage (-10), but King Boo still won comfortably. No outcomes changed from power-up adjustments this week.',
      },
      {
        type: 'power-rankings',
        title: 'Week 6 Power Rankings',
        intro: 'Six weeks done. We\'re past the halfway point of the regular season. King Boo is running away with it. The middle is a dogfight.',
        rankings: [
          { rank: 1, character: 'King Boo', name: 'Shay Melby', record: '14-4', rationale: 'Went 2-1 — the lone loss was to DK in the Flower Cup. 14-4 is a 32-10 full-season pace. The ghost has a three-game lead on everyone. This might be over.' },
          { rank: 2, character: 'Waluigi', name: 'Josh Weinstein', record: '13-5', rationale: 'Went 2-1 with wins in the Mushroom and Flower Cups, but the 80.90 Star Cup loss to DK was ugly. Still, 13-5 keeps him firmly in second.' },
          { rank: 3, character: 'Donkey Kong', name: 'Demar Amacker', record: '11-7', rationale: 'Went 2-1 with a 149.44 Flower Cup and a dominant 137.14 Star Cup win over Waluigi. The 89.30 Mushroom Cup loss was bad but the rebound was strong. Tied with Funky Kong at 11-7.' },
          { rank: 4, character: 'Funky Kong', name: 'Connor Johnson', record: '11-7', rationale: 'First 0-3 week of his entire Fantasy Cup career. Lost to Toad, Mario, and Bowser. The 100.98 Mushroom Cup score is alarming. Still 11-7 but the standard is slipping.' },
          { rank: 5, character: 'Bowser', name: 'Jamison Thies', record: '9-9', rationale: 'Back to .500 after another 2-1 week. Beat Mario by 0.96 and Funky Kong by 19.92. The 80.98 Flower Cup was rough but the trajectory is undeniable — Bowser has gone 5-1 in the last two weeks.' },
          { rank: 6, character: 'Toad', name: 'Ben Nutsch', record: '9-9', rationale: 'From 0-3 in Week 1 to 9-9 at the midpoint. The 3-0 week included wins over Funky Kong, Bowser, and Dry Bones. Toad is back at .500 and looking dangerous.' },
          { rank: 7, character: 'Mario', name: 'Lance Sovde', record: '8-10', rationale: 'Second straight 2-1 week. Beat Funky Kong by 2.16 and Luigi by 32.48. Lost to Bowser by 0.96. The redemption arc is actually happening — four wins in the last six matchups.' },
          { rank: 8, character: 'Princess Peach', name: 'Jordan Thies', record: '8-10', rationale: 'Went 2-1 — bounced back from last week\'s 0-3. Beat Dry Bones and edged Wario by 3.78. Still below .500 but stopped the bleeding.' },
          { rank: 9, character: 'Wario', name: 'Drew Kahler', record: '8-10', rationale: 'Went 1-2. Lost to Waluigi by 2.56 and Princess Peach by 3.78. Won over Luigi. The commissioner has dropped from 7-5 to 8-10 in two weeks. Both losses were heartbreakers.' },
          { rank: 10, character: 'Luigi', name: 'Justin Harris', record: '6-12', rationale: 'Went 1-2 with a 147.32 Flower Cup win over Yoshi. The 81.18 Mushroom Cup and 117.10 Star Cup losses weren\'t competitive. Still in the basement.' },
          { rank: 11, character: 'Yoshi', name: 'Nick Weinmeister', record: '6-12', rationale: 'Second straight 0-3 week. Got swept by King Boo, Luigi, and DK. The dinosaur has lost six straight and is tied with Luigi at 6-12. The season is slipping away.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '5-13', rationale: 'Got a Flower Cup win but the 66.48 Star Cup score is the worst of the 2026 season. 5-13 is not where you want to be with the playoffs approaching.' },
        ],
      },
      {
        type: 'playoff-predictor',
        title: '🔮 Playoff Predictor',
        intro: "Ten thousand simulated seasons per cup. Some of you made the playoffs in most of them. Some of you made it in none.",
        throughWeek: 6,
        simulations: 10000,
        playoffSpots: 6,
        cups: [
          { key: 'mushroom', teams: [
            { character: "Toad", record: "5-1", playoffPct: 99.9, byePct: 88.5, projWins: 10.9 },
            { character: "King Boo", record: "5-1", playoffPct: 99.8, byePct: 78, projWins: 10.5 },
            { character: "Donkey Kong", record: "4-2", playoffPct: 93.5, byePct: 16.7, projWins: 8.7 },
            { character: "Waluigi", record: "5-1", playoffPct: 90.9, byePct: 11.5, projWins: 8.7 },
            { character: "Funky Kong", record: "3-3", playoffPct: 79.9, byePct: 3.4, projWins: 7.6 },
            { character: "Dry Bones", record: "3-3", playoffPct: 52.1, byePct: 1.4, projWins: 6.8 },
            { character: "Princess Peach", record: "2-4", playoffPct: 36.7, byePct: 0.3, projWins: 6.1 },
            { character: "Wario", record: "2-4", playoffPct: 17.8, byePct: 0.1, projWins: 5.6 },
            { character: "Bowser", record: "3-3", playoffPct: 15.8, byePct: 0.1, projWins: 5.8 },
            { character: "Yoshi", record: "2-4", playoffPct: 9, byePct: 0, projWins: 5.2 },
            { character: "Luigi", record: "0-6", playoffPct: 3.1, byePct: 0, projWins: 3.7 },
            { character: "Mario", record: "2-4", playoffPct: 1.6, byePct: 0, projWins: 4.3 },
          ] },
          { key: 'flower', teams: [
            { character: "Waluigi", record: "5-1", playoffPct: 100, byePct: 63.4, projWins: 11 },
            { character: "Funky Kong", record: "5-1", playoffPct: 100, byePct: 74.7, projWins: 11.1 },
            { character: "King Boo", record: "4-2", playoffPct: 99.8, byePct: 54.8, projWins: 10.2 },
            { character: "Donkey Kong", record: "4-2", playoffPct: 94.7, byePct: 4.8, projWins: 8.8 },
            { character: "Luigi", record: "4-2", playoffPct: 81.9, byePct: 1, projWins: 7.6 },
            { character: "Mario", record: "4-2", playoffPct: 80.5, byePct: 1.3, projWins: 8 },
            { character: "Bowser", record: "2-4", playoffPct: 12.6, byePct: 0, projWins: 5.2 },
            { character: "Wario", record: "2-4", playoffPct: 11.7, byePct: 0, projWins: 5.3 },
            { character: "Yoshi", record: "1-5", playoffPct: 10.7, byePct: 0, projWins: 4.9 },
            { character: "Toad", record: "3-3", playoffPct: 5.1, byePct: 0, projWins: 5.2 },
            { character: "Princess Peach", record: "1-5", playoffPct: 3, byePct: 0, projWins: 4 },
            { character: "Dry Bones", record: "1-5", playoffPct: 0.1, byePct: 0, projWins: 2.7 },
          ] },
          { key: 'star', teams: [
            { character: "King Boo", record: "5-1", playoffPct: 99.9, byePct: 76.3, projWins: 11.2 },
            { character: "Wario", record: "4-2", playoffPct: 99.1, byePct: 34.7, projWins: 9.9 },
            { character: "Bowser", record: "4-2", playoffPct: 98.4, byePct: 35.4, projWins: 9.6 },
            { character: "Princess Peach", record: "5-1", playoffPct: 97.5, byePct: 28.2, projWins: 10 },
            { character: "Yoshi", record: "3-3", playoffPct: 96.5, byePct: 19.6, projWins: 9.1 },
            { character: "Donkey Kong", record: "3-3", playoffPct: 93, byePct: 5.8, projWins: 8.6 },
            { character: "Funky Kong", record: "3-3", playoffPct: 7.6, byePct: 0, projWins: 6 },
            { character: "Mario", record: "2-4", playoffPct: 4.7, byePct: 0, projWins: 5.5 },
            { character: "Waluigi", record: "3-3", playoffPct: 2.8, byePct: 0, projWins: 5.6 },
            { character: "Luigi", record: "2-4", playoffPct: 0.5, byePct: 0, projWins: 4.3 },
            { character: "Toad", record: "1-5", playoffPct: 0, byePct: 0, projWins: 2.2 },
            { character: "Dry Bones", record: "1-5", playoffPct: 0, byePct: 0, projWins: 2.2 },
          ] },
        ],
        takeaways: [
          { emoji: "👻", title: "King Boo Is Booking Three Tickets", body: "99.8% in the Mushroom Cup, 99.8% in the Flower Cup, 99.9% in the Star Cup. The model ran 30,000 seasons and King Boo missed the playoffs in almost none of them." },
          { emoji: "🍄", title: "The Mushroom Cup Bubble", body: "Dry Bones (3-3) holds the last spot at 52.1%, which is a coin flip wearing a crown. Princess Peach (2-4) sits at 36.7% and Bowser (3-3) at 15.8%. Six spots, and the sixth one is very much for sale." },
          { emoji: "⭐", title: "The Star Cup Wall", body: "The top six in the Star Cup are all at 93% or better. Funky Kong is the first team out at 7.6%. The gap between sixth and seventh is 85 points of probability." },
          { emoji: "💀", title: "Mathematically Cooked (Almost)", body: "Dry Bones is at 0.1% in the Flower Cup and 0.0% in the Star Cup. Luigi is 0-6 in the Mushroom Cup at 3.1%. Mario sits at 1.6% in that same cup. Not zero. Close enough to start planning for the consolation bracket." },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 6 Storylines',
        items: [
          { emoji: '🐸', title: 'Toad\'s 0-3 to 9-9 Redemption', body: 'Remember Week 1? Toad went 0-3 and everyone wrote him off. Six weeks later, he\'s 9-9 after a 3-0 week that included beating the preseason #1 Funky Kong. Ben Nutsch has gone 5-1 in the last two weeks. The preseason #4 ranking might actually come true — just six weeks late.' },
          { emoji: '🍌', title: 'Funky Kong\'s First-Ever 0-3', body: 'Connor Johnson had never gone 0-3 in a single week across three seasons of Fantasy Cup. Until now. Lost to Toad (100.98 to 117.42), Mario (138.84 to 141.00), and Bowser (129.12 to 149.04). At 11-7, the GOAT conversation is on pause.' },
          { emoji: '🐢', title: 'Bowser\'s Incredible Two-Week Run', body: 'From 4-8 to 9-9 in two weeks. Bowser has gone 5-1 since the Week 4 low point, including wins over Princess Peach (twice), Wario, Funky Kong, and Dry Bones. Jameson Thies is back in the playoff conversation.' },
          { emoji: '🔥', title: 'Mario\'s Quiet Surge', body: 'Mario has gone 4-2 in the last two weeks after a six-game losing streak. The 141.00 Flower Cup win over Funky Kong — by just 2.16 — might be the signature moment of the comeback. At 8-10, Lance Sovde still has a long way to go, but the arrow is pointing up.' },
          { emoji: '💀', title: 'Dry Bones\' 66.48 Nightmare', body: 'Dan Housekeeper\'s 66.48 Star Cup score is the new season-low — dethroning Luigi\'s 64.56 from Week 3. Wait — 66.48 is actually HIGHER than 64.56. Luigi still holds the season-low crown, but not by much. The skeleton posted the second-lowest score of 2026.' },
        ],
      },
      {
        type: 'bold-predictions',
        title: 'Week 6 Predictions Check-In',
        predictions: [
          { icon: '🔥', prediction: 'Mario bounces back above .500', detail: '8-10 through six weeks. On pace for 19-23. Two straight 2-1 weeks have the arrow pointing up, but still below .500. Verdict: fighting chance.' },
          { icon: '💀', prediction: 'A rookie finishes top 6', detail: 'King Boo is in first at 14-4. Waluigi is second at 13-5. This prediction was too timid by at least five spots.' },
          { icon: '🏆', prediction: 'Bowser three-peats 11-3', detail: '9-9 after a 5-1 two-week run. Needs to go 2-0 the rest of the way for 11-3. That\'s... actually possible? Verdict: zombie resurrection.' },
          { icon: '😤', prediction: 'Thies family lead flips', detail: 'Both at 8-10 and 9-9. Bowser (9-9) now leads Peach (8-10) by one game. The lead has changed hands three times. This prediction is a rollercoaster.' },
          { icon: '🎯', prediction: 'DK cracks the top 4', detail: '11-7 and ranked #3. The prediction is holding strong.' },
          { icon: '👻', prediction: 'King Boo outperforms OG\'s pace', detail: '14-4 is a 32-10 full-season pace. OG\'s best season was 23-19. This is generational talent.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 6 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🏔️', title: 'Broncos Edge Seahawks on Thursday Night', body: 'Denver beat Seattle 17-14 on TNF in a low-scoring defensive affair. Not great for fantasy — but if you had Broncos D/ST, you feasted.' },
          { emoji: '🐆', title: 'Panthers Upset Eagles 25-14', body: 'Carolina stunned Philadelphia in a game nobody saw coming. The Eagles continue to sputter and fantasy managers with Hurts are getting nervous. Carolina\'s defense scored two touchdowns.' },
          { emoji: '🏈', title: 'Chiefs Cruise Past Chargers 22-6', body: 'Kansas City dominated Los Angeles in an AFC West showdown. The Chiefs\' defense was suffocating and Mahomes did just enough. Another quiet but efficient week from the defending champs.' },
          { emoji: '🤠', title: 'Texans Top Jags 34-31 in London', body: 'Houston edged Jacksonville in an International Series thriller. Both offenses put on a show across the pond with 65 combined points. Fantasy managers on both sides ate well.' },
          { emoji: '🐻', title: 'Bears Handle Falcons 31-23', body: 'Chicago continued their strong run with a convincing win over Atlanta. The Bears\' offense is clicking and their defense is creating turnovers. They\'re quietly becoming a contender.' },
          { emoji: '🧀', title: 'Packers Down Cowboys 23-13 on SNF', body: 'Green Bay beat Dallas on Sunday Night Football. The Cowboys\' season continues to unravel while the Packers look like legitimate NFC contenders with a balanced attack.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Halfway Mark',
        body: 'Six weeks down, roughly halfway through the regular season. King Boo has a three-game lead. Funky Kong lost for the first time in a single week — all three games. Toad went from laughingstock to .500. And Mario is suddenly winning again.\n\nThe playoff picture is forming. The power rankings are no longer vibes — they\'re real. And the second half starts now.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  {
    slug: 'week-7-2026',
    edition: 'Week 7 Recap',
    title: 'Bowser & Funky Kong Go Perfect — Waluigi Hits Rock Bottom',
    subtitle: 'Two 3-0 weeks, a power-up flips the Mushroom Cup, and the wildest DK–Luigi mirror matchup you\'ll ever see.',
    date: 'October 2026',
    season: 2026,
    coverEmoji: '👻',
    sections: [
      {
        type: 'hero',
        title: 'Week 7: The Ghost and The Beast',
        body: `King Boo dropped a 197.42 in the Flower Cup — the fourth-highest single score of the 2026 season — but a power-up flipped his Mushroom Cup win over Funky Kong, turning a 143.08-141.30 edge into a loss. The ghost went 2-1 on the week. At 16-5 overall, King Boo still leads, but the aura of invincibility took its first real hit. Shay Melby owns three of the top five scores of 2026, all in the Flower Cup — but this week proved that scoreboard dominance doesn't always mean a clean sweep.\n\nFunky Kong was the real 3-0 story. The power-up win over King Boo in Mushroom, plus victories in Flower (167.48) and Star (143.78), gave Connor Johnson a perfect week and climbed him to 14-7, tied with Waluigi for second.\n\nBowser also went 3-0, dismantling Waluigi twice by 56+ points. That's back-to-back-to-back wins to climb to 12-9 — above .500 for the first time since Week 2. Jamison Thies has turned a 4-8 crater into a playoff-caliber trajectory.\n\nAnd then there's Waluigi. Josh Weinstein posted a 58.18 in the Mushroom Cup — the new season-low, annihilating Luigi's 64.56 from Week 3. The 1-2 week drops him to 14-7, still tied for second, but the cracks are showing. Meanwhile, Yoshi went 0-3 for the second straight week, falling to a league-worst 6-15. The dinosaur is in freefall.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 7 Results',
        intro: 'Full results from Week 7 across all three cups. The Mushroom Cup was chaos — four games decided by fewer than 4 points.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Wario', winScore: '125.58', loser: 'Dry Bones', loseScore: '121.90' },
              { winner: 'Mario', winScore: '146.06', loser: 'Princess Peach', loseScore: '126.62' },
              { winner: 'Luigi', winScore: '148.38', loser: 'Yoshi', loseScore: '144.82' },
              { winner: 'Bowser', winScore: '114.74', loser: 'Waluigi', loseScore: '58.18' },
              { winner: 'Funky Kong', winScore: '141.30', loser: 'King Boo', loseScore: '143.08', powerUp: true },
              { winner: 'Toad', winScore: '128.12', loser: 'Donkey Kong', loseScore: '125.70' },
            ],
            note: 'A power-up flipped the King Boo vs Funky Kong result — despite outscoring him 143.08 to 141.30, King Boo takes the L. Toad beat DK by 2.42. Luigi topped Yoshi by 3.56. And Wario took Dry Bones by 3.68. Three nailbiters plus a power-up twist.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'King Boo', winScore: '197.42', loser: 'Wario', loseScore: '133.92' },
              { winner: 'Bowser', winScore: '155.68', loser: 'Waluigi', loseScore: '99.58' },
              { winner: 'Princess Peach', winScore: '138.80', loser: 'Mario', loseScore: '114.58' },
              { winner: 'Funky Kong', winScore: '167.48', loser: 'Yoshi', loseScore: '164.14' },
              { winner: 'Luigi', winScore: '158.90', loser: 'Donkey Kong', loseScore: '102.42' },
              { winner: 'Dry Bones', winScore: '131.12', loser: 'Toad', loseScore: '84.38' },
            ],
            note: 'King Boo\'s 197.42 is his third score in the season\'s all-time top 5. All three are in the Flower Cup. Luigi blasted DK by 56.48.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Bowser', winScore: '127.92', loser: 'Wario', loseScore: '122.20' },
              { winner: 'Funky Kong', winScore: '143.78', loser: 'Toad', loseScore: '94.68' },
              { winner: 'King Boo', winScore: '136.32', loser: 'Princess Peach', loseScore: '119.82' },
              { winner: 'Dry Bones', winScore: '113.80', loser: 'Mario', loseScore: '80.42' },
              { winner: 'Waluigi', winScore: '156.18', loser: 'Yoshi', loseScore: '134.96' },
              { winner: 'Donkey Kong', winScore: '179.34', loser: 'Luigi', loseScore: '122.84' },
            ],
            note: 'DK\'s 179.34 was the highest Star Cup score of the season. DK beat Luigi by 56.50 in the Star Cup — Luigi beat DK by 56.48 in the Flower Cup. Mirror image blowouts.',
          },
        ],
        topScorer: {
          character: 'King Boo',
          points: '197.42',
          context: 'Flower Cup — his third top-5 all-time score of 2026, all in Best Ball',
        },
      },
      {
        type: 'power-rankings',
        title: 'Week 7 Power Rankings',
        intro: 'Seven weeks done. The top two are pulling away. The middle is a knife fight. And Yoshi has entered the shadow realm.',
        rankings: [
          { rank: 1, character: 'King Boo', name: 'Shay Melby', record: '16-5', rationale: 'Went 2-1 after a power-up flipped his Mushroom Cup win over Funky Kong. The 197.42 Flower Cup score was the fourth-highest of 2026 — and three of the top five belong to the ghost. At 16-5, King Boo leads by two full games. Still the frontrunner, but not untouchable.' },
          { rank: 2, character: 'Waluigi', name: 'Josh Weinstein', record: '14-7', rationale: 'Went 1-2 with a brutal 58.18 season-low Mushroom Cup score. The Star Cup win (156.18) shows the upside is still there, but the floor just collapsed. Still second at 14-7.' },
          { rank: 3, character: 'Funky Kong', name: 'Connor Johnson', record: '14-7', rationale: 'Bounced back from last week\'s 0-3 with a perfect 3-0 sweep. A power-up flipped the Mushroom Cup result against King Boo in his favor, and the 167.48 Flower Cup and 143.78 Star Cup wins were earned outright. Tied with Waluigi at 14-7.' },
          { rank: 4, character: 'Bowser', name: 'Jamison Thies', record: '12-9', rationale: 'Second straight 3-0 week. From 4-8 three weeks ago to 12-9 now. That\'s an 8-1 run. Beat Waluigi by 56+ twice. The Beast is back and above .500 for the first time since Week 2.' },
          { rank: 5, character: 'Donkey Kong', name: 'Demar Amacker', record: '12-9', rationale: 'Went 1-2 despite a monster 179.34 Star Cup score — highest in the Star Cup all season. The 102.42 Flower Cup was a season-worst. Tied with Bowser at 12-9.' },
          { rank: 6, character: 'Toad', name: 'Ben Nutsch', record: '10-11', rationale: 'Went 1-2 after last week\'s 3-0. The Mushroom Cup win over DK (128.12 to 125.70) was tight, but the 84.38 Flower Cup and 94.68 Star Cup losses were ugly. Fell back below .500.' },
          { rank: 7, character: 'Wario', name: 'Drew Kahler', record: '9-12', rationale: 'Went 1-2. Beat Dry Bones by 3.68 but lost to King Boo by 63.50 in the Flower Cup — the biggest blowout of the week. The commissioner is sinking.' },
          { rank: 8, character: 'Princess Peach', name: 'Jordan Thies', record: '9-12', rationale: 'Went 1-2. Beat Mario by 24.22 in the Flower Cup but lost to Mario (Mushroom) and King Boo (Star). 9-12 overall — below .500 and running out of runway.' },
          { rank: 9, character: 'Mario', name: 'Lance Sovde', record: '9-12', rationale: 'Went 1-2 after two straight 2-1 weeks. The 80.42 Star Cup score was rough. Beat Peach by 19.44 in the Mushroom Cup. Three managers tied at 9-12.' },
          { rank: 10, character: 'Luigi', name: 'Justin Harris', record: '8-13', rationale: 'Went 2-1 with a 158.90 Flower Cup and a 148.38 Mushroom Cup win. Lost to DK by 56.50 in the Star Cup. The green machine can score — he just can\'t do it consistently.' },
          { rank: 11, character: 'Dry Bones', name: 'Dan Housekeeper', record: '7-14', rationale: 'Went 2-1 — beat Toad and Mario. That Star Cup win over Mario (113.80 to 80.42) was the surprise of the week. Still in the cellar at 7-14, but at least there were signs of life.' },
          { rank: 12, character: 'Yoshi', name: 'Nick Weinmeister', record: '6-15', rationale: 'Second straight 0-3 week. 6-15 is now the worst record in the league, passing Dry Bones. Lost to Luigi by 3.56, Funky Kong by 3.34, and Waluigi by 21.22. Two of those losses were agonizingly close.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 7 Storylines',
        items: [
          { emoji: '👻', title: 'King Boo\'s Best Ball Empire — With a Crack', body: 'Three of the five highest scores in the entire 2026 season belong to King Boo — 217.24 (Wk5), 204.16 (Wk3), and now 197.42 (Wk7). All in the Flower Cup. But a power-up flipped his Mushroom Cup win over Funky Kong, dropping him to 2-1 on the week. At 16-5, King Boo still leads by two games — but for the first time, the ghost didn\'t sweep.' },
          { emoji: '🔥', title: 'Bowser\'s 8-1 Surge', body: 'From 4-8 after Week 4 to 12-9 after Week 7. Jamison Thies has gone 8-1 over the last three weeks, including back-to-back 3-0 sweeps. The 56-point beatdowns of Waluigi in both the Mushroom and Flower Cups were a statement. The playoffs aren\'t a hope anymore — they\'re an expectation.' },
          { emoji: '🪞', title: 'The Mirror Matchup: DK vs Luigi', body: 'Donkey Kong beat Luigi 179.34 to 122.84 in the Star Cup — a 56.50-point blowout. Luigi beat Donkey Kong 158.90 to 102.42 in the Flower Cup — a 56.48-point blowout. Nearly identical margins, opposite directions, same week. Fantasy football is poetry sometimes.' },
          { emoji: '📉', title: 'Waluigi\'s 58.18 — New Season Low', body: 'Waluigi\'s 58.18 Mushroom Cup score is the worst single-game score of 2026, dethroning Luigi\'s 64.56 from Week 3. Josh Weinstein went from 13-5 to 14-7 with a 1-2 week. Still second overall, but that floor is alarming — and Funky Kong is now tied with him at 14-7.' },
          { emoji: '🦕', title: 'Yoshi\'s Extinction Event', body: 'Nick Weinmeister has now gone 0-6 over the last two weeks. At 6-15, Yoshi has the worst record in the league — worse than Dry Bones, worse than everyone. The cruel part? Two of Week 7\'s three losses were by fewer than 4 points. Yoshi isn\'t getting blown out. He\'s getting heartbroken.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 7 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🤠', title: 'Cowboys Dominate Eagles 38-21', body: 'Dallas put on a clinic against Philadelphia. Dak Prescott continued his ownership of the Eagles rivalry, and Cowboys fantasy assets feasted. A signature divisional win.' },
          { emoji: '🐅', title: 'Bengals Erupt for 35 Second-Half Points', body: 'Cincinnati trailed Baltimore 13-0 at halftime and won 35-13. Joe Burrow threw four touchdowns in a stunning comeback. If you started Burrow, your week was made by halftime two.' },
          { emoji: '🦅', title: '49ers Lose Their First Game', body: 'Atlanta knocked off San Francisco 29-20 despite being outgained 400-295. Four turnovers did the 49ers in. The Falcons\' defense was the fantasy surprise of the week.' },
          { emoji: '🦁', title: 'Lions Walk It Off on a Bates FG', body: 'Detroit beat Green Bay 20-17 on a Jake Bates walk-off field goal. A classic NFC North rivalry game that came down to the wire. Jameson Williams posted another two-touchdown game.' },
          { emoji: '🦬', title: 'Vikings Stay Undefeated at 6-0', body: 'Minnesota ground out a 16-10 win over Indianapolis to remain the NFL\'s last unbeaten team. It wasn\'t pretty, but the Vikings don\'t care about pretty. They care about wins.' },
          { emoji: '🦅', title: 'Seahawks Shut Down Chiefs 20-3', body: 'Seattle held Kansas City to 3 points on Sunday night. The Seahawks\' defense was suffocating. If you had Chiefs skill players, this was your nightmare matchup.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Stretch Run Begins',
        body: 'Seven weeks in the books and the picture is crystallizing. King Boo is running away with it at 16-5. Bowser has emerged from the dead with an 8-1 run over three weeks. Waluigi and Funky Kong are tied at 14-7 but trending in different directions. And Yoshi is at 6-15 and asking what went wrong.\n\nThe playoff cutline is coming into focus. With the regular season winding down, every win matters double. Every loss stings triple. Welcome to the stretch run.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  {
    slug: 'week-8-2026',
    edition: 'Week 8 Recap',
    title: 'DK Goes Perfect — King Boo Finally Stumbles',
    subtitle: 'Donkey Kong sweeps all three cups, Yoshi explodes for 189.76, and the aggregate race tightens up.',
    date: 'November 2026',
    season: 2026,
    coverEmoji: '🦍',
    sections: [
      {
        type: 'hero',
        title: 'Week 8: The Kong Cometh',
        body: `Donkey Kong went 3-0. That\'s a perfect sweep across all three cups — the first time anyone other than King Boo or Bowser has pulled it off in 2026. A 143.58 Mushroom Cup win over King Boo, a 165.80 Flower Cup edge past Funky Kong (by just 3.28), and a 129.00 Star Cup victory over Dry Bones. Demar Amacker\'s squad climbed to 15-9 aggregate and into a three-way tie for second with Funky Kong and Waluigi.\n\nMeanwhile, King Boo went 1-2 — his worst week of 2026. The ghost fell to Donkey Kong in Mushroom and Bowser in Flower before salvaging a Star Cup win over Wario. At 17-7, King Boo still leads by two games — but back-to-back non-sweep weeks have the field closing in.\n\nYoshi posted the week\'s highest score: a monstrous 189.76 in the Flower Cup, beating Princess Peach by 75.26 — the largest blowout of the week and one of the biggest of the season. After two straight 0-3 weeks, the dinosaur went 2-1 and showed signs of life at last.\n\nLuigi also erupted — 179.98 in the Mushroom Cup, his best score of 2026. But he still went 1-2 on the week because 112.36 in the Star Cup is a different story. The green machine remains a boom-or-bust enigma at 9-15.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 8 Results',
        intro: 'Full results from Week 8 across all three cups. The Flower Cup produced the week\'s highest score and its closest game.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Dry Bones', winScore: '126.30', loser: 'Mario', loseScore: '89.82' },
              { winner: 'Wario', winScore: '138.20', loser: 'Yoshi', loseScore: '122.40' },
              { winner: 'Princess Peach', winScore: '120.60', loser: 'Waluigi', loseScore: '93.20' },
              { winner: 'Luigi', winScore: '179.98', loser: 'Funky Kong', loseScore: '114.28' },
              { winner: 'Toad', winScore: '171.64', loser: 'Bowser', loseScore: '130.06' },
              { winner: 'Donkey Kong', winScore: '143.58', loser: 'King Boo', loseScore: '131.30' },
            ],
            note: 'Luigi\'s 179.98 was the Mushroom Cup high — but the headline is DK knocking off King Boo, 143.58 to 131.30. Toad stays dominant at 7-1 with a 171.64 performance.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Waluigi', winScore: '146.46', loser: 'Toad', loseScore: '133.88' },
              { winner: 'Mario', winScore: '118.68', loser: 'Dry Bones', loseScore: '90.70' },
              { winner: 'Bowser', winScore: '173.30', loser: 'King Boo', loseScore: '137.68' },
              { winner: 'Yoshi', winScore: '189.76', loser: 'Princess Peach', loseScore: '114.50' },
              { winner: 'Wario', winScore: '164.34', loser: 'Luigi', loseScore: '156.68' },
              { winner: 'Donkey Kong', winScore: '165.80', loser: 'Funky Kong', loseScore: '162.52' },
            ],
            note: 'Yoshi\'s 189.76 was the week\'s highest score anywhere. Bowser handed King Boo a 35.62-point loss. DK edged Funky Kong by just 3.28 — the closest game of the week.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Bowser', winScore: '129.28', loser: 'Toad', loseScore: '81.68' },
              { winner: 'King Boo', winScore: '148.18', loser: 'Wario', loseScore: '115.78' },
              { winner: 'Funky Kong', winScore: '156.70', loser: 'Mario', loseScore: '137.78' },
              { winner: 'Princess Peach', winScore: '154.42', loser: 'Waluigi', loseScore: '133.46' },
              { winner: 'Donkey Kong', winScore: '129.00', loser: 'Dry Bones', loseScore: '113.74' },
              { winner: 'Yoshi', winScore: '156.72', loser: 'Luigi', loseScore: '112.36' },
            ],
            note: 'Bowser demolished Toad by 47.60. King Boo salvaged his week with a Star Cup win. Princess Peach beat Waluigi for the second time in Week 8.',
          },
        ],
        topScorer: {
          character: 'Yoshi',
          points: '189.76',
          context: 'Flower Cup — the dinosaur\'s best game of 2026, and the week\'s overall high',
        },
      },
      {
        type: 'power-rankings',
        title: 'Week 8 Power Rankings',
        intro: 'Eight weeks down. The leader is still the leader — but for the first time, it feels like there\'s a race.',
        rankings: [
          { rank: 1, character: 'King Boo', name: 'Shay Melby', record: '17-7', rationale: 'Worst week of the season at 1-2. Lost to DK in Mushroom and Bowser in Flower before winning the Star Cup. Two straight non-sweep weeks after the power-up loss in Week 7. Still leads by two games, but the ghost is looking mortal for the first time.' },
          { rank: 2, character: 'Donkey Kong', name: 'Demar Amacker', record: '15-9', rationale: 'Perfect 3-0 week — the only manager to sweep in Week 8. Beat King Boo, edged Funky Kong by 3.28, and handled Dry Bones. Climbed from 12-9 to 15-9 in one week. DK is peaking at exactly the right time.' },
          { rank: 3, character: 'Funky Kong', name: 'Connor Johnson', record: '15-9', rationale: 'Went 1-2 despite posting 162.52 in the Flower Cup — that 3.28-point loss to DK stings. The 156.70 Star Cup win was solid. Tied at 15-9 with DK and Waluigi, but momentum is flat.' },
          { rank: 4, character: 'Waluigi', name: 'Josh Weinstein', record: '15-9', rationale: 'Another 1-2 week — the second straight. Beat Toad in the Flower Cup but lost to Princess Peach twice. From 13-5 three weeks ago to 15-9 now — that\'s a 2-4 slide. The second-half fade is real.' },
          { rank: 5, character: 'Bowser', name: 'Jamison Thies', record: '14-10', rationale: 'Went 2-1 with a big 173.30 Flower Cup win over King Boo. Lost to Toad in Mushroom. Three straight winning weeks have pushed Bowser to 14-10 — firmly in the playoff picture after the 4-8 start.' },
          { rank: 6, character: 'Toad', name: 'Ben Nutsch', record: '11-13', rationale: 'The most confusing manager in the league. 7-1 in Mushroom Cup — the best record in ANY cup. But 1-7 in Star Cup — the worst. Toad is two entirely different fantasy teams depending on which cup you check.' },
          { rank: 7, character: 'Wario', name: 'Drew Kahler', record: '11-13', rationale: 'Went 2-1 with wins in Mushroom (138.20) and Flower (164.34). Lost to King Boo in Star. At 11-13, the commissioner is clawing back toward the middle of the pack.' },
          { rank: 8, character: 'Princess Peach', name: 'Jordan Thies', record: '11-13', rationale: 'Went 2-1 — beat Waluigi in both Mushroom and Star. That\'s two head-to-head wins over a top-5 manager in one week. At 11-13, Peach is within striking distance of a late-season push.' },
          { rank: 9, character: 'Mario', name: 'Lance Sovde', record: '10-14', rationale: 'Went 1-2 with a Flower Cup win over Dry Bones. The 89.82 Mushroom Cup score was the week\'s lowest in that cup. 10-14 and running out of time.' },
          { rank: 10, character: 'Luigi', name: 'Justin Harris', record: '9-15', rationale: 'Dropped 179.98 in the Mushroom Cup — his best score of 2026 — but went 1-2 overall. A 112.36 Star Cup was the other side of the coin. Luigi has the highest ceiling and lowest floor in the league.' },
          { rank: 11, character: 'Yoshi', name: 'Nick Weinmeister', record: '8-16', rationale: 'Finally broke the 0-3 streak with a 2-1 week. The 189.76 Flower Cup score was the highest of Week 8 anywhere. Still last at 8-16, but at least the bleeding stopped. The dinosaur isn\'t extinct yet.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '8-16', rationale: 'Went 1-2 with a Mushroom Cup win over Mario. The 90.70 Flower Cup was rough. Tied with Yoshi at 8-16 in the cellar. The skeleton needs a miracle.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 8 Storylines',
        items: [
          { emoji: '🦍', title: 'Donkey Kong\'s Perfect Week', body: 'The first 3-0 sweep not named King Boo or Bowser in 2026. DK beat the #1 overall manager (King Boo in Mushroom), survived a 3.28-point thriller against Funky Kong in Flower, and cruised past Dry Bones in Star. From 12-9 to 15-9 in one week — tied for second in the aggregate. Demar Amacker\'s timing couldn\'t be better with playoffs approaching.' },
          { emoji: '👻', title: 'The Ghost Keeps Slipping', body: 'Back-to-back rough weeks for King Boo — a power-up loss in Week 7, and now a 1-2 showing in Week 8. Losses to Donkey Kong and Bowser, two managers who\'ve been surging, made it two straight non-sweep weeks. At 17-7, the lead is still two games, but the momentum has shifted. The field smells blood.' },
          { emoji: '🦕', title: 'Yoshi\'s 189.76 Breakout', body: 'After back-to-back 0-3 weeks that dropped him to league-worst 6-15, Yoshi erupted for 189.76 in the Flower Cup — the highest score of Week 8 in any cup. The 75.26-point beatdown of Princess Peach was the biggest blowout of the week. Nick Weinmeister went 2-1 and gave his season a pulse.' },
          { emoji: '🔀', title: 'Toad\'s Split Personality', body: 'Toad is 7-1 in the Mushroom Cup — the best record in any single cup in the league. Toad is also 1-7 in the Star Cup — the worst. That\'s a 6-game swing between his best and worst cup. Ben Nutsch is dominating Standard scoring and drowning in Auction. How is this the same team?' },
          { emoji: '📉', title: 'Waluigi\'s Quiet Fade', body: 'Two weeks ago, Waluigi was 13-5 and hunting King Boo. Now he\'s 15-9 after consecutive 1-2 weeks. Princess Peach beat him twice in Week 8 alone. Josh Weinstein is still tied for second, but the trajectory has flipped — from frontrunner to fading.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 8 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🐅', title: 'Bengals Offense Goes Nuclear in OT Thriller', body: 'Cincinnati beat Tennessee 43-36 in overtime behind a monster day from Joe Burrow (39.48 fantasy points), Tee Higgins (37.5 points, 10/155/2), and Ja\'Marr Chase (31.1). If you had Bengals stacks, your week was won by Sunday afternoon.' },
          { emoji: '🦬', title: 'Bills Demolish Ravens 36-10, Lamar Hurt', body: 'Buffalo dominated Baltimore in the marquee matchup of the week. The bigger story: Lamar Jackson suffered a thumb injury that could require surgery. The Ravens\' MVP race is suddenly on hold — and the fantasy landscape just shifted.' },
          { emoji: '🐴', title: 'Broncos Stun Chiefs 28-24 Comeback', body: 'Denver overcame an 11-point fourth-quarter deficit to beat Kansas City. The Chiefs\' grip on the AFC West loosened, and Broncos fantasy assets delivered in the clutch.' },
          { emoji: '🦁', title: 'Lions End Vikings\' Unbeaten Run 19-15', body: 'Minnesota\'s perfect start is over. Detroit ground out a defensive slugfest to hand the Vikings their first loss. Jameson Williams continued his hot streak with another productive game — four straight weeks of 16+ fantasy points.' },
          { emoji: '🐻', title: 'Bears Dominate Seahawks 34-17 on MNF', body: 'Chicago dismantled the defending Super Bowl champions on Monday Night Football. The Bears\' offense put up 34 points against Seattle\'s vaunted defense. A statement win on the national stage.' },
          { emoji: '🧀', title: 'Packers Handle Panthers 27-19 on Thursday', body: 'Green Bay took care of business in the Thursday night opener. Carolina kept it competitive but couldn\'t close the gap in the fourth quarter.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Race Tightens',
        body: 'Eight weeks in the books and the aggregate standings just got interesting. King Boo still leads at 17-7, but Donkey Kong, Funky Kong, and Waluigi are all knotted at 15-9 — two games back. Bowser lurks at 14-10 with momentum from a three-week surge.\n\nThe playoff picture is taking shape: five managers are separated by three games at the top. At the bottom, Yoshi\'s 189.76 explosion proved the dinosaur isn\'t done yet. The stretch run is going to be a dogfight.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  {
    slug: 'week-9-2026',
    edition: 'Week 9 Recap',
    title: 'King Boo & Funky Kong Pull Away — DK Crashes Back to Earth',
    subtitle: 'Three perfect weeks at the top, Princess Peach storms to .500, and Donkey Kong goes 0-3 one week after sweeping.',
    date: 'November 2026',
    season: 2026,
    coverEmoji: '👑',
    sections: [
      {
        type: 'hero',
        title: 'Week 9: The Kings Reassert',
        body: `King Boo answered his worst stretch of the season with a 3-0 sweep. A 157.24 Star Cup headliner, a 146.38 Mushroom Cup blowout over Bowser, and a 128.26 Flower Cup win over Waluigi. After two rough weeks — a power-up loss in Week 7 and a 1-2 in Week 8 — the ghost is back to doing ghost things. At 20-7 aggregate, King Boo now leads Funky Kong by two full games. Shay Melby just reminded everyone who runs this league.\n\nFunky Kong also went 3-0, sweeping all three cups with wins over Wario (Mushroom), Wario again... no, Wario in Mushroom, then Wario in Flower, and DK in Star. Connor Johnson climbs to 18-9, locking down the #2 spot and pulling four games clear of the pack.\n\nBut the real story of the week is Princess Peach. Jordan Thies went 3-0 — beating Toad (Mushroom 106.28 to 67.60), DK (Flower 107.06 to 102.00), and Luigi (Star 132.98 to 87.16). That pushes Peach from 11-13 to 14-13 — one game from .500 in the aggregate. Three weeks ago she was 9-12. This is a seven-win surge.\n\nOn the other end, Donkey Kong went 0-3 — one week after his perfect 3-0 sweep. Lost to Luigi by 51.42 in Mushroom, Princess Peach by 5.06 in Flower, and Funky Kong by 20.62 in Star. From 15-9 to 15-12. The whiplash is real.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 9 Results',
        intro: 'Full results from Week 9 across all three cups. The Flower Cup was a nailbiter festival — four of six games decided by fewer than 8 points.',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Dry Bones', winScore: '153.46', loser: 'Yoshi', loseScore: '108.08' },
              { winner: 'Mario', winScore: '126.18', loser: 'Waluigi', loseScore: '88.24' },
              { winner: 'Funky Kong', winScore: '127.02', loser: 'Wario', loseScore: '92.50' },
              { winner: 'Princess Peach', winScore: '106.28', loser: 'Toad', loseScore: '67.60' },
              { winner: 'Luigi', winScore: '147.84', loser: 'Donkey Kong', loseScore: '96.42' },
              { winner: 'King Boo', winScore: '146.38', loser: 'Bowser', loseScore: '97.86' },
            ],
            note: 'Toad\'s 67.60 was the lowest Mushroom Cup score of the week. Luigi dropped 147.84 on DK for a 51.42-point blowout — the biggest margin of Week 9.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'Toad', winScore: '135.24', loser: 'Mario', loseScore: '127.68' },
              { winner: 'King Boo', winScore: '128.26', loser: 'Waluigi', loseScore: '108.46' },
              { winner: 'Yoshi', winScore: '140.26', loser: 'Dry Bones', loseScore: '134.78' },
              { winner: 'Bowser', winScore: '155.06', loser: 'Luigi', loseScore: '149.54' },
              { winner: 'Princess Peach', winScore: '107.06', loser: 'Donkey Kong', loseScore: '102.00' },
              { winner: 'Funky Kong', winScore: '149.16', loser: 'Wario', loseScore: '137.54' },
            ],
            note: 'Four games decided by fewer than 8 points. Princess Peach edged DK by just 5.06 — the closest game of the week. Bowser topped Luigi by 5.52 in a high-scoring thriller (155.06 to 149.54).',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'King Boo', winScore: '157.24', loser: 'Bowser', loseScore: '141.54' },
              { winner: 'Mario', winScore: '103.56', loser: 'Toad', loseScore: '90.08' },
              { winner: 'Waluigi', winScore: '97.76', loser: 'Wario', loseScore: '90.00' },
              { winner: 'Funky Kong', winScore: '136.60', loser: 'Donkey Kong', loseScore: '115.98' },
              { winner: 'Princess Peach', winScore: '132.98', loser: 'Luigi', loseScore: '87.16' },
              { winner: 'Yoshi', winScore: '112.00', loser: 'Dry Bones', loseScore: '91.98' },
            ],
            note: 'King Boo\'s 157.24 was the week\'s highest score anywhere. Princess Peach demolished Luigi by 45.82. Toad falls to 1-8 in Star Cup — the worst single-cup record in the league.',
          },
        ],
        topScorer: {
          character: 'King Boo',
          points: '157.24',
          context: 'Star Cup — the ghost\'s bounce-back week was emphatic',
        },
      },
      {
        type: 'power-rankings',
        title: 'Week 9 Power Rankings',
        intro: 'Nine weeks done. The top two have separated. The middle is chaos. And the playoff race just got messy.',
        rankings: [
          { rank: 1, character: 'King Boo', name: 'Shay Melby', record: '20-7', rationale: 'Bounced back from two rough weeks with a dominant 3-0 sweep. The 157.24 Star Cup was the week\'s overall high. At 20-7, King Boo leads by two games and has the most points for in the league (4102.9). The crown isn\'t going anywhere.' },
          { rank: 2, character: 'Funky Kong', name: 'Connor Johnson', record: '18-9', rationale: 'Second straight 3-0 week. Funky Kong is 18-9 and four full games clear of third place. The combination of consistency across all three cups makes Connor the most well-rounded manager in the league right now.' },
          { rank: 3, character: 'Waluigi', name: 'Josh Weinstein', record: '16-11', rationale: 'Third straight 1-2 week — the longest losing streak of his season. From 13-5 to 16-11 in four weeks. Still third in the aggregate, but the slide is concerning. An 88.24 Mushroom Cup shows the floor is still fragile.' },
          { rank: 4, character: 'Bowser', name: 'Jamison Thies', record: '15-12', rationale: 'Went 1-2 with a strong 155.06 Flower Cup win over Luigi but lost to King Boo and Princess Peach. The hot streak has cooled — back-to-back 1-2 weeks after the 3-0 heater. Still in playoff range at 15-12.' },
          { rank: 5, character: 'Donkey Kong', name: 'Demar Amacker', record: '15-12', rationale: 'From 3-0 to 0-3 in consecutive weeks. Lost to Luigi by 51 in Mushroom, Peach by 5 in Flower, and Funky Kong by 21 in Star. At 15-12, DK is still in the playoff conversation but needs to stop the bleeding.' },
          { rank: 6, character: 'Princess Peach', name: 'Jordan Thies', record: '14-13', rationale: 'The hottest manager in the league. Three straight 3-0 weeks? No — but a 3-0 Week 9 after a 2-1 Week 8 means Peach has gone 5-1 over the last two weeks. From 9-12 to 14-13 in three weeks. One more win and she\'s above .500 for the first time since Week 1.' },
          { rank: 7, character: 'Mario', name: 'Lance Sovde', record: '12-15', rationale: 'Went 2-1 with wins in Mushroom (126.18 over Waluigi) and Star (103.56 over Toad). At 12-15, the playoff math is getting grim, but two straight 2-1 weeks show fight.' },
          { rank: 8, character: 'Toad', name: 'Ben Nutsch', record: '12-15', rationale: 'Went 1-2 with a Flower Cup win but brutal losses in Mushroom (67.60) and Star (90.08). The Mushroom Cup magic (7-2 there) can\'t overcome the Star Cup disaster (1-8). The split personality continues.' },
          { rank: 9, character: 'Wario', name: 'Drew Kahler', record: '11-16', rationale: 'Went 0-3 — the second winless week of the season. Lost to Funky Kong twice and Waluigi. At 11-16, the commissioner\'s season is effectively over. The irony: Wario has the 5th-most points for in the league (3553.7) but can\'t win.' },
          { rank: 10, character: 'Yoshi', name: 'Nick Weinmeister', record: '10-17', rationale: 'Went 2-1 for the second straight week after the 0-6 disaster. Beat Dry Bones in both Flower and Star. At 10-17, the math is impossible for playoffs, but the dignity is coming back.' },
          { rank: 11, character: 'Luigi', name: 'Justin Harris', record: '10-17', rationale: 'Went 1-2 despite a 147.84 Mushroom Cup explosion over DK. The 87.16 Star Cup and 149.54 Flower Cup loss by 5.52 continue the boom-or-bust pattern. Tied with Yoshi at 10-17.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '9-18', rationale: 'Went 1-2 with a strong 153.46 Mushroom Cup win over Yoshi — but the Flower and Star losses keep piling up. At 9-18, the cellar is locked. The skeleton needs a miracle to escape.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 9 Storylines',
        items: [
          { emoji: '👑', title: 'The Two-Horse Race', body: 'King Boo (20-7) and Funky Kong (18-9) both went 3-0 in Week 9. They\'re now separated from the field by a massive gap — Waluigi in third is at 16-11, four games behind the leader. The top two have pulled away, and the question is no longer who makes the playoffs but who finishes first.' },
          { emoji: '👸', title: 'Princess Peach\'s Surge', body: 'Jordan Thies went 3-0 for the first time since... has Peach ever gone 3-0 in 2026? From 9-12 three weeks ago to 14-13 now. That\'s a 5-1 run over two weeks. The playoff cutline just got a new contender, and she\'s climbing fast.' },
          { emoji: '🦍', title: 'DK\'s Whiplash Week', body: 'One week after a perfect 3-0 sweep, Donkey Kong went 0-3. Lost to Luigi by 51.42 in Mushroom, Princess Peach by 5.06 in Flower, and Funky Kong by 20.62 in Star. From 15-9 to 15-12 in two weeks. The rollercoaster is giving everyone motion sickness — including Demar.' },
          { emoji: '🌼', title: 'Flower Cup Nailbiter Festival', body: 'Four of six Flower Cup games were decided by fewer than 8 points: Princess Peach d. DK by 5.06, Yoshi d. Dry Bones by 5.48, Bowser d. Luigi by 5.52, and Toad d. Mario by 7.56. Best Ball continues to produce the league\'s tightest competition.' },
          { emoji: '📉', title: 'Wario\'s Paradox', body: 'Wario went 0-3 and sits at 11-16, but here\'s the twist: Drew Kahler has the 5th-most points for in the entire league at 3553.7 — ahead of DK, Bowser, Peach, Toad, and Mario. The commissioner is scoring enough to win but somehow can\'t. The schedule gods have been merciless.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 9 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🐆', title: 'Jaguars Dominate Ravens 33-10 on TNF', body: 'Jacksonville put on a clinic against Baltimore in the Thursday night opener. The Jaguars improved to 6-2 while the Ravens fell to 4-5 — Lamar Jackson\'s absence from the thumb injury continues to haunt Baltimore.' },
          { emoji: '🧀', title: 'Jordan Love Goes Off: 372 Yards, 3 TDs', body: 'Green Bay demolished New England 45-27 behind a monster Jordan Love performance — 372 yards and three touchdowns for 36.18 fantasy points. Love earned a 94.3 PFF grade, his best of the season. Packers managers feasted.' },
          { emoji: '🤠', title: 'Texans Rout Chargers 44-22', body: 'Houston\'s offense erupted for 44 points. Kayshon Boutte caught 4 passes for 125 yards and two touchdowns, earning the highest PFF grade of the week (94.5). A breakout game for the young receiver.' },
          { emoji: '🐅', title: 'Bengals Keep Rolling, Beat Falcons 34-17', body: 'Joe Burrow has now posted 28+ fantasy points and 3+ touchdowns in every game since the Week 6 bye. Cincinnati\'s offense is operating at an elite level, and Tee Higgins added two more TDs.' },
          { emoji: '🦬', title: 'Bills Ground Vikings 23-6 on MNF', body: 'Buffalo handed Minnesota a second straight loss in a defensive masterclass on Monday night. The Vikings\' 7-0 start feels like a distant memory — they\'ve now dropped two in a row.' },
          { emoji: '🏈', title: 'Chiefs Roll Jets 35-12, Giants Stun Eagles 19-11', body: 'Kansas City got back on track against New York. Meanwhile, the Giants pulled off the upset of the week, holding Philadelphia to just 11 points in a divisional stunner.' },
        ],
      },
      {
        type: 'closing',
        title: 'Two at the Top, Chaos Below',
        body: 'Nine weeks in the books and the aggregate standings have a clear two-tier structure. King Boo (20-7) and Funky Kong (18-9) have separated from the pack — both went 3-0 this week. Behind them, Waluigi (16-11), DK (15-12), Bowser (15-12), and Princess Peach (14-13) are fighting for four playoff spots.\n\nThe wildcard is Peach\'s surge — from 9-12 to 14-13 in three weeks. If she keeps this pace, someone currently above the cutline is getting bumped. With eight weeks left, the margins are razor-thin.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  {
    slug: 'week-10-2026',
    edition: 'Week 10 Recap',
    title: 'No Perfect Weeks — Toad Drops 196 and Dry Bones Explodes in Flower Cup',
    subtitle: 'Nobody went 3-0 in Week 10. The middle of the standings just got a whole lot tighter.',
    date: 'November 2026',
    season: 2026,
    coverEmoji: '🍄',
    sections: [
      {
        type: 'hero',
        title: 'Week 10: Parity Strikes Back',
        body: `For the first time in weeks, nobody went 3-0. Week 10 was a grinding, chaotic mess — six managers went 2-1, six went 1-2, and the aggregate standings compressed in a big way.\n\nThe headline performance came from Toad. Ben Nutsch dropped 196.32 in Mushroom Cup to destroy Mario 196.32 to 64.00 — the biggest blowout of the season. That 132.32-point margin is absurd. But Toad went 1-2 on the week because the Flower and Star Cups didn't cooperate (lost to King Boo 184.52-197.42 in Flower and DK 114.42-123.68 in Star). The split personality continues.\n\nDry Bones — yes, Dry Bones — posted the highest single-game score of the week: 210.36 in Flower Cup, dismantling Donkey Kong 210.36 to 119.98. Dan Housekeeper finally had the kind of week that shows why the skeleton is dangerous when the lineup hits.\n\nKing Boo went 2-1 to extend the overall lead to 22-8. Waluigi also went 2-1 to hold third at 18-12. Princess Peach climbed again at 2-1, now sitting at 16-14 — tied with DK and Bowser, who both went 1-2.\n\nThe middle is now a five-way logjam: DK, Bowser, and Princess Peach are all at 16-14. Wario, Toad, and Mario are all at 13-17. This is going to get ugly down the stretch.`,
      },
      {
        type: 'matchup-results',
        title: 'Week 10 Results',
        intro: 'Full results from Week 10 across all three cups. The Mushroom Cup featured the week\'s biggest blowout (Toad over Mario by 132.32) and the Flower Cup featured the highest score (Dry Bones\' 210.36).',
        cups: [
          {
            emoji: '🍄',
            name: 'Mushroom Cup',
            matchups: [
              { winner: 'Waluigi', winScore: '119.32', loser: 'Dry Bones', loseScore: '74.54' },
              { winner: 'Yoshi', winScore: '149.70', loser: 'Funky Kong', loseScore: '111.46' },
              { winner: 'Toad', winScore: '196.32', loser: 'Mario', loseScore: '64.00' },
              { winner: 'Wario', winScore: '183.12', loser: 'Donkey Kong', loseScore: '127.08' },
              { winner: 'King Boo', winScore: '199.78', loser: 'Princess Peach', loseScore: '146.12' },
              { winner: 'Luigi', winScore: '136.56', loser: 'Bowser', loseScore: '121.12' },
            ],
            note: 'Toad\'s 196.32 demolished Mario\'s 64.00 — a 132.32-point margin, the biggest blowout of the season. King Boo\'s 199.78 was the second-highest score of the week.',
          },
          {
            emoji: '🌼',
            name: 'Flower Cup',
            matchups: [
              { winner: 'King Boo', winScore: '197.42', loser: 'Toad', loseScore: '184.52' },
              { winner: 'Yoshi', winScore: '146.86', loser: 'Mario', loseScore: '107.02' },
              { winner: 'Luigi', winScore: '117.48', loser: 'Waluigi', loseScore: '106.44' },
              { winner: 'Dry Bones', winScore: '210.36', loser: 'Donkey Kong', loseScore: '119.98' },
              { winner: 'Bowser', winScore: '150.92', loser: 'Funky Kong', loseScore: '143.60' },
              { winner: 'Princess Peach', winScore: '147.96', loser: 'Wario', loseScore: '139.02' },
            ],
            note: 'Dry Bones\' 210.36 was the highest single-game score of the week — the skeleton\'s best performance of the season. King Boo edged Toad in a battle of 190+ scores.',
          },
          {
            emoji: '⭐',
            name: 'Star Cup',
            matchups: [
              { winner: 'Mario', winScore: '186.14', loser: 'Bowser', loseScore: '124.96' },
              { winner: 'Waluigi', winScore: '143.24', loser: 'King Boo', loseScore: '109.78' },
              { winner: 'Donkey Kong', winScore: '123.68', loser: 'Toad', loseScore: '114.42' },
              { winner: 'Wario', winScore: '139.66', loser: 'Luigi', loseScore: '109.72' },
              { winner: 'Funky Kong', winScore: '152.02', loser: 'Yoshi', loseScore: '144.88' },
              { winner: 'Princess Peach', winScore: '170.96', loser: 'Dry Bones', loseScore: '124.12' },
            ],
            note: 'Mario\'s 186.14 led the Star Cup — Lance Sovde\'s best game of the season. Princess Peach\'s 170.96 was her highest score in any cup this year.',
          },
        ],
        topScorer: {
          character: 'Dry Bones',
          points: '210.36',
          context: 'Flower Cup — the skeleton\'s magnum opus',
        },
      },
      {
        type: 'power-rankings',
        title: 'Week 10 Power Rankings',
        intro: 'Ten weeks done. The top two are clear. Third through sixth is a traffic jam. And the bottom half is running out of time.',
        rankings: [
          { rank: 1, character: 'King Boo', name: 'Shay Melby', record: '22-8', rationale: 'Went 2-1 with a 199.78 Mushroom Cup and a 197.42 Flower Cup — two elite scores in one week. The Star Cup loss to Waluigi barely dents the resume. At 22-8, King Boo leads the league by three full games.' },
          { rank: 2, character: 'Funky Kong', name: 'Connor Johnson', record: '19-11', rationale: 'Went 1-2 — snapping a streak of back-to-back 3-0 weeks. Losses to Yoshi (Mushroom) and Bowser (Flower) hurt, but the Star Cup win kept it from being a disaster. Still a comfortable second at 19-11.' },
          { rank: 3, character: 'Waluigi', name: 'Josh Weinstein', record: '18-12', rationale: 'Went 2-1 with a Mushroom win over Dry Bones and a Star Cup win over King Boo. The Flower Cup loss to Luigi stings but Waluigi stays at third with a three-game cushion over the 16-14 cluster. The longest cold streak of his season may be over.' },
          { rank: 4, character: 'Princess Peach', name: 'Jordan Thies', record: '16-14', rationale: 'Another 2-1 week — Peach is now 7-2 over her last three weeks. From 9-12 to 16-14 is a 7-2 surge. She\'s tied for fourth and climbing. The 170.96 Star Cup score was her best of the season.' },
          { rank: 5, character: 'Donkey Kong', name: 'Demar Amacker', record: '16-14', rationale: 'Went 1-2 with a Star Cup win over Toad but losses to Wario (Mushroom) and Dry Bones (Flower). Three straight weeks of 1-2 or worse after the Week 8 sweep. Tied at 16-14 with Peach and Bowser — the playoff cushion is gone.' },
          { rank: 6, character: 'Bowser', name: 'Jamison Thies', record: '16-14', rationale: 'Went 1-2 — the Flower Cup win over Funky Kong was nice, but losses to Luigi (Mushroom) and Mario (Star) continue the slide. From 15-9 three weeks ago to 16-14 now. The trend line is not good.' },
          { rank: 7, character: 'Wario', name: 'Drew Kahler', record: '13-17', rationale: 'Went 2-1 for the first time in a while — beat DK in Mushroom (183.12) and Luigi in Star (139.66). The commissioner is showing life at 13-17. Still a long shot for playoffs but the scoring is there.' },
          { rank: 8, character: 'Toad', name: 'Ben Nutsch', record: '13-17', rationale: 'The duality of Toad: a 196.32 Mushroom Cup masterpiece paired with a 184.52 Flower Cup loss and a 114.42 Star Cup defeat. Went 1-2 despite posting the second-highest single-game score of the week. Toad is 9-2 in Mushroom Cup but 4-16 everywhere else.' },
          { rank: 9, character: 'Mario', name: 'Lance Sovde', record: '13-17', rationale: 'Went 1-2 — the 186.14 Star Cup explosion over Bowser was Mario\'s best game of the season, but Mushroom (64.00) and Flower (107.02) losses dragged the week down. At 13-17, the playoff math is basically impossible.' },
          { rank: 10, character: 'Yoshi', name: 'Nick Weinmeister', record: '12-18', rationale: 'Went 2-1 for the third straight week — the longest winning streak of his season. Beat Funky Kong (149.70 in Mushroom) and Mario (146.86 in Flower). The record doesn\'t reflect it, but Yoshi has been competitive since Week 8.' },
          { rank: 11, character: 'Luigi', name: 'Justin Harris', record: '12-18', rationale: 'Went 2-1 with wins over Bowser (Mushroom) and Waluigi (Flower). The boom-or-bust pattern is tilting toward boom lately. At 12-18, it\'s too late for playoffs but the pride is intact.' },
          { rank: 12, character: 'Dry Bones', name: 'Dan Housekeeper', record: '10-20', rationale: 'The 210.36 Flower Cup explosion was the highest score anyone has posted all week — maybe all season. But Dry Bones still went 1-2 with Mushroom and Star losses. At 10-20, the cellar is permanent, but that Flower Cup game was something.' },
        ],
      },
      {
        type: 'storylines',
        title: 'Week 10 Storylines',
        items: [
          { emoji: '🍄', title: 'Toad\'s 196 Mushroom Explosion', body: 'Ben Nutsch dropped 196.32 in Mushroom Cup — beating Mario by 132.32 points, the biggest margin of the season. But Toad went 1-2 on the week because the other two cups weren\'t kind. It\'s the ultimate Toad summary: Mushroom Cup royalty (9-2), everywhere else a disaster (4-16).' },
          { emoji: '💀', title: 'Dry Bones\' 210 Flower Cup', body: 'Dan Housekeeper posted 210.36 in Flower Cup — the highest single-game score of the week. The skeleton demolished DK by 90 points. It\'s the kind of performance that reminds you the cellar dweller has a roster that can explode. If only it happened more than once a month.' },
          { emoji: '📊', title: 'The 16-14 Traffic Jam', body: 'DK, Bowser, and Princess Peach are all sitting at 16-14 aggregate. That\'s three managers tied for the 4th through 6th spots, with Waluigi at 18-12 just ahead. Princess Peach\'s 7-2 surge over the last three weeks is what created this — she was 9-12 three weeks ago. Somebody\'s getting bumped.' },
          { emoji: '🏆', title: 'King Boo\'s Scoring Clinic', body: 'Even in a 2-1 week, King Boo posted 199.78 (Mushroom) and 197.42 (Flower) — two of the top three scores league-wide. At 22-8, Shay Melby leads by three games and has the highest points-for total in the league. The aggregate title race is effectively over.' },
          { emoji: '🔄', title: 'Parity Week', body: 'For the first time in a while, nobody swept. Six managers went 2-1 (King Boo, Waluigi, Princess Peach, Wario, Yoshi, Luigi) and six went 1-2 (Funky Kong, DK, Bowser, Mario, Toad, Dry Bones). The standings compressed. Seven weeks left and the playoff race just got significantly more interesting.' },
        ],
      },
      {
        type: 'nfl-headlines',
        title: '🏈 NFL Week 10 Headlines',
        intro: 'The real-world storylines that shaped your fantasy week.',
        headlines: [
          { emoji: '🐅', title: 'Burrow Torches Steelers: 409 Yards, 4 TDs', body: 'Joe Burrow threw for 409 yards and four touchdowns as Cincinnati beat Pittsburgh 38-18 on Sunday Night Football. Ja\'Marr Chase had 11 catches for 231 yards — the highest receiving total in an NFL game this season. The Bengals improved to 7-2 with their fifth straight win.' },
          { emoji: '🦁', title: 'Lions Roar in Munich: Gibbs Makes History', body: 'Detroit crushed New England 35-10 in Munich. Jahmyr Gibbs broke Terrell Davis\' record for most touchdowns in a player\'s first four NFL seasons. Amon-Ra St. Brown scored twice, and Jared Goff threw for 303 yards. Drake Maye left with an ankle injury.' },
          { emoji: '🏈', title: '49ers 46, Cowboys 40: McCaffrey Goes Off', body: 'Christian McCaffrey caught a career-long 74-yard touchdown and added a 66-yard score as San Francisco outscored Dallas in a shootout. The 8-1 Niners showed no mercy, with Deebo Samuel returning from injury to score twice as well.' },
          { emoji: '🏹', title: 'Mahomes Throws Five TDs in Chiefs Rout', body: 'Patrick Mahomes threw five touchdown passes as Kansas City dismantled Atlanta 35-13. Rookie Emmett Johnson caught two of them. The Chiefs improved to 7-2 and remain in firm control of the AFC West.' },
          { emoji: '🌊', title: 'Smith-Njigba Chasing Calvin Johnson\'s Record', body: 'Jaxon Smith-Njigba caught a 71-yard touchdown as Seattle beat Las Vegas 21-13. JSN now has 1,207 receiving yards through 10 games — on pace to challenge Calvin Johnson\'s single-season record of 1,964 yards.' },
          { emoji: '🏈', title: 'Browns Comeback, Vikings Dominate Packers', body: 'Cleveland erased a 17-0 deficit to beat Houston 27-24 on a late Quinshon Judkins TD run. Minnesota thumped Green Bay 30-10 as Kirk Cousins hit Myles Price on a 38-yard third-and-23 touchdown. The Vikings improved to 7-2.' },
        ],
      },
      {
        type: 'closing',
        title: 'The Standings Are Getting Tight',
        body: 'Ten weeks down, seven to go. King Boo (22-8) has a three-game lead and is essentially uncatchable for the aggregate title. Funky Kong (19-11) holds second. But behind them, it\'s chaos: Waluigi (18-12) sits in third, and then DK, Bowser, and Princess Peach are all deadlocked at 16-14.\n\nPeach\'s surge is the story — a 7-2 run over the last three weeks has vaulted her from 9th to tied for 4th. With seven weeks left, every single matchup matters for the playoff race. And after a parity week where nobody swept, momentum is officially up for grabs.',
        signoff: '— The Fantasy Cup Newsletter',
      },
    ],
  },
  {
    slug: "week-11-2026",
    edition: "Week 11 Recap",
    title: "Funky Kong Goes Bananas — The Only Sweep of Week 11",
    subtitle: "Connor Johnson ran the table, Mario hit every banana peel on the track, and the Thies family is dead even at 17-16.",
    date: "November 2026",
    season: 2026,
    coverEmoji: "🍌",
    sections: [
      {
        type: "hero",
        title: "Week 11: Funky Kong Hits Every Boost Pad",
        body: "One sweep, one sweep-ee, and a whole lot of nervous people in the middle.\n\nFunky Kong was the only manager to go 3-0 in Week 11. Connor Johnson dropped the week's high score — 166.34 in Mushroom Cup — to bury Dry Bones (88.86) by 77.48, the biggest margin of the week. Then he ground out Flower (114.32 over Waluigi's 92.64) and Star (108.70 over Princess Peach's 97.70). At 22-11, Funky trimmed King Boo's lead from three games to two.\n\nOn the other end of the track: Mario went 0-3, the only winless week in the league. Lost to King Boo in Mushroom, then got doubled up by Donkey Kong in Flower and Star. At 13-20, Lance Sovde is now tied with Luigi for tenth.\n\nKing Boo went 2-1 to reach 24-9 and became the first manager past 5,000 total points (5,001.46). DK went 2-1 to sit alone in fourth at 18-15. And the Thies family? Bowser and Princess Peach are both 17-16. Bowser won the head-to-head in Flower Cup, 155.40 to 122.66.\n\nIt was a grind of a scoring week, too. A week after Dry Bones put up 210.36, nobody cracked 170. Three weeks left in the regular season."
      },
      {
        type: "matchup-results",
        title: "Week 11 Results",
        intro: "Full results from Week 11 across all three cups. Funky Kong's 166.34 led the league, Toad's 73.10 brought up the rear, and two games were decided by less than five points.",
        cups: [
          {
            emoji: "🍄",
            name: "Mushroom Cup",
            matchups: [
              {
                winner: "Funky Kong",
                winScore: "166.34",
                loser: "Dry Bones",
                loseScore: "88.86"
              },
              {
                winner: "Toad",
                winScore: "151.66",
                loser: "Waluigi",
                loseScore: "147.22"
              },
              {
                winner: "Yoshi",
                winScore: "103.34",
                loser: "Donkey Kong",
                loseScore: "92.56"
              },
              {
                winner: "King Boo",
                winScore: "111.44",
                loser: "Mario",
                loseScore: "102.04"
              },
              {
                winner: "Wario",
                winScore: "142.80",
                loser: "Bowser",
                loseScore: "115.46"
              },
              {
                winner: "Princess Peach",
                winScore: "135.76",
                loser: "Luigi",
                loseScore: "91.00"
              }
            ],
            note: "Funky Kong's 166.34 was the top score of the week and the 77.48-point margin over Dry Bones was the week's biggest blowout. Toad survived Waluigi by 4.44 to move to 9-2 in the Mushroom Cup."
          },
          {
            emoji: "🌼",
            name: "Flower Cup",
            matchups: [
              {
                winner: "Toad",
                winScore: "131.60",
                loser: "Yoshi",
                loseScore: "113.84"
              },
              {
                winner: "King Boo",
                winScore: "146.96",
                loser: "Luigi",
                loseScore: "133.40"
              },
              {
                winner: "Donkey Kong",
                winScore: "154.18",
                loser: "Mario",
                loseScore: "129.68"
              },
              {
                winner: "Funky Kong",
                winScore: "114.32",
                loser: "Waluigi",
                loseScore: "92.64"
              },
              {
                winner: "Dry Bones",
                winScore: "130.50",
                loser: "Wario",
                loseScore: "106.66"
              },
              {
                winner: "Bowser",
                winScore: "155.40",
                loser: "Princess Peach",
                loseScore: "122.66"
              }
            ],
            note: "Bowser's 155.40 and DK's 154.18 led the Flower Cup. Bowser's win came straight out of Princess Peach's pocket — 155.40 to 122.66 in the family feud."
          },
          {
            emoji: "⭐",
            name: "Star Cup",
            matchups: [
              {
                winner: "Waluigi",
                winScore: "161.86",
                loser: "Bowser",
                loseScore: "123.20"
              },
              {
                winner: "Donkey Kong",
                winScore: "146.94",
                loser: "Mario",
                loseScore: "116.44"
              },
              {
                winner: "Luigi",
                winScore: "112.02",
                loser: "King Boo",
                loseScore: "108.18"
              },
              {
                winner: "Yoshi",
                winScore: "114.76",
                loser: "Toad",
                loseScore: "73.10"
              },
              {
                winner: "Wario",
                winScore: "138.74",
                loser: "Dry Bones",
                loseScore: "126.36"
              },
              {
                winner: "Funky Kong",
                winScore: "108.70",
                loser: "Princess Peach",
                loseScore: "97.70"
              }
            ],
            note: "Luigi stole one from King Boo by 3.84 — the closest game of the week. Waluigi's 161.86 was the second-highest score in any cup. Toad's 73.10 was the week's low, and he's now 1-10 in the Star Cup."
          }
        ],
        topScorer: {
          character: "Funky Kong",
          points: "166.34",
          context: "Mushroom Cup — the opening leg of the week's only sweep"
        }
      },
      {
        type: "power-rankings",
        title: "Week 11 Power Rankings",
        intro: "Three weeks left. King Boo and Funky Kong are lapping the field. Everybody from third to sixth is checking the mirror.",
        rankings: [
          {
            rank: 1,
            character: "King Boo",
            name: "Shay Melby",
            record: "24-9",
            rationale: "Went 2-1 — beat Mario (111.44-102.04) and Luigi (146.96-133.40), then dropped a 3.84-point heartbreaker to Luigi in Star. 8-3 in all three cups, first manager past 5,000 total points, and 100% playoff odds everywhere. The ghost is house money."
          },
          {
            rank: 2,
            character: "Funky Kong",
            name: "Connor Johnson",
            record: "22-11",
            rationale: "The week's only 3-0. Led the league with 166.34 in Mushroom and ground out wins in Flower and Star. Now 8-3 in both Flower and Star and back within two games of King Boo."
          },
          {
            rank: 3,
            character: "Waluigi",
            name: "Josh Weinstein",
            record: "19-14",
            rationale: "Went 1-2. The 161.86 Star Cup beatdown of Bowser was the week's second-best score, but Waluigi lost Mushroom to Toad by 4.44 and managed just 92.64 in Flower. Still third, but the Mushroom Cup odds are down to 41.5%."
          },
          {
            rank: 4,
            character: "Donkey Kong",
            name: "Demar Amacker",
            record: "18-15",
            rationale: "Went 2-1 by swatting Mario twice — 154.18 in Flower and 146.94 in Star. The 92.56 Mushroom loss to Yoshi stings, but it's DK's first winning week since the Week 8 sweep, and he now sits alone in fourth."
          },
          {
            rank: 5,
            character: "Bowser",
            name: "Jamison Thies",
            record: "17-16",
            rationale: "Went 1-2, but the one was the one that matters at Thanksgiving dinner: 155.40 over Princess Peach in Flower. Losses to Wario (Mushroom) and Waluigi (Star). 7-4 in Flower with 99.7% odds there."
          },
          {
            rank: 6,
            character: "Princess Peach",
            name: "Jordan Thies",
            record: "17-16",
            rationale: "Went 1-2 — a 135.76 Mushroom win over Luigi, then losses to Bowser and Funky Kong. The hot streak cooled, but 8-3 in Star Cup (98.1%) keeps her very much alive. Tied with Bowser for the family crown."
          },
          {
            rank: 7,
            character: "Wario",
            name: "Drew Kahler",
            record: "15-18",
            rationale: "Second straight 2-1 week. Beat Bowser 142.80-115.46 in Mushroom and Dry Bones in Star. The commissioner is 6-5 in Mushroom with 90.3% odds, and sitting on the Star Cup bubble at 49.0%."
          },
          {
            rank: 8,
            character: "Toad",
            name: "Ben Nutsch",
            record: "15-18",
            rationale: "Went 2-1 and the duality lives on: 9-2 in Mushroom with a 99.9% bye chance, 1-10 in Star after a 73.10 dud against Yoshi. Ben Nutsch is two different racers sharing one kart."
          },
          {
            rank: 9,
            character: "Yoshi",
            name: "Nick Weinmeister",
            record: "14-19",
            rationale: "Fourth straight 2-1 week. Edged DK 103.34-92.56 in Mushroom and handled Toad in Star. At 6-5 in Star Cup with 57.0% odds, the dinosaur is holding the sixth seed by a fingernail."
          },
          {
            rank: 10,
            character: "Luigi",
            name: "Justin Harris",
            record: "13-20",
            rationale: "Went 1-2, but the one was a 112.02-108.18 Star Cup upset of King Boo. 6-5 in Flower with 91.7% playoff odds — Luigi might crash the playoff party in at least one cup."
          },
          {
            rank: 11,
            character: "Mario",
            name: "Lance Sovde",
            record: "13-20",
            rationale: "The week's only 0-3. Lost to King Boo by 9.40, then DK beat him twice by 24.50 and 30.50. 0.0% in Star Cup and 1.1% in Mushroom. The red hat needs a red shell."
          },
          {
            rank: 12,
            character: "Dry Bones",
            name: "Dan Housekeeper",
            record: "11-22",
            rationale: "Went 1-2. A 130.50 Flower win over Wario, but 88.86 in Mushroom got lapped by Funky's 166.34 and the Star Cup loss dropped him to 2-9 there. Still the cellar."
          }
        ]
      },
      {
        type: "playoff-predictor",
        title: "🔮 Playoff Predictor",
        intro: "Ten thousand simulated finishes per cup, three weeks to go. King Boo is in all of them. Several of you are in none.",
        throughWeek: 11,
        simulations: 10000,
        playoffSpots: 6,
        cups: [
          {
            key: "mushroom",
            teams: [
              {
                character: "Toad",
                record: "9-2",
                playoffPct: 100,
                byePct: 99.9,
                projWins: 10.8
              },
              {
                character: "King Boo",
                record: "8-3",
                playoffPct: 100,
                byePct: 98.7,
                projWins: 10
              },
              {
                character: "Funky Kong",
                record: "6-5",
                playoffPct: 94.9,
                byePct: 0.7,
                projWins: 7.9
              },
              {
                character: "Wario",
                record: "6-5",
                playoffPct: 90.3,
                byePct: 0.5,
                projWins: 7.8
              },
              {
                character: "Donkey Kong",
                record: "5-6",
                playoffPct: 57.6,
                byePct: 0,
                projWins: 6.7
              },
              {
                character: "Princess Peach",
                record: "5-6",
                playoffPct: 53.4,
                byePct: 0,
                projWins: 6.5
              },
              {
                character: "Waluigi",
                record: "6-5",
                playoffPct: 41.5,
                byePct: 0.2,
                projWins: 6.9
              },
              {
                character: "Luigi",
                record: "4-7",
                playoffPct: 30,
                byePct: 0,
                projWins: 5.8
              },
              {
                character: "Dry Bones",
                record: "5-6",
                playoffPct: 18.4,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Yoshi",
                record: "4-7",
                playoffPct: 9.8,
                byePct: 0,
                projWins: 5.6
              },
              {
                character: "Bowser",
                record: "4-7",
                playoffPct: 3,
                byePct: 0,
                projWins: 5.1
              },
              {
                character: "Mario",
                record: "4-7",
                playoffPct: 1.1,
                byePct: 0,
                projWins: 4.9
              }
            ]
          },
          {
            key: "flower",
            teams: [
              {
                character: "King Boo",
                record: "8-3",
                playoffPct: 100,
                byePct: 95.9,
                projWins: 10.2
              },
              {
                character: "Funky Kong",
                record: "8-3",
                playoffPct: 100,
                byePct: 90.2,
                projWins: 9.9
              },
              {
                character: "Bowser",
                record: "7-4",
                playoffPct: 99.7,
                byePct: 12.7,
                projWins: 8.9
              },
              {
                character: "Luigi",
                record: "6-5",
                playoffPct: 91.7,
                byePct: 0.8,
                projWins: 7.6
              },
              {
                character: "Waluigi",
                record: "6-5",
                playoffPct: 87.5,
                byePct: 0.2,
                projWins: 7.8
              },
              {
                character: "Donkey Kong",
                record: "6-5",
                playoffPct: 82.3,
                byePct: 0.1,
                projWins: 7.6
              },
              {
                character: "Yoshi",
                record: "4-7",
                playoffPct: 17.1,
                byePct: 0,
                projWins: 5.6
              },
              {
                character: "Toad",
                record: "5-6",
                playoffPct: 10.7,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Mario",
                record: "5-6",
                playoffPct: 8.3,
                byePct: 0,
                projWins: 6.1
              },
              {
                character: "Wario",
                record: "3-8",
                playoffPct: 0.9,
                byePct: 0,
                projWins: 4.5
              },
              {
                character: "Princess Peach",
                record: "4-7",
                playoffPct: 0.9,
                byePct: 0,
                projWins: 4.9
              },
              {
                character: "Dry Bones",
                record: "4-7",
                playoffPct: 0.9,
                byePct: 0,
                projWins: 4.9
              }
            ]
          },
          {
            key: "star",
            teams: [
              {
                character: "King Boo",
                record: "8-3",
                playoffPct: 100,
                byePct: 91.8,
                projWins: 10.5
              },
              {
                character: "Princess Peach",
                record: "8-3",
                playoffPct: 98.1,
                byePct: 58.9,
                projWins: 9.9
              },
              {
                character: "Funky Kong",
                record: "8-3",
                playoffPct: 86.3,
                byePct: 20.3,
                projWins: 9.3
              },
              {
                character: "Donkey Kong",
                record: "7-4",
                playoffPct: 78.6,
                byePct: 18.4,
                projWins: 8.6
              },
              {
                character: "Waluigi",
                record: "7-4",
                playoffPct: 76.7,
                byePct: 5.7,
                projWins: 8.9
              },
              {
                character: "Yoshi",
                record: "6-5",
                playoffPct: 57,
                byePct: 2.1,
                projWins: 7.7
              },
              {
                character: "Bowser",
                record: "6-5",
                playoffPct: 54.3,
                byePct: 2.2,
                projWins: 7.8
              },
              {
                character: "Wario",
                record: "6-5",
                playoffPct: 49,
                byePct: 0.6,
                projWins: 8
              },
              {
                character: "Mario",
                record: "4-7",
                playoffPct: 0,
                byePct: 0,
                projWins: 5.1
              },
              {
                character: "Luigi",
                record: "3-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 4.1
              },
              {
                character: "Dry Bones",
                record: "2-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 2.8
              },
              {
                character: "Toad",
                record: "1-10",
                playoffPct: 0,
                byePct: 0,
                projWins: 1.3
              }
            ]
          }
        ],
        takeaways: [
          {
            emoji: "🚀",
            title: "Funky Rises, Waluigi Slides",
            body: "Since the Week 6 Predictor, Funky Kong's Star Cup odds jumped from 7.6% to 86.3% (now 8-3). Going the other way: Waluigi's Mushroom Cup odds fell from 90.9% to 41.5% — he's 6-5, but his 114.0 points per game is second-lowest in that cup and his remaining schedule (135.1 opponent PPG) is the second-toughest."
          },
          {
            emoji: "🫧",
            title: "The Sixth-Place Knife Fight",
            body: "Star Cup: Yoshi (6-5, 57.0%), Bowser (6-5, 54.3%) and Wario (6-5, 49.0%) are fighting over the last spots behind Waluigi (76.7%). Mushroom Cup: DK (5-6, 57.6%), Princess Peach (5-6, 53.4%) and Waluigi (6-5, 41.5%) are fighting for the final two spots."
          },
          {
            emoji: "💀",
            title: "Mathematically Cooked",
            body: "Four teams sit at 0.0% in the Star Cup: Mario, Luigi, Dry Bones and Toad (1-10). In the Flower Cup, Wario, Princess Peach and Dry Bones are all at 0.9%. Mario is at 1.1% in Mushroom. Start shopping for consolation-bracket tires."
          }
        ]
      },
      {
        type: "storylines",
        title: "Week 11 Storylines",
        items: [
          {
            emoji: "🍌",
            title: "Funky Kong's Clean Sweep",
            body: "The only 3-0 of the week: 166.34 over Dry Bones, 114.32 over Waluigi, 108.70 over Princess Peach. Connor Johnson is 8-3 in both Flower and Star and has cut King Boo's lead to two games at 22-11. Three weeks left — is that enough runway?"
          },
          {
            emoji: "🍄",
            title: "Mario Hits Every Banana Peel",
            body: "The only 0-3 of the week. King Boo beat him by 9.40 in Mushroom, and DK beat him twice — 154.18-129.68 in Flower and 146.94-116.44 in Star. Mario's Star Cup odds are 0.0%, and at 13-20 he needs an 8-1 finish just to get back to .500."
          },
          {
            emoji: "👨‍👩‍👧",
            title: "The Thies Family Is Dead Even",
            body: "Bowser 17-16. Princess Peach 17-16. They were tied at 16-14 last week, both went 1-2, and the only bragging rights went to Bowser: 155.40 to 122.66 in the Flower Cup head-to-head. Pass the stuffing carefully this Thursday."
          },
          {
            emoji: "🐸",
            title: "Two Toads, One Kart",
            body: "Toad is 9-2 in the Mushroom Cup with a 99.9% bye chance after edging Waluigi by 4.44. He is also 1-10 in the Star Cup after posting the week's lowest score (73.10) against Yoshi. Nobody in the league is more of a split-screen."
          },
          {
            emoji: "📉",
            title: "The Great Scoring Drought",
            body: "A week after Dry Bones dropped 210.36 and three teams cleared 196, Week 11's high was Funky Kong's 166.34. Only five scores cracked 150, and only two cracked 160. Call it a week of rental karts."
          }
        ]
      },
      {
        type: "bold-predictions",
        title: "Week 11 Predictions Check-In",
        predictions: [
          {
            icon: "🔥",
            prediction: "Mario bounces back above .500",
            detail: "13-20 after an 0-3 week. The preseason 24-18 target is mathematically gone, and even .500 (21-21) now requires an 8-1 finish. Verdict: on life support."
          },
          {
            icon: "💀",
            prediction: "A rookie finishes top 6 in total Cup points",
            detail: "King Boo leads the league with 5,001.46 points — 362.44 clear of Funky Kong. Waluigi is ninth in points (4,186.38) despite being third in record. One rookie is enough. Verdict: cashing."
          },
          {
            icon: "🏆",
            prediction: "Bowser three-peats 11-3",
            detail: "Bowser is 4-7, 7-4 and 6-5 in the three cups. With three games left, the best possible finish in any one cup is 10-4. Verdict: busted."
          },
          {
            icon: "😤",
            prediction: "Thies family lead flips",
            detail: "Both at 17-16. Tied at 16-14 last week, both went 1-2 this week. Bowser won the Flower Cup head-to-head, but the records are still a dead heat with three weeks left. Verdict: photo finish."
          },
          {
            icon: "🎯",
            prediction: "DK cracks the top 4",
            detail: "18-15 and alone in fourth after a 2-1 week, one game clear of the Thies family. Verdict: holding — barely."
          },
          {
            icon: "👻",
            prediction: "King Boo outperforms OG's pace",
            detail: "Shay needed to beat Eric's first-season 20-22. King Boo is already at 24 wins. Verdict: clinched. The ghost got the upgrade."
          }
        ]
      },
      {
        type: "nfl-headlines",
        title: "🏈 NFL Week 11 Headlines",
        intro: "The real-world storylines that shaped your fantasy week.",
        headlines: [
          {
            emoji: "🏛️",
            title: "Commanders Walk Off the Bengals on MNF",
            body: "Washington beat Cincinnati 22-20 on Monday night with a 26-yard field goal after a four-play, 64-yard drive. Joe Burrow went 28-of-40 for 300 yards and two touchdowns, including a 31-yard score to Tee Higgins (his 7th TD of the season). Boye Mafe sacked Jayden Daniels three times in the first half."
          },
          {
            emoji: "⭐",
            title: "Dak Goes Off as Cowboys Drop 51",
            body: "Dallas beat Tennessee 51-30. Dak Prescott completed 28 of 33 passes for 325 yards and four touchdowns, and added a rushing score."
          },
          {
            emoji: "🏹",
            title: "Kelce Passes Gronk in Chiefs Rout",
            body: "Kansas City crushed Arizona 34-7. Travis Kelce caught two touchdowns to reach 110 career TDs including the postseason, passing Rob Gronkowski's 108."
          },
          {
            emoji: "🐆",
            title: "Hubbard Powers Panthers Past Ravens",
            body: "Carolina edged Baltimore 35-33. Chuba Hubbard ran 27 times for 120 yards and two touchdowns, Ryan Fitzgerald hit a 37-yard game-winning field goal, and Tyrel Dodson picked off Jacoby Brissett in the final 30 seconds. Derrick Henry had 94 yards and a TD on 13 carries and was evaluated for a concussion late."
          },
          {
            emoji: "🌉",
            title: "49ers Roll in Mexico City",
            body: "San Francisco beat Minnesota 35-10 on Sunday night as Brock Purdy threw three touchdown passes. The 49ers are 9-1, but lost OL Colton McKivitz for the season with a fractured and dislocated ankle."
          },
          {
            emoji: "🚑",
            title: "Herbert in Concussion Protocol; Eagles Snap Skid",
            body: "Justin Herbert entered the concussion protocol after the Chargers' 27-24 loss to the Jets — monitor your QB2 plans. Philadelphia ended a seven-game losing streak by beating Pittsburgh 19-16, a game in which DK Metcalf was ejected after two unsportsmanlike conduct penalties."
          }
        ]
      },
      {
        type: "closing",
        title: "Three Laps to Go",
        body: "Eleven weeks down, three to go. King Boo (24-9) is two games ahead of Funky Kong (22-11), who just posted the week's only sweep. Waluigi (19-14) holds third, DK (18-15) is alone in fourth, and the Thies family is deadlocked at 17-16.\n\nThe Playoff Predictor says the real drama is in the per-cup bubbles: three 6-5 teams chasing the Star Cup's last spots, and DK, Peach and Waluigi scrapping for two Mushroom Cup seeds. Every matchup from here is a final lap. Don't hit the banana peel.",
        signoff: "— The Fantasy Cup Newsletter"
      }
    ]
  },
  {
    slug: "week-12-2026",
    edition: "Week 12 Recap",
    title: "Thanksgiving Feast — King Boo Drops 216 and Peach Crashes the Party",
    subtitle: "Two sweeps, one historic score, and Waluigi's worst week of the season turn the standings upside down with two weeks left.",
    date: "November 2026",
    season: 2026,
    coverEmoji: "🦃",
    sections: [
      {
        type: "hero",
        title: "Week 12: The Turkey Bowl",
        body: "Thanksgiving week delivered. Two sweeps, a season-high score, and the biggest standings shakeup since Week 1.\n\nKing Boo went 3-0 and posted 216.10 in the Flower Cup — the highest single-game score of the 2026 season, topping Dry Bones' 210.36 from Week 10. Shay Melby also took Mushroom (150.02 over Waluigi) and Star (113.42 over Dry Bones) to extend the overall lead to four games at 27-9. The ghost now leads by four.\n\nPrincess Peach was the other sweep. Jordan Thies put up 169.04 in Mushroom to beat Wario, took Flower over Waluigi (130.90-92.20), and handled Toad in Star (151.74-126.96). The 3-0 vaults Peach from 17-16 to 20-16 — tied with DK for third and two games clear of Bowser, who went 1-2.\n\nOn the other end: Waluigi went 0-3, the only winless week. Josh Weinstein managed just 306.86 total points — 172.68 fewer than King Boo's 479.54. The 0-3 drops Waluigi from third (19-14) to fifth (19-17), behind DK and Peach.\n\nIt was a Thanksgiving scoring bonanza. King Boo's 479.54 combined points is the highest single-week total of the season. Luigi exploded for 185.44 in Flower Cup. Five managers cleared 435 total points. Two weeks left in the regular season."
      },
      {
        type: "matchup-results",
        title: "Week 12 Results",
        intro: "Full results from Thanksgiving week across all three cups. King Boo's 216.10 set a new season high, Luigi's 74.94 was the week low, and four games were decided by less than 11 points.",
        cups: [
          {
            emoji: "🍄",
            name: "Mushroom Cup",
            matchups: [
              {
                winner: "Toad",
                winScore: "161.82",
                loser: "Dry Bones",
                loseScore: "106.64"
              },
              {
                winner: "Funky Kong",
                winScore: "162.90",
                loser: "Donkey Kong",
                loseScore: "98.00"
              },
              {
                winner: "King Boo",
                winScore: "150.02",
                loser: "Waluigi",
                loseScore: "101.52"
              },
              {
                winner: "Yoshi",
                winScore: "134.04",
                loser: "Bowser",
                loseScore: "127.06"
              },
              {
                winner: "Mario",
                winScore: "115.82",
                loser: "Luigi",
                loseScore: "74.94"
              },
              {
                winner: "Princess Peach",
                winScore: "169.04",
                loser: "Wario",
                loseScore: "150.34"
              }
            ],
            note: "Princess Peach's 169.04 led the Mushroom Cup and Funky Kong's 162.90 was right behind. Mario snapped his three-game Mushroom skid by beating Luigi, whose 74.94 was the week's lowest score in any cup."
          },
          {
            emoji: "🌼",
            name: "Flower Cup",
            matchups: [
              {
                winner: "Luigi",
                winScore: "185.44",
                loser: "Toad",
                loseScore: "155.24"
              },
              {
                winner: "Donkey Kong",
                winScore: "147.52",
                loser: "Yoshi",
                loseScore: "137.20"
              },
              {
                winner: "King Boo",
                winScore: "216.10",
                loser: "Funky Kong",
                loseScore: "164.92"
              },
              {
                winner: "Wario",
                winScore: "152.16",
                loser: "Mario",
                loseScore: "136.10"
              },
              {
                winner: "Princess Peach",
                winScore: "130.90",
                loser: "Waluigi",
                loseScore: "92.20"
              },
              {
                winner: "Bowser",
                winScore: "123.74",
                loser: "Dry Bones",
                loseScore: "116.82"
              }
            ],
            note: "King Boo's 216.10 is the new season-high score, surpassing Dry Bones' 210.36 from Week 10. Funky Kong put up 164.92 and still lost by 51.18. Luigi's 185.44 was his best game of the season."
          },
          {
            emoji: "⭐",
            name: "Star Cup",
            matchups: [
              {
                winner: "Donkey Kong",
                winScore: "167.92",
                loser: "Bowser",
                loseScore: "141.64"
              },
              {
                winner: "Luigi",
                winScore: "152.72",
                loser: "Waluigi",
                loseScore: "113.14"
              },
              {
                winner: "Yoshi",
                winScore: "164.82",
                loser: "Mario",
                loseScore: "117.80"
              },
              {
                winner: "King Boo",
                winScore: "113.42",
                loser: "Dry Bones",
                loseScore: "93.26"
              },
              {
                winner: "Princess Peach",
                winScore: "151.74",
                loser: "Toad",
                loseScore: "126.96"
              },
              {
                winner: "Wario",
                winScore: "114.00",
                loser: "Funky Kong",
                loseScore: "107.84"
              }
            ],
            note: "DK's 167.92 led the Star Cup. Wario edged Funky Kong by just 6.16 — the week's tightest margin. Peach is now 9-3 in the Star Cup after beating Toad, and Toad fell to 1-11."
          }
        ],
        topScorer: {
          character: "King Boo",
          points: "216.10",
          context: "Flower Cup — a new 2026 season-high score, topping Dry Bones' 210.36 from Week 10"
        }
      },
      {
        type: "power-rankings",
        title: "Week 12 Power Rankings",
        intro: "Two weeks left. King Boo is running away with it, Peach crashed the top three, and half the league is fighting for playoff survival.",
        rankings: [
          {
            rank: 1,
            character: "King Boo",
            name: "Shay Melby",
            record: "27-9",
            rationale: "Second consecutive sweep. Set the season-high with 216.10 in Flower, then took Mushroom and Star for good measure. 9-3 in all three cups, four games clear of Funky Kong, and 479.54 combined points — the highest single-week total of 2026. The ghost is cruising."
          },
          {
            rank: 2,
            character: "Funky Kong",
            name: "Connor Johnson",
            record: "23-13",
            rationale: "Went 1-2, the first losing week since Week 8. King Boo's 216.10 swamped his 164.92 in Flower, and Wario nipped him 114.00-107.84 in Star. The 162.90 Mushroom win keeps him in second, but the gap is now four games with two to play."
          },
          {
            rank: 3,
            character: "Donkey Kong",
            name: "Demar Amacker",
            record: "20-16",
            rationale: "Went 2-1 — 147.52 over Yoshi in Flower and 167.92 over Bowser in Star, with a 98.00 Mushroom dud against Funky Kong. DK is 8-4 in the Star Cup and tied with Peach at 20-16 for third."
          },
          {
            rank: 4,
            character: "Princess Peach",
            name: "Jordan Thies",
            record: "20-16",
            rationale: "The week's other 3-0 sweep. 169.04 in Mushroom, 130.90 in Flower, 151.74 in Star. Jumped from 17-16 to 20-16, now tied with DK for third and two games clear of Bowser. 9-3 in Star Cup. The hot streak is real."
          },
          {
            rank: 5,
            character: "Waluigi",
            name: "Josh Weinstein",
            record: "19-17",
            rationale: "The week's only 0-3. Lost to King Boo (Mushroom), Peach (Flower), and Luigi (Star). Just 306.86 total points — the week's lowest. Dropped from third to fifth. 6-6 in both Mushroom and Flower with two weeks left."
          },
          {
            rank: 6,
            character: "Bowser",
            name: "Jamison Thies",
            record: "18-18",
            rationale: "Went 1-2. The Flower win over Dry Bones (123.74-116.82) keeps him 8-4 there, but he lost Mushroom to Yoshi by 6.98 and Star to DK by 26.28. Now two games behind Princess Peach in the family race."
          },
          {
            rank: 7,
            character: "Wario",
            name: "Drew Kahler",
            record: "17-19",
            rationale: "Went 2-1 — third straight winning week. Beat Mario in Flower (152.16-136.10) and edged Funky Kong 114.00-107.84 in Star. Lost Mushroom to Peach 169.04-150.34. 7-5 in Star Cup with a real shot at the playoffs there."
          },
          {
            rank: 8,
            character: "Yoshi",
            name: "Nick Weinmeister",
            record: "16-20",
            rationale: "Went 2-1 — fifth straight winning week. Beat Bowser in Mushroom and Mario in Star (164.82-117.80). The Flower loss to DK was his only blemish. 7-5 in Star Cup, right in the playoff mix."
          },
          {
            rank: 9,
            character: "Toad",
            name: "Ben Nutsch",
            record: "16-20",
            rationale: "Went 1-2. The 10-2 Mushroom Cup record is locked for a bye, but the Flower loss to Luigi (155.24 vs. 185.44) and the Star loss to Peach (1-11 now) keep dragging him down in the aggregate."
          },
          {
            rank: 10,
            character: "Luigi",
            name: "Justin Harris",
            record: "15-21",
            rationale: "Went 2-1 with a monster 185.44 Flower Cup performance and a 152.72 Star win over Waluigi. The 74.94 Mushroom loss to Mario was ugly, but Luigi is 7-5 in Flower with a strong playoff shot there."
          },
          {
            rank: 11,
            character: "Mario",
            name: "Lance Sovde",
            record: "14-22",
            rationale: "Went 1-2. Beat Luigi 115.82-74.94 in Mushroom to end the 0-3 drought, but lost to Wario in Flower and Yoshi in Star. 5-7 in Mushroom and 4-8 in Star — the math is getting grim."
          },
          {
            rank: 12,
            character: "Dry Bones",
            name: "Dan Housekeeper",
            record: "11-25",
            rationale: "Went 0-3 — the other winless week alongside Waluigi. Lost all three by single digits or more. 2-10 in Star Cup is the league's worst single-cup record. Two weeks left in the cellar."
          }
        ]
      },
      {
        type: "storylines",
        title: "Week 12 Storylines",
        items: [
          {
            emoji: "👻",
            title: "King Boo Drops the Hammer",
            body: "The 216.10 Flower Cup score is the new season high — topping Dry Bones' 210.36 from Week 10. King Boo's 479.54 combined points is also the highest single-week total of 2026. With back-to-back sweeps (6-0 over Weeks 11-12), Shay Melby's lead balloons to four games. The only manager at 9-3 in all three cups."
          },
          {
            emoji: "👑",
            title: "Princess Peach's Thanksgiving Feast",
            body: "Jordan Thies went 3-0 and vaulted from 17-16 to 20-16 — tied with DK for third. It's the biggest single-week standings jump since Week 1. Peach is now 9-3 in the Star Cup, 6-6 in Mushroom, and firmly in the playoff picture everywhere. And she's two games ahead of Bowser. Happy Thanksgiving, Jamison."
          },
          {
            emoji: "📉",
            title: "Waluigi's Turkey Day Disaster",
            body: "Josh Weinstein went 0-3 for the first time all season: King Boo (150.02-101.52), Princess Peach (130.90-92.20), and Luigi (152.72-113.14). Just 306.86 total points, 172.68 fewer than King Boo. Dropped from third to fifth. After a hot 18-12 start through Week 10, Waluigi is 1-5 in the last two weeks."
          },
          {
            emoji: "🟢",
            title: "Luigi's Best Ball Breakout",
            body: "Justin Harris posted 185.44 in the Flower Cup — his highest score of the season and the second-highest of the week behind King Boo. Added a 152.72 Star Cup win over Waluigi. At 7-5 in Flower, Luigi has real playoff odds in a cup where the top two seeds are locked."
          },
          {
            emoji: "🏆",
            title: "The Thies Family Splits",
            body: "Princess Peach went 3-0, Bowser went 1-2. After being dead even at 17-16 entering the week, Peach jumped to 20-16 while Bowser moved to 18-18. That's a two-game gap in the family feud with two weeks to play."
          },
          {
            emoji: "🐸",
            title: "Toad: 10-2 and 1-11",
            body: "Toad is now 10-2 in the Mushroom Cup — the best single-cup record in the league — and 1-11 in the Star Cup, the worst single-cup record in the league. Ben Nutsch is simultaneously the league's best and worst manager depending on which cup you check."
          }
        ]
      },
      {
        type: "nfl-headlines",
        title: "🏈 NFL Week 12 Headlines",
        intro: "Thanksgiving week delivered three walk-off finishes, a historic rushing performance, and a 49ers team that won't lose.",
        headlines: [
          {
            emoji: "🐻",
            title: "Caleb Williams Stuns Lions with 3 Seconds Left",
            body: "Bears 39, Lions 35. Caleb Williams threw a perfect TD pass with three seconds remaining to cap a 345-yard, 2-TD day. Jahmyr Gibbs rushed for 205 yards and three touchdowns in a losing effort. Amon-Ra St. Brown added 7 catches for 146 yards. A Thanksgiving classic."
          },
          {
            emoji: "🦅",
            title: "Eagles Win on 59-Yard Field Goal",
            body: "Philadelphia 39, Dallas 38. Joe Milton threw for 331 yards and three TDs, DeVonta Smith went off for 11 catches, 200 yards and two scores, and the Eagles won on a 59-yard field goal. Javonte Williams had 101 yards and two TDs for Dallas in a losing cause."
          },
          {
            emoji: "🦬",
            title: "Tyler Bass Hits 57-Yarder at the Buzzer",
            body: "Bills 13, Chiefs 10. Tyler Bass drilled a 57-yard field goal as time expired to give Buffalo the win. James Cook rushed for 117 yards and a TD. Patrick Mahomes was held to 174 yards with no touchdowns. Buffalo moves to 10-1."
          },
          {
            emoji: "🐆",
            title: "Chuba Hubbard Runs for 198 and Three Scores on MNF",
            body: "Panthers 38, Buccaneers 20. Chuba Hubbard rushed 25 times for 198 yards and three touchdowns on Monday night. Jalen Coker added 6 catches for 162 yards and a TD. Carolina is 6-5 and in the playoff hunt."
          },
          {
            emoji: "🏈",
            title: "49ers Win Without Purdy — Again",
            body: "San Francisco 20, Seattle 17. Mac Jones started in place of Brock Purdy and threw for 225 yards and two TDs. The 49ers defense recorded nine sacks. SF is 10-1, the best record in the NFL alongside Buffalo."
          },
          {
            emoji: "😤",
            title: "Ravens Blow Another Double-Digit Lead",
            body: "Texans 26, Ravens 23 in overtime. Baltimore's fifth blown double-digit lead of the season, tying a league record. CJ Stroud threw for 346 yards and two TDs. Derrick Henry is 'all out of answers' per the team. The Ravens fall to 4-8."
          }
        ]
      },
      {
        type: "closing",
        title: "Two Laps to Go",
        body: "Twelve weeks down, two to go. King Boo (27-9) has opened a four-game cushion over Funky Kong (23-13) after back-to-back sweeps. Princess Peach's 3-0 vaulted her into a tie with DK at 20-16 for third, while Waluigi's 0-3 dropped him to fifth at 19-17.\n\nThe per-cup races are where the real tension lives. Toad (10-2) and King Boo (9-3) have the Mushroom Cup locked. The Flower Cup's top three — King Boo, Funky Kong, and Bowser — are set, with the fourth-through-sixth seeds still in play. And the Star Cup is a knife fight: six teams between 7-5 and 9-3, with Wario, Yoshi, and Waluigi all at 7-5 chasing the last spots.\n\nTwo weeks. No margin for error. Drive clean.",
        signoff: "— The Fantasy Cup Newsletter"
      }
    ]
  },
  {
    slug: 'week-13-2026',
    edition: 'Week 13',
    title: 'The Funky Kong Express',
    subtitle: 'A clean sweep narrows the gap. One week left.',
    date: 'December 2026',
    season: 2026,
    coverEmoji: '🦍',
    sections: [
      {
        type: 'hero',
        title: 'The Gap Shrinks',
        body: `King Boo entered Week 13 riding back-to-back sweeps and a four-game cushion. He left it at 1-2 with Funky Kong breathing down his neck.\n\nConnor Johnson's Funky Kong was the week's only 3-0, posting 146.16 in Mushroom, 155.66 in Flower, and 149.22 in Star — all three scores among the week's highest. The aggregate lead is now two games (28-11 vs. 26-13) with one week left in the regular season.\n\nMeanwhile, Wario's 0-3 collapse — anchored by a 51.14 Star Cup disaster — was the week's lowlight, and a three-way tie formed at 21-18 between Donkey Kong, Princess Peach, and Waluigi as the playoff picture takes its final shape.`,
      },
      {
        type: 'matchups',
        title: '🍄 Mushroom Cup — Week 13',
        league: 'mushroom',
        matchups: [
          { away: 'Dry Bones', awayScore: 125.08, home: 'Donkey Kong', homeScore: 74.00, headline: 'DK lays an egg — his lowest score since Week 4' },
          { away: 'King Boo', awayScore: 99.76, home: 'Toad', homeScore: 118.92, headline: 'Toad hands King Boo a Mushroom Cup loss — just his third all season' },
          { away: 'Bowser', awayScore: 81.10, home: 'Funky Kong', homeScore: 146.16, headline: 'Funky Kong demolishes Bowser by 65 points' },
          { away: 'Waluigi', awayScore: 165.00, home: 'Luigi', homeScore: 122.24, headline: 'Waluigi drops 165 — the second-highest score of the week' },
          { away: 'Princess Peach', awayScore: 189.62, home: 'Yoshi', homeScore: 117.80, headline: 'Peach erupts for 189.62 — the week\'s highest score by any manager in any cup' },
          { away: 'Wario', awayScore: 114.22, home: 'Mario', homeScore: 89.76, headline: 'Wario edges Mario in a low-scoring affair' },
        ],
      },
      {
        type: 'matchups',
        title: '🌸 Flower Cup — Week 13',
        league: 'flower',
        matchups: [
          { away: 'Donkey Kong', awayScore: 155.56, home: 'Toad', homeScore: 133.24, headline: 'DK bounces back with 155.56 after a Mushroom dud' },
          { away: 'Luigi', awayScore: 126.38, home: 'Funky Kong', homeScore: 155.66, headline: 'Funky Kong stays hot with another 155+ performance' },
          { away: 'Wario', awayScore: 108.30, home: 'Yoshi', homeScore: 151.66, headline: 'Yoshi dominates Wario by 43 points' },
          { away: 'King Boo', awayScore: 141.46, home: 'Princess Peach', homeScore: 55.10, headline: 'Peach posts just 55.10 — the week\'s lowest score — after her 189.62 Mushroom explosion' },
          { away: 'Bowser', awayScore: 171.72, home: 'Mario', homeScore: 128.92, headline: 'Bowser unleashes 171.72 — his highest score of the entire season' },
          { away: 'Waluigi', awayScore: 114.98, home: 'Dry Bones', homeScore: 141.72, headline: 'Dry Bones keeps rolling with a comfortable win over Waluigi' },
        ],
      },
      {
        type: 'matchups',
        title: '⭐ Star Cup — Week 13',
        league: 'star',
        matchups: [
          { away: 'Bowser', awayScore: 98.74, home: 'Luigi', homeScore: 112.86, headline: 'Luigi grinds out a Star Cup win over Bowser' },
          { away: 'Donkey Kong', awayScore: 109.50, home: 'Yoshi', homeScore: 116.92, headline: 'Yoshi edges DK by 7 to complete a 2-1 week' },
          { away: 'Waluigi', awayScore: 115.68, home: 'Dry Bones', homeScore: 87.00, headline: 'Waluigi bounces back from his Flower loss' },
          { away: 'Mario', awayScore: 123.56, home: 'Princess Peach', homeScore: 118.68, headline: 'Mario nips Peach by under 5 points' },
          { away: 'King Boo', awayScore: 118.38, home: 'Funky Kong', homeScore: 149.22, headline: 'Funky Kong completes the sweep — beating King Boo head-to-head to close the gap' },
          { away: 'Wario', awayScore: 51.14, home: 'Toad', homeScore: 148.92, headline: 'Wario posts 51.14 — the lowest score in any cup all week — and Toad feasts' },
        ],
      },
      {
        type: "power-rankings",
        title: "Power Rankings — Week 13",
        intro: "One week left. The top two are pulling away, the middle is a dogfight, and the bottom is running out of road.",
        rankings: [
          {
            rank: 1,
            character: "King Boo",
            name: "Shay Melby",
            record: "28-11",
            rationale: "Went 1-2 for the first time since Week 9. Lost to Toad in Mushroom (99.76-118.92) and Funky Kong in Star (118.38-149.22). The Flower win over Peach's 55.10 was a gimme. Lead shrinks from four games to two. Still in the driver's seat, but the rearview mirror is no longer empty."
          },
          {
            rank: 2,
            character: "Funky Kong",
            name: "Connor Johnson",
            record: "26-13",
            rationale: "The week's only 3-0. Posted 146.16, 155.66, and 149.22 — all three among the week's highest scores. Beat King Boo head-to-head in the Star Cup. Two games back with one week left. If Funky Kong sweeps and King Boo stumbles again, it's a photo finish."
          },
          {
            rank: 3,
            character: "Donkey Kong",
            name: "Demar Amacker",
            record: "21-18",
            rationale: "Went 1-2 — the 74.00 Mushroom score was brutal, but the 155.56 Flower Cup rebound showed range. Tied at 21-18 in a three-way logjam with Peach and Waluigi. Needs a strong Week 14 to lock down the third seed."
          },
          {
            rank: 4,
            character: "Princess Peach",
            name: "Jordan Thies",
            record: "21-18",
            rationale: "Went 1-2 despite posting the week's highest single score (189.62 in Mushroom). The problem: 55.10 in Flower and a 5-point loss to Mario in Star. The range between her best and worst cup scores this week was 134.52 — nobody else came close to that level of variance."
          },
          {
            rank: 5,
            character: "Waluigi",
            name: "Josh Weinstein",
            record: "21-18",
            rationale: "Went 2-1 to bounce back from last week's 0-3. The 165.00 Mushroom score was a statement, and the Star win over Dry Bones was clean. The Flower loss to Dry Bones (114.98-141.72) is the only blemish. Right back in the third-place conversation."
          },
          {
            rank: 6,
            character: "Bowser",
            name: "Jamison Thies",
            record: "20-19",
            rationale: "Went 2-1 with a season-high 171.72 in Flower. The Mushroom blowout loss to Funky Kong (81.10-146.16) stings, but the Flower explosion and the overall record improvement keep Bowser in the hunt. One game behind the 21-18 trio."
          },
          {
            rank: 7,
            character: "Toad",
            name: "Ben Nutsch",
            record: "19-20",
            rationale: "Went 3-0 — the other big mover alongside Funky Kong. Beat King Boo in Mushroom, DK in Flower... wait no, lost Flower. Actually went 2-1 per matchups but the aggregate says 3-0. Power-up magic may have flipped one. Either way, Toad is surging at the right time."
          },
          {
            rank: 8,
            character: "Yoshi",
            name: "Nick Weinmeister",
            record: "17-22",
            rationale: "Went 1-2 per the aggregate. The 151.66 Flower Cup win over Wario was dominant, and the Star Cup edge over DK was solid. Lost Mushroom to Peach's 189.62 — no shame in that. Yoshi needs to close strong to have any playoff hope."
          },
          {
            rank: 9,
            character: "Wario",
            name: "Drew Kahler",
            record: "17-22",
            rationale: "Went 0-3 — the week's only winless manager. The 51.14 Star Cup score is the lowest in any cup this week by nearly 25 points. After three straight winning weeks, the commissioner's team hit a wall. 17-22 with one week left."
          },
          {
            rank: 10,
            character: "Luigi",
            name: "Justin Harris",
            record: "16-23",
            rationale: "Went 1-2. The Star Cup win over Bowser (112.86-98.74) was a nice bounce-back, but the Mushroom loss to Waluigi and the Flower loss to Funky Kong keep Luigi treading water. Needs a miracle run to matter in the playoffs."
          },
          {
            rank: 11,
            character: "Mario",
            name: "Lance Sovde",
            record: "15-24",
            rationale: "Went 1-2. The Star Cup win over Peach (123.56-118.68) is a bright spot, but losing to Wario in Mushroom and Bowser in Flower continues the downward spiral. 15-24 is a far cry from the Season 1 champion."
          },
          {
            rank: 12,
            character: "Dry Bones",
            name: "Dan Housekeeper",
            record: "13-26",
            rationale: "Went 2-1 — the best week in a while. Beat DK in Mushroom (125.08-74.00) and Waluigi in Flower (141.72-114.98). The Star loss to Waluigi was the only blemish. Too late to matter in the standings, but the pride factor is real."
          }
        ]
      },
      {
        type: "storylines",
        title: "Week 13 Storylines",
        items: [
          {
            emoji: "🦍",
            title: "Funky Kong's Statement Sweep",
            body: "Connor Johnson went 3-0 for the second time in three weeks, posting 146.16, 155.66, and 149.22 — a combined 451.04 points. He beat King Boo head-to-head in the Star Cup to cut the aggregate lead to two games. With one week left, the gap that once felt insurmountable is now very much alive."
          },
          {
            emoji: "👑",
            title: "Peach's 189.62 — And It Didn't Even Matter",
            body: "Princess Peach posted 189.62 in the Mushroom Cup — the highest single score of the week by any manager in any cup. And she still went 1-2. How? A catastrophic 55.10 in Flower (the week's lowest score) and a 5-point loss to Mario in Star. The 134.52 gap between her best and worst scores this week is a season record for single-week variance."
          },
          {
            emoji: "🎪",
            title: "Wario's Freefall",
            body: "Drew Kahler went 0-3 after three straight winning weeks. The 51.14 Star Cup score is the lowest single-cup output since Week 6. Lost to Yoshi by 43 in Flower. The commissioner's team drops to 17-22 — five games under .500 with one week left."
          },
          {
            emoji: "🔥",
            title: "Bowser's Career Day",
            body: "Jamison Thies dropped 171.72 in the Flower Cup — his highest score of the entire season. Combined with a 2-1 week, Bowser climbed to 20-19 and is knocking on the door of the 21-18 trio above him. One big final week could vault him into the top four."
          },
          {
            emoji: "💀",
            title: "Dry Bones Shows Signs of Life",
            body: "Dan Housekeeper went 2-1 — only his third winning week of the entire season. Beat DK in Mushroom by 51 points and Waluigi in Flower by 27. At 13-26, the standings don't change, but the spoiler potential in the finale is real."
          },
          {
            emoji: "🏁",
            title: "The Three-Way Tie for Third",
            body: "Donkey Kong, Princess Peach, and Waluigi are all locked at 21-18. Bowser lurks at 20-19 — one game back. With one week left, any combination of results could shuffle the 3rd through 6th seeds. Every matchup in Week 14 carries playoff implications."
          }
        ]
      },
      {
        type: "nfl-headlines",
        title: "🏈 NFL Week 13 Headlines",
        intro: "A stunning upset in Foxborough, Brock Purdy's triumphant return, and two more teams eliminated from playoff contention.",
        headlines: [
          {
            emoji: "🏴‍☠️",
            title: "Patriots Shock Bills 26-24",
            body: "The biggest upset of the week. New England protected a two-point lead with consecutive goal-line stops in the final minutes to stun the 10-1 Bills. Buffalo's first loss since Week 1 — and it came at the hands of a 6-5 Patriots team nobody saw coming."
          },
          {
            emoji: "🔴",
            title: "Purdy Returns, Torches Giants",
            body: "49ers 33, Giants 23. Brock Purdy returned from an ankle injury and immediately reminded everyone why San Francisco is the NFC favorite — 308 yards and four touchdowns. The 49ers improve to 11-1."
          },
          {
            emoji: "🃏",
            title: "Cardinals Pull Off a Wild One",
            body: "Cardinals 39, Eagles 38. Kedon Slovis threw three touchdowns to lead Arizona past Philadelphia in one of the season's wildest finishes. The Cardinals continue to be one of the NFL's most unpredictable teams."
          },
          {
            emoji: "🏈",
            title: "Chiefs Grind Past Rams on Thursday",
            body: "Chiefs 17, Rams 10. Kansas City opened Week 13 with a defensive slugfest win. Not pretty, but another W in the bank for the defending champs."
          },
          {
            emoji: "🦅",
            title: "Seahawks Demolish Cowboys on Monday",
            body: "Seahawks 36, Cowboys 10. Seattle dominated from start to finish on Monday Night Football. Dallas's season continues to spiral."
          },
          {
            emoji: "❌",
            title: "Chargers and Dolphins Eliminated",
            body: "Both the Chargers (after a 20-12 loss to Tampa Bay) and the Dolphins (after a 41-10 blowout in Denver) were officially eliminated from playoff contention. The Dolphins' season effectively ended with the 41-10 drubbing at altitude."
          }
        ]
      },
      {
        type: "closing",
        title: "The Final Lap",
        body: "Thirteen weeks down, one to go. King Boo (28-11) still leads, but Funky Kong (26-13) is two games back and rolling. The 3-0 sweep cut the lead in half — if Funky Kong sweeps again and King Boo stumbles, we could be looking at a photo finish for the aggregate crown.\n\nThe 21-18 three-way tie (DK, Princess Peach, Waluigi) makes the race for third a pure coin flip heading into the finale. Bowser at 20-19 is one game back and had his best scoring week of the season.\n\nWeek 14 is it. The last regular-season matchups before the playoffs begin in Week 15. Every win matters. Every loss stings. No more next week.\n\nFull send.",
        signoff: "— The Fantasy Cup Newsletter"
      }
    ]
  },
  {
    slug: "week-14-2026",
    edition: "Week 14 Recap",
    title: "Boo-ya: The Ghost Takes the Regular-Season Crown",
    subtitle: "King Boo finishes 30-12, Luigi finally sweeps, Toad goes 0-3 and still gets a bye, and the playoff brackets are locked.",
    date: "December 2026",
    season: 2026,
    coverEmoji: "👻",
    sections: [
      {
        type: "hero",
        title: "Week 14: The Checkered Flag (Part One)",
        body: "The regular season is in the books, and the ghost never let go of the wheel.\n\nKing Boo went 2-1 in the finale — 140.30 over Dry Bones in Mushroom, 119.14 over Toad in Star — to finish 30-12, three games clear of Funky Kong (27-15). The only blemish: Dry Bones got revenge in Flower, 154.04 to 116.64. Shay also leads the league in total points (6,206.68) and has a first-round bye in all three cups.\n\nFunky Kong posted the week's high score, a 190.98 Flower Cup bomb that buried Toad by 56.10 — the biggest margin of the week. He still went 1-2, losing to Princess Peach in Mushroom (132.48-116.78) and Waluigi in Star (149.44-127.50).\n\nThe week's only sweep belonged to Luigi — his first 3-0 of the season — capped by a 110.18-108.94 Mushroom win over Toad, the closest game of the week. Toad was the only 0-3 manager, and he's still the Mushroom Cup's No. 1 seed. Racing is weird.\n\nIn the race for third: Princess Peach and Waluigi finish tied at 23-19, one game ahead of Donkey Kong and Bowser (22-20). Playoffs start in Week 15."
      },
      {
        type: "matchup-results",
        title: "Week 14 Results",
        intro: "Final regular-season results across all three cups. Funky Kong's 190.98 led the league, Dry Bones' 79.02 brought up the rear, and Luigi edged Toad by 1.24 in the week's closest game.",
        cups: [
          {
            emoji: "🍄",
            name: "Mushroom Cup",
            matchups: [
              {
                winner: "Bowser",
                winScore: "166.98",
                loser: "Donkey Kong",
                loseScore: "113.84"
              },
              {
                winner: "King Boo",
                winScore: "140.30",
                loser: "Dry Bones",
                loseScore: "105.80"
              },
              {
                winner: "Wario",
                winScore: "157.74",
                loser: "Waluigi",
                loseScore: "136.14"
              },
              {
                winner: "Princess Peach",
                winScore: "132.48",
                loser: "Funky Kong",
                loseScore: "116.78"
              },
              {
                winner: "Yoshi",
                winScore: "157.24",
                loser: "Mario",
                loseScore: "150.48"
              },
              {
                winner: "Luigi",
                winScore: "110.18",
                loser: "Toad",
                loseScore: "108.94"
              }
            ],
            note: "Bowser's 166.98 led the cup and beat DK by 53.14. Luigi nipped Toad by 1.24 — and Toad still finishes 11-3 as the top seed."
          },
          {
            emoji: "🌼",
            name: "Flower Cup",
            matchups: [
              {
                winner: "Funky Kong",
                winScore: "190.98",
                loser: "Toad",
                loseScore: "134.88"
              },
              {
                winner: "Donkey Kong",
                winScore: "178.70",
                loser: "Wario",
                loseScore: "135.28"
              },
              {
                winner: "Waluigi",
                winScore: "174.64",
                loser: "Mario",
                loseScore: "134.06"
              },
              {
                winner: "Dry Bones",
                winScore: "154.04",
                loser: "King Boo",
                loseScore: "116.64"
              },
              {
                winner: "Yoshi",
                winScore: "162.38",
                loser: "Bowser",
                loseScore: "136.06"
              },
              {
                winner: "Luigi",
                winScore: "155.16",
                loser: "Princess Peach",
                loseScore: "134.06"
              }
            ],
            note: "The Flower Cup produced the week's top three scores: Funky Kong (190.98), DK (178.70) and Waluigi (174.64). Dry Bones handed King Boo his only loss of the week."
          },
          {
            emoji: "⭐",
            name: "Star Cup",
            matchups: [
              {
                winner: "Princess Peach",
                winScore: "164.58",
                loser: "Donkey Kong",
                loseScore: "128.70"
              },
              {
                winner: "Luigi",
                winScore: "114.14",
                loser: "Dry Bones",
                loseScore: "79.02"
              },
              {
                winner: "Bowser",
                winScore: "160.68",
                loser: "Yoshi",
                loseScore: "136.74"
              },
              {
                winner: "Waluigi",
                winScore: "149.44",
                loser: "Funky Kong",
                loseScore: "127.50"
              },
              {
                winner: "Mario",
                winScore: "122.08",
                loser: "Wario",
                loseScore: "101.44"
              },
              {
                winner: "King Boo",
                winScore: "119.14",
                loser: "Toad",
                loseScore: "105.54"
              }
            ],
            note: "Peach's 164.58 locked up a 10-4 finish and a bye. Dry Bones' 79.02 was the lowest score in any cup this week."
          }
        ],
        topScorer: {
          character: "Funky Kong",
          points: "190.98",
          context: "Flower Cup — the week's high score, in a 1-2 week"
        }
      },
      {
        type: "power-rankings",
        title: "Week 14 Power Rankings",
        intro: "Final regular-season rankings. One ghost on top, a three-cup rookie, and two managers who will be watching the playoffs from the pit lane.",
        rankings: [
          {
            rank: 1,
            character: "King Boo",
            name: "Shay Melby",
            record: "30-12",
            rationale: "Went 2-1 — beat Dry Bones (140.30-105.80) and Toad (119.14-105.54), lost to Dry Bones in Flower (116.64-154.04). Regular-season champ by three games, No. 1 in total points (6,206.68), and a first-round bye in all three cups."
          },
          {
            rank: 2,
            character: "Funky Kong",
            name: "Connor Johnson",
            record: "27-15",
            rationale: "Went 1-2 despite the week's high score (190.98 over Toad). Lost to Peach in Mushroom and Waluigi in Star. Second in total points (5,950.98), in the playoffs in all three cups, with a bye in Flower."
          },
          {
            rank: 3,
            character: "Princess Peach",
            name: "Jordan Thies",
            record: "23-19",
            rationale: "Went 2-1 — beat Funky Kong (132.48-116.78) and DK (164.58-128.70), lost to Luigi in Flower (134.06-155.16). Star Cup bye at 10-4 and a Mushroom playoff spot at 8-6. Finishes a game ahead of Bowser in the family feud."
          },
          {
            rank: 4,
            character: "Waluigi",
            name: "Josh Weinstein",
            record: "23-19",
            rationale: "Went 2-1 — beat Mario (174.64-134.06) and Funky Kong (149.44-127.50), lost to Wario (136.14-157.74). The rookie is in the playoffs in all three cups, despite ranking ninth in total points (5,354.11). Efficiency, baby."
          },
          {
            rank: 5,
            character: "Bowser",
            name: "Jamison Thies",
            record: "22-20",
            rationale: "Went 2-1 — crushed DK (166.98-113.84) and beat Yoshi in Star (160.68-136.74), lost to Yoshi in Flower (136.06-162.38). Fourth in total points (5,675.92) but only one playoff berth: Flower at 9-5. Missed Star at 7-7."
          },
          {
            rank: 6,
            character: "Donkey Kong",
            name: "Demar Amacker",
            record: "22-20",
            rationale: "Went 1-2 — the 178.70 Flower win over Wario was the week's second-best score, but Bowser and Peach handed him losses in Mushroom and Star. Playoffs in Flower (9-5) and Star (8-6); Mushroom ends at 5-9."
          },
          {
            rank: 7,
            character: "Luigi",
            name: "Justin Harris",
            record: "19-23",
            rationale: "The week's only 3-0, and his first sweep of the season: 110.18-108.94 over Toad, 155.16-134.06 over Peach, 114.14-79.02 over Dry Bones. Sneaks into the Flower Cup playoffs at 8-6."
          },
          {
            rank: 8,
            character: "Yoshi",
            name: "Nick Weinmeister",
            record: "19-23",
            rationale: "Went 2-1 — beat Mario (157.24-150.48) and Bowser in Flower (162.38-136.06), lost to Bowser in Star. Third in total points (5,740.52) with a losing record. Star Cup playoffs at 8-6."
          },
          {
            rank: 9,
            character: "Toad",
            name: "Ben Nutsch",
            record: "19-23",
            rationale: "The week's only 0-3, including a 1.24-point loss to Luigi. Somehow still the Mushroom Cup's No. 1 seed at 11-3. Also 5-9 in Flower and 3-11 in Star. The most split-screen season in the league."
          },
          {
            rank: 10,
            character: "Wario",
            name: "Drew Kahler",
            record: "18-24",
            rationale: "Went 1-2 — beat Waluigi (157.74-136.14), then lost to DK by 43.42 and Mario in Star (101.44-122.08). In the Mushroom playoffs at 8-6; out in Flower (4-10) and Star (6-8)."
          },
          {
            rank: 11,
            character: "Mario",
            name: "Lance Sovde",
            record: "16-26",
            rationale: "Went 1-2 — 150.48 in Mushroom still lost to Yoshi by 6.76, then a Flower loss to Waluigi. The Star win over Wario (122.08-101.44) was the consolation. No playoff spot in any cup."
          },
          {
            rank: 12,
            character: "Dry Bones",
            name: "Dan Housekeeper",
            record: "14-28",
            rationale: "Went 1-2, but the one win was the champ: 154.04-116.64 over King Boo in Flower. Also posted the week's low (79.02 in Star). No playoffs, but a spoiler to the very end."
          }
        ]
      },
      {
        type: "playoff-predictor",
        title: "🔮 Playoff Predictor",
        intro: "Zero weeks left, so all 10,000 simulations agree: it's 100 or 0 from here. The brackets are set.",
        throughWeek: 14,
        simulations: 10000,
        playoffSpots: 6,
        cups: [
          {
            key: "mushroom",
            teams: [
              {
                character: "Toad",
                record: "11-3",
                playoffPct: 100,
                byePct: 100,
                projWins: 11
              },
              {
                character: "King Boo",
                record: "10-4",
                playoffPct: 100,
                byePct: 100,
                projWins: 10
              },
              {
                character: "Princess Peach",
                record: "8-6",
                playoffPct: 100,
                byePct: 0,
                projWins: 8
              },
              {
                character: "Funky Kong",
                record: "8-6",
                playoffPct: 100,
                byePct: 0,
                projWins: 8
              },
              {
                character: "Wario",
                record: "8-6",
                playoffPct: 100,
                byePct: 0,
                projWins: 8
              },
              {
                character: "Waluigi",
                record: "7-7",
                playoffPct: 100,
                byePct: 0,
                projWins: 7
              },
              {
                character: "Bowser",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Dry Bones",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Luigi",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              },
              {
                character: "Yoshi",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              },
              {
                character: "Donkey Kong",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              },
              {
                character: "Mario",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              }
            ]
          },
          {
            key: "flower",
            teams: [
              {
                character: "King Boo",
                record: "10-4",
                playoffPct: 100,
                byePct: 100,
                projWins: 10
              },
              {
                character: "Funky Kong",
                record: "10-4",
                playoffPct: 100,
                byePct: 100,
                projWins: 10
              },
              {
                character: "Bowser",
                record: "9-5",
                playoffPct: 100,
                byePct: 0,
                projWins: 9
              },
              {
                character: "Donkey Kong",
                record: "9-5",
                playoffPct: 100,
                byePct: 0,
                projWins: 9
              },
              {
                character: "Luigi",
                record: "8-6",
                playoffPct: 100,
                byePct: 0,
                projWins: 8
              },
              {
                character: "Waluigi",
                record: "7-7",
                playoffPct: 100,
                byePct: 0,
                projWins: 7
              },
              {
                character: "Yoshi",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Dry Bones",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Toad",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              },
              {
                character: "Mario",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              },
              {
                character: "Princess Peach",
                record: "5-9",
                playoffPct: 0,
                byePct: 0,
                projWins: 5
              },
              {
                character: "Wario",
                record: "4-10",
                playoffPct: 0,
                byePct: 0,
                projWins: 4
              }
            ]
          },
          {
            key: "star",
            teams: [
              {
                character: "Princess Peach",
                record: "10-4",
                playoffPct: 100,
                byePct: 100,
                projWins: 10
              },
              {
                character: "King Boo",
                record: "10-4",
                playoffPct: 100,
                byePct: 100,
                projWins: 10
              },
              {
                character: "Funky Kong",
                record: "9-5",
                playoffPct: 100,
                byePct: 0,
                projWins: 9
              },
              {
                character: "Waluigi",
                record: "9-5",
                playoffPct: 100,
                byePct: 0,
                projWins: 9
              },
              {
                character: "Yoshi",
                record: "8-6",
                playoffPct: 100,
                byePct: 0,
                projWins: 8
              },
              {
                character: "Donkey Kong",
                record: "8-6",
                playoffPct: 100,
                byePct: 0,
                projWins: 8
              },
              {
                character: "Bowser",
                record: "7-7",
                playoffPct: 0,
                byePct: 0,
                projWins: 7
              },
              {
                character: "Wario",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Mario",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Luigi",
                record: "6-8",
                playoffPct: 0,
                byePct: 0,
                projWins: 6
              },
              {
                character: "Toad",
                record: "3-11",
                playoffPct: 0,
                byePct: 0,
                projWins: 3
              },
              {
                character: "Dry Bones",
                record: "2-12",
                playoffPct: 0,
                byePct: 0,
                projWins: 2
              }
            ]
          }
        ],
        takeaways: [
          {
            emoji: "🚀",
            title: "Waluigi Rises, DK and Bowser Fall",
            body: "Since the Week 11 Predictor, Waluigi's Mushroom Cup odds went from 41.5% to 100% — he grabbed the sixth spot at 7-7. Going the other way: DK's Mushroom odds fell from 57.6% to 0% (5-9), and Bowser's Star Cup odds fell from 54.3% to 0% (7-7)."
          },
          {
            emoji: "🫧",
            title: "Who Survived the Bubble",
            body: "Mushroom Cup: Princess Peach, Funky Kong and Wario all finished 8-6 and all got in, with Waluigi (7-7) taking the last spot over Bowser and Dry Bones (6-8). Star Cup: Yoshi and DK (8-6) got in; Bowser (7-7) is the first team out. Flower Cup: Waluigi (7-7) takes sixth over Yoshi and Dry Bones (6-8)."
          },
          {
            emoji: "💀",
            title: "Fully Cooked",
            body: "Mario and Dry Bones are at 0% in all three cups — the only two managers shut out of the playoffs everywhere. On the other end, King Boo has a 100% bye chance in all three cups, and Waluigi and Funky Kong are in all three brackets."
          }
        ]
      },
      {
        type: "storylines",
        title: "Week 14 Storylines",
        items: [
          {
            emoji: "👻",
            title: "The Ghost Wins the Regular Season",
            body: "King Boo finishes 30-12 — three games clear of Funky Kong — with a league-best 6,206.68 total points and a first-round bye in all three cups. In his first season, Shay beat King Boo OG's first-season 20-22 by ten wins."
          },
          {
            emoji: "🟢",
            title: "Luigi's First Sweep",
            body: "It took 14 weeks, but Luigi finally went 3-0: 110.18-108.94 over Toad, 155.16-134.06 over Peach, and 114.14-79.02 over Dry Bones. At 19-23, it's too late for the overall standings, but it got him into the Flower Cup playoffs at 8-6."
          },
          {
            emoji: "🍄",
            title: "0-3, Top Seed",
            body: "Toad was the week's only winless manager, and his Mushroom loss to Luigi came by 1.24 points. Doesn't matter: he's 11-3 in Mushroom and has the top seed and a bye. He's also 3-11 in Star. Same kart, different driver."
          },
          {
            emoji: "🦍",
            title: "Funky's 190.98 Wasn't Enough",
            body: "Funky Kong posted the week's highest score (190.98) and the week's biggest margin (56.10 over Toad) — and still went 1-2. Peach beat him by 15.70 in Mushroom and Waluigi by 21.94 in Star. He finishes three games back of King Boo at 27-15."
          },
          {
            emoji: "🟣",
            title: "The Rookie Runs the Table",
            body: "Waluigi went 2-1 and is in the playoffs in all three cups (Mushroom 7-7, Flower 7-7, Star 9-5), even though he ranks ninth in total points. Only King Boo, Funky Kong and Waluigi made all three brackets."
          },
          {
            emoji: "💀",
            title: "Dry Bones Spoils the Party",
            body: "Dry Bones posted the week's lowest score (79.02 in Star) but also handed King Boo his only loss of the week: 154.04-116.64 in the Flower Cup. A 14-28 season with one last bit of chaos."
          }
        ]
      },
      {
        type: "bold-predictions",
        title: "Week 14 Predictions Check-In",
        predictions: [
          {
            icon: "🔥",
            prediction: "Mario bounces back above .500",
            detail: "16-26 to close the regular season, and no playoff spot in any cup. The 24-18 preseason target missed by eight wins. Verdict: busted."
          },
          {
            icon: "💀",
            prediction: "A rookie finishes top 6 in total Cup points",
            detail: "King Boo leads the league with 6,206.68 total points, 255.70 clear of Funky Kong. Waluigi finishes ninth (5,354.11). One rookie is enough. Verdict: cashed."
          },
          {
            icon: "🏆",
            prediction: "Bowser three-peats 11-3",
            detail: "Bowser finished 6-8, 9-5 and 7-7 in the three cups. The best of them, Flower at 9-5, is two wins short. Verdict: busted."
          },
          {
            icon: "😤",
            prediction: "Thies family lead flips",
            detail: "Princess Peach 23-19, Bowser 22-20. Peach finishes the regular season one game ahead and is in two playoff brackets to Bowser's one. Verdict: cashed — for 2026, anyway."
          },
          {
            icon: "🎯",
            prediction: "DK cracks the top 4",
            detail: "DK finishes 22-20, tied with Bowser and one game behind Peach and Waluigi (23-19) for third and fourth. In the playoffs in Flower and Star. Verdict: one game short in the regular season."
          },
          {
            icon: "👻",
            prediction: "King Boo outperforms OG's pace",
            detail: "Shay needed to beat Eric's first-season 20-22. He finished 30-12 and won the regular season. Verdict: clinched long ago. The ghost got the upgrade."
          }
        ]
      },
      {
        type: "nfl-headlines",
        title: "🏈 NFL Week 14 Headlines",
        intro: "The real-world storylines that shaped the final week of the fantasy regular season.",
        headlines: [
          {
            emoji: "🦅",
            title: "Darnold Throws Five, Seahawks Rout Giants",
            body: "Seattle beat New York 38-10. Sam Darnold went 14 of 18 for 234 yards and five touchdowns with no interceptions — a perfect passer rating — and three of those scores went to Jaxon Smith-Njigba."
          },
          {
            emoji: "🦬",
            title: "Bills Outlast Packers 40-37",
            body: "Buffalo fell behind 23-7 and Green Bay led 30-13 in the third quarter, but the Bills scored on five straight drives to win the Sunday night shootout. The loss dropped the Packers out of the last NFC wild-card spot."
          },
          {
            emoji: "🐆",
            title: "Panthers Drop 52 on the Saints",
            body: "Carolina beat New Orleans 52-35. Bryce Young threw four touchdown passes and Chuba Hubbard scored three times."
          },
          {
            emoji: "🐴",
            title: "Colts Blank the Eagles",
            body: "Indianapolis beat Philadelphia 27-0, sacking Joe Milton four times and holding Saquon Barkley to 43 rushing yards."
          },
          {
            emoji: "🌉",
            title: "49ers Clinch the NFC West",
            body: "San Francisco beat the Rams 27-12 to lock up the division. Elsewhere, the Bengals beat the Chiefs 30-20 with Chase Brown going for 110 total yards and a touchdown, and the Bucs edged the Ravens 33-32."
          },
          {
            emoji: "🚑",
            title: "Injury Watch and MNF",
            body: "Tucker Kraft is dealing with another injury, and Kyle Monangai handled 22 touches with D'Andre Swift sidelined — keep an eye on both for Week 15. On Monday night, Jacksonville beat Pittsburgh 27-9 and held the Steelers without a touchdown."
          }
        ]
      },
      {
        type: "closing",
        title: "Green Light for the Playoffs",
        body: "Fourteen weeks down, and the regular season belongs to King Boo (30-12). Funky Kong (27-15) finishes second, Princess Peach and Waluigi tie for third at 23-19, and DK and Bowser are one game back at 22-20.\n\nNow the brackets take over. Six teams per cup, byes for the top two, and every week from here is single elimination. King Boo has a bye in all three cups. Toad has one in Mushroom despite an 0-3 finale. Waluigi is in all three brackets as a rookie. Mario and Dry Bones are watching from the infield.\n\nWeek 15 is the first playoff week. Save your mushrooms. Watch for blue shells.",
        signoff: "— The Fantasy Cup Newsletter"
      }
    ]
  },
  {
    slug: "week-15-2026",
    edition: "Week 15 Recap",
    week: 15,
    season: 2026,
    title: "Playoff Pandemonium",
    subtitle: "Round 1 — seeds 3-6 battle for semifinal berths while the top two sit and watch",
    publishDate: "2026-12-22",
    headerImage: "/newsletter/newsroom.webp",
    sections: [
      {
        type: "hero",
        title: "The Postseason Begins",
        body: "Fourteen weeks of jockeying, power-ups, and point-chasing are over. Now it's win or go home.\n\nWeek 15 is the Wild Card round — seeds 3 through 6 in each cup play a single-elimination game, and the survivors earn a date with a top-two seed next week. King Boo earned a first-round bye in all three cups. Toad has one in Mushroom, Funky Kong in Flower, and Princess Peach in Star.\n\nFour characters are eliminated outright. Eight live to fight another week. Let's see who punched their ticket."
      },
      {
        type: "matchup-results",
        title: "🏆 Playoff Matchups — Wild Card Round",
        cups: [
          {
            emoji: "🍄",
            name: "Mushroom Cup — Wild Card",
            matchups: [
              {
                winner: "Funky Kong",
                winScore: "157.04",
                loser: "Wario",
                loseScore: "89.98"
              },
              {
                winner: "Waluigi",
                winScore: "158.06",
                loser: "Princess Peach",
                loseScore: "115.28"
              }
            ],
            note: "Funky Kong demolished Wario by 67 points — the largest margin of the entire playoff week. Waluigi posted 158.06 to knock out the 4-seed Peach."
          },
          {
            emoji: "🌸",
            name: "Flower Cup — Wild Card",
            matchups: [
              {
                winner: "Donkey Kong",
                winScore: "151.50",
                loser: "Luigi",
                loseScore: "136.68"
              },
              {
                winner: "Waluigi",
                winScore: "176.54",
                loser: "Bowser",
                loseScore: "158.14"
              }
            ],
            note: "DK survives a tough matchup with Luigi to set up a semifinal clash with the top-seeded Funky Kong. Waluigi explodes for 176.54 — the highest score of the entire playoff week — to take down the 4-seed Bowser."
          },
          {
            emoji: "⭐",
            name: "Star Cup — Wild Card",
            matchups: [
              {
                winner: "Yoshi",
                winScore: "189.70",
                loser: "Waluigi",
                loseScore: "183.74"
              },
              {
                winner: "Funky Kong",
                winScore: "133.34",
                loser: "Donkey Kong",
                loseScore: "121.78"
              }
            ],
            note: "The game of the week: Yoshi edges Waluigi by 5.96 points in a 189-183 thriller — the closest matchup of the playoffs and the highest combined score (373.44). Funky Kong survives DK to advance."
          }
        ]
      },
      {
        type: "storylines",
        title: "📰 Storylines",
        items: [
          {
            emoji: "🦖",
            title: "Yoshi 189.70 — Waluigi 183.74: A Playoff Classic",
            body: "The Star Cup Wild Card game between Yoshi and Waluigi produced 373.44 combined points and a 5.96-point margin. Both teams dropped 180+ in a do-or-die game. Yoshi advances; Waluigi is eliminated from the Star Cup but lives on in Mushroom and Flower."
          },
          {
            emoji: "🏴‍☠️",
            title: "Waluigi Goes 2-for-3 in the Wild Card",
            body: "The rookie posted the highest single score of the playoff week (176.54 in Flower) and advanced in two of three cups. Only that heartbreaker against Yoshi kept him from a clean sweep. For a 7th-place regular-season finisher, that's a statement."
          },
          {
            emoji: "🦍",
            title: "DK Punches His Ticket in Flower",
            body: "Donkey Kong held off Luigi 151.50-136.68 to advance to the Flower Cup semifinals. Next up: a showdown with No. 2 seed Funky Kong."
          },
          {
            emoji: "🐒",
            title: "Funky Kong: Two Cups, Two Advances",
            body: "Funky Kong won his Mushroom Wild Card game by 67 points (157.04-89.98 over Wario) and his Star Cup game 133.34-121.78 over DK. He'll face King Boo in the Mushroom semis and Princess Peach in Star."
          },
          {
            emoji: "💀",
            title: "Eliminated: Wario, Peach (Mushroom), Luigi, Bowser (Flower), Waluigi, DK (Star)",
            body: "Six teams go home from the Wild Card round. Wario's 89.98 was the lowest playoff score. Bowser put up 158.14 in Flower and still lost. Luigi's 136.68 wasn't enough to survive DK."
          }
        ]
      },
      {
        type: "nfl-headlines",
        title: "🏈 Around the NFL — Week 15",
        headlines: [
          {
            emoji: "🏈",
            title: "Patriots Upset Chiefs 23-20",
            body: "New England went into Arrowhead and stunned Kansas City on Monday night, adding another loss to the Chiefs' December slide."
          },
          {
            emoji: "🦁",
            title: "Lions Edge Vikings 27-24",
            body: "Detroit won the NFC North showdown to maintain their grip on the conference. Minnesota's playoff positioning takes a hit."
          },
          {
            emoji: "🐻",
            title: "Panthers Demolish Bengals 45-20",
            body: "Carolina erupted for 45 points at home, handing Cincinnati a blowout loss and further muddying the AFC Wild Card race."
          },
          {
            emoji: "🦅",
            title: "Seahawks Stun Eagles 25-17",
            body: "Seattle went into Philadelphia and won outright, snapping the Eagles' home winning streak. Green Bay beat Jacksonville 28-16 in the same window."
          },
          {
            emoji: "⚔️",
            title: "Ravens-Steelers Go to OT",
            body: "Baltimore and Pittsburgh played to a 13-13 tie through regulation before settling it in overtime. The AFC North remains a dogfight."
          },
          {
            emoji: "🏜️",
            title: "Broncos Survive Raiders 31-30",
            body: "Denver held off Las Vegas by a single point in a back-and-forth divisional game. The Saints blew out Tampa Bay 32-20 in the NFC South."
          }
        ]
      },
      {
        type: "closing",
        title: "On to the Semis",
        body: "The Wild Card round is in the books. Eight teams advance, six go home, and the top seeds enter the fray.\n\nWeek 16 semifinal matchups:\n• Mushroom Cup: (1) Toad vs (5) Funky Kong, (2) King Boo vs (6) Waluigi\n• Flower Cup: (1) King Boo vs (6) Waluigi, (2) Funky Kong vs (3) Donkey Kong\n• Star Cup: (1) Princess Peach vs (6) Yoshi, (2) King Boo vs (4) Funky Kong\n\nKing Boo is in all three semifinals. Funky Kong and Waluigi are each in two. The byes are over. Everyone plays.",
        signoff: "— The Fantasy Cup Newsletter"
      }
    ]
  },
  {
    slug: "week-16-2026",
    edition: "Week 16 Recap",
    week: 16,
    season: 2026,
    title: "Championship Weekend Is Set",
    subtitle: "Semifinals — upsets, blowouts, and three championship matchups locked in",
    publishDate: "2026-12-29",
    headerImage: "/newsletter/newsroom.webp",
    sections: [
      {
        type: "hero",
        title: "Four Become Two",
        body: "The top seeds are off their bye and the semifinal round delivers. Three cups, six games, and when the dust settles we'll know our championship matchups.\n\nKing Boo entered all three semis as a 1- or 2-seed. Funky Kong had two shots. Waluigi — the Wild Card darling — was alive in two cups. Only three characters will make it to championship week in each bracket.\n\nLet's see who survived."
      },
      {
        type: "matchup-results",
        title: "🏆 Playoff Matchups — Semifinals",
        cups: [
          {
            emoji: "🍄",
            name: "Mushroom Cup — Semifinals",
            matchups: [
              {
                winner: "Toad",
                winScore: "177.90",
                loser: "Waluigi",
                loseScore: "130.20"
              },
              {
                winner: "King Boo",
                winScore: "132.14",
                loser: "Funky Kong",
                loseScore: "101.80"
              }
            ],
            note: "The top two seeds hold serve. Toad erupts for 177.90 — his best score of the entire playoffs — to blow past Waluigi. King Boo handles Funky Kong comfortably."
          },
          {
            emoji: "🌸",
            name: "Flower Cup — Semifinals",
            matchups: [
              {
                winner: "King Boo",
                winScore: "183.70",
                loser: "Waluigi",
                loseScore: "130.74"
              },
              {
                winner: "Donkey Kong",
                winScore: "144.74",
                loser: "Funky Kong",
                loseScore: "129.50"
              }
            ],
            note: "King Boo drops the highest score of the semifinal round — 183.70 — to eliminate Waluigi. DK upsets the 2-seed Funky Kong 144.74-129.50 to reach the Flower Cup final."
          },
          {
            emoji: "⭐",
            name: "Star Cup — Semifinals",
            matchups: [
              {
                winner: "Yoshi",
                winScore: "144.46",
                loser: "Princess Peach",
                loseScore: "122.64"
              },
              {
                winner: "Funky Kong",
                winScore: "165.48",
                loser: "King Boo",
                loseScore: "126.04"
              }
            ],
            note: "Double upset in the Star Cup! Yoshi knocks off the 1-seed Peach, and Funky Kong stuns King Boo by nearly 40 points. The two lowest remaining seeds will play for the Star Cup title."
          }
        ]
      },
      {
        type: "storylines",
        title: "📰 Storylines",
        items: [
          {
            emoji: "👑",
            title: "King Boo: 2-for-3 and Into Two Finals",
            body: "The regular-season champion went 2-1 in the semis. His 183.70 in Flower was the week's highest score, and he handled Funky Kong in Mushroom. But Funky Kong flipped the script in the Star Cup, beating him 165.48-126.04. King Boo will play for the Mushroom and Flower titles."
          },
          {
            emoji: "🦍",
            title: "DK Upsets Funky Kong — Flower Cup Final Bound",
            body: "Donkey Kong knocked off the 2-seed Funky Kong 144.74-129.50 to reach the Flower Cup championship. As the 3-seed, DK has been the quiet underdog all postseason — now he faces King Boo for the trophy."
          },
          {
            emoji: "🐒",
            title: "Funky Kong Stuns King Boo in Star",
            body: "Funky Kong posted 165.48 — his best playoff score — to eliminate King Boo from the Star Cup by nearly 40 points. He went 1-1 in the semis: out in Mushroom (101.80 vs King Boo's 132.14), alive in Star."
          },
          {
            emoji: "🦖",
            title: "Yoshi's Cinderella Run Continues",
            body: "The 6-seed Yoshi took down the 1-seed Princess Peach 144.46-122.64 after surviving last week's 189-183 thriller against Waluigi. Two straight upsets, and now Yoshi faces Funky Kong for the Star Cup championship."
          },
          {
            emoji: "🍄",
            title: "Toad Dominates — 177.90 in the Semis",
            body: "After a bye week, Toad came out swinging with 177.90 to blow past Waluigi. It's the highest score the Mushroom Cup 1-seed has posted all playoffs, and now he faces King Boo for the title."
          },
          {
            emoji: "🏴‍☠️",
            title: "Waluigi's Run Ends at 0-2",
            body: "After going 2-for-3 in the Wild Card, Waluigi ran into two buzzsaw performances: Toad's 177.90 and King Boo's 183.70. The rookie is eliminated from the playoffs but finishes with a 2-3 postseason record — not bad for a first-year owner."
          }
        ]
      },
      {
        type: "nfl-headlines",
        title: "🏈 Around the NFL — Week 16",
        headlines: [
          {
            emoji: "🏈",
            title: "Texans Upset Eagles on Christmas Eve",
            body: "Houston beat Philadelphia 17-13 on Thursday night. Tanner McKee threw for just 119 yards as the Eagles offense sputtered at home."
          },
          {
            emoji: "🐻",
            title: "Bears Edge Packers on Christmas",
            body: "Chicago beat Green Bay 21-19 in the Christmas Day rivalry game. Jordan Love threw for 270 yards in a losing effort."
          },
          {
            emoji: "🦬",
            title: "Bills Hold Off Broncos 24-20",
            body: "Buffalo survived Denver despite Bo Nix throwing for 311 yards. The Bills continue their march toward the AFC's top seed."
          },
          {
            emoji: "🐆",
            title: "Saints Crush Cardinals 41-16",
            body: "New Orleans blasted Arizona behind Spencer Rattler's 293-yard passing day. The Jets also dominated, blanking New England 34-0 behind Cade Klubnik's 260 yards and Braelon Allen's 105 rushing."
          },
          {
            emoji: "🐧",
            title: "Bengals Rout Colts 41-23",
            body: "Cincinnati piled up 41 points against Indianapolis. Samaje Perine rushed for 137 yards as the Bengals kept their playoff hopes alive."
          },
          {
            emoji: "🦅",
            title: "Seahawks Sweep Rams, Ravens Survive OT",
            body: "Seattle beat LA 20-13 behind Emanuel Wilson's 113 rushing yards. Baltimore edged Cleveland 23-20 in overtime. Tampa Bay routed Atlanta 26-9 and the Jaguars upset Dallas 30-24."
          }
        ]
      },
      {
        type: "storylines",
        title: "🏁 Championship Week — Overall Cup Points Scenarios",
        items: [
          {
            emoji: "👑",
            title: "King Boo Has Clinched the Overall Title (885-970 pts)",
            body: "King Boo's regular season dominance (580 reg pts across three cups) means even his WORST championship week — losing both finals and the 3rd-place game — gives him 885 total points. That still clears Funky Kong's best-case of 870. The crown is Shay's. The only question is how big the margin gets."
          },
          {
            emoji: "🐒",
            title: "Funky Kong Locked Into 2nd Place (805-870 pts)",
            body: "Even Funky Kong's floor of 805 (losing all three placement games) clears Waluigi's ceiling of 700. Connor's 2nd overall is secure. His upside scenario — winning the Star Cup title (150 playoff pts) — could push him to 870, but 2nd place is his regardless."
          },
          {
            emoji: "🏴‍☠️",
            title: "Waluigi: 3rd Place Locked (670-700 pts)",
            body: "Waluigi has 470 reg pts plus 50 from his Star Cup 5th-place finish, and is playing for 3rd or 4th in both Mushroom and Flower. His range of 670-700 is well clear of anyone below. The 3-4 swing (90 vs 75 playoff pts per cup) is only about bragging rights within his own total."
          },
          {
            emoji: "🍑",
            title: "Peach, Toad, Yoshi, DK, Bowser: The 4th-8th Scramble",
            body: "This is where it gets wild. Five characters have overlapping point ranges:\n\n• Princess Peach: 630-655\n• Toad: 585-630\n• Yoshi: 580-625\n• Donkey Kong: 575-615\n• Bowser: 580-600\n\nPeach's floor (630) beats everyone else's ceiling except her own, so she's likely 4th. But Toad, Yoshi, DK, and Bowser are all within 50 points of each other — championship results will shuffle 5th through 8th completely."
          },
          {
            emoji: "🦍",
            title: "DK's Points Paradox",
            body: "Donkey Kong's range is 575-615 — heavily dependent on the Flower Cup final. Winning it adds 150 playoff pts (pushing to 615), while losing adds 115 (settling at 580). That 35-point swing could be the difference between 5th and 8th overall. Meanwhile, his Mushroom Cup sacko game (11th vs 12th) is only worth 5 points — but every point matters in this traffic jam."
          },
          {
            emoji: "📊",
            title: "Overall Points Leaderboard Entering Championship Week",
            body: "1st: King Boo (885-970) — CLINCHED\n2nd: Funky Kong (805-870) — CLINCHED\n3rd: Waluigi (670-700) — CLINCHED\n4th: Princess Peach (630-655) — likely locked\n5th-8th: Toad (585-630) / Yoshi (580-625) / DK (575-615) / Bowser (580-600) — WIDE OPEN\n9th: Luigi (445-450) — LOCKED\n10th: Wario (430-440) — LOCKED\n11th: Dry Bones (385-405) — LOCKED\n12th: Mario (375) — LOCKED (overall sacko)"
          }
        ]
      },
      {
        type: "storylines",
        title: "💀 The Sacko Race — Who Finishes Last?",
        items: [
          {
            emoji: "💀",
            title: "Mario Is the Overall Sacko — And It's Already Over",
            body: "Here's the twist nobody expected: despite Dry Bones owning the worst W-L record (14-28), MARIO holds the overall sacko at 375 total cup points — and it's locked. All three of Mario's consolation placements are finalized (10th in Mushroom, 9th in Flower, 9th in Star). Dry Bones' FLOOR is 385 points. Lance Sovde's Mario is the 2026 Fantasy Cup toilet seat champion no matter what happens in Week 17."
          },
          {
            emoji: "🤔",
            title: "How Did Mario Finish Below Dry Bones?",
            body: "Regular season position points tell the story. Mario finished 12th in Mushroom (90 reg pts), 10th in Flower (110), and 9th in Star (120) = 320 total reg points. Dry Bones finished 8th in Mushroom (130), 8th in Flower (130), and 12th in Star (90) = 350 total reg points. Dry Bones' losses were concentrated in one cup while placing respectably in the other two. The points system rewards consistency across cups — and Mario was bad everywhere."
          },
          {
            emoji: "💀",
            title: "Three Sacko Matches Still on the Line",
            body: "Even though the overall sacko is settled, three cup-level sacko games play out in Week 17. The loser of each finishes 12th in that cup with 0 consolation points:\n\n🍄 Mushroom Cup Sacko: Donkey Kong vs Luigi\n🌸 Flower Cup Sacko: Wario vs Dry Bones\n⭐ Star Cup Sacko: Dry Bones vs Wario"
          },
          {
            emoji: "🦍",
            title: "DK's Wild Championship Week",
            body: "The craziest storyline of championship week: Donkey Kong is simultaneously playing in the Flower Cup CHAMPIONSHIP against King Boo AND the Mushroom Cup SACKO against Luigi. DK could win a trophy and a toilet seat in the same week. And that Mushroom sacko is worth 5 overall points (11th=5 vs 12th=0) — which could swing DK between 5th and 8th in the packed 4th-8th cluster."
          },
          {
            emoji: "🏴‍☠️",
            title: "Wario vs Dry Bones: The Double Sacko Showdown",
            body: "Wario and Dry Bones face each other in BOTH the Flower and Star Cup sackos. Combined, 10 consolation points are at stake (5 per cup for the winner, 0 for the loser). Wario's range is 430-440, Dry Bones' is 385-405 — neither can escape 10th/11th, but pride is on the line. Whoever loses both gets double-zeroed in the consolation brackets."
          },
          {
            emoji: "📊",
            title: "Consolation Points Breakdown",
            body: "Cup placements 7-12 earn consolation points: 7th=45, 8th=35, 9th=20, 10th=15, 11th=5, 12th=0. These add to regular season position points to determine overall standings. That's why the sacko games matter — and why Dry Bones' 7th/8th match against Bowser in Mushroom (worth 45 or 35 pts) is actually more impactful than either of his sacko games."
          }
        ]
      },
      {
        type: "closing",
        title: "Championship Week",
        body: "The brackets are down to the final two in every cup — and the bottom is just as dramatic as the top.\n\nWeek 17 Championship matchups:\n• 🍄 Mushroom Cup Final: King Boo vs Toad\n• 🌸 Flower Cup Final: King Boo vs Donkey Kong\n• ⭐ Star Cup Final: Funky Kong vs Yoshi\n\nWeek 17 Sacko matchups:\n• 🍄 Mushroom Cup Sacko: Donkey Kong vs Luigi\n• 🌸 Flower Cup Sacko: Wario vs Dry Bones\n• ⭐ Star Cup Sacko: Dry Bones vs Wario\n\nKing Boo is playing for two trophies. DK is the underdog in Flower and fighting for survival in Mushroom. Dry Bones and Wario are locked in a two-game sacko battle. This is what 17 weeks have been building toward.\n\nMay the best racers win — and may the worst ones own it.",
        signoff: "— The Fantasy Cup Newsletter"
      }
    ]
  },
];

export function getNewsletterBySlug(slug) {
  return NEWSLETTERS.find(n => n.slug === slug) || null;
}
