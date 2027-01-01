// Playoff Predictor model: Monte Carlo sim + SOS.
// Shared by the Playoff Predictor page and scripts/playoff-snapshot.mjs (newsletter).
import { DEPARTED_OWNER_IDS } from '../data/leagueConfig.js';

export const SIMULATIONS = 10000;
export const PLAYOFF_SPOTS = 6;

/**
 * Gaussian random via Box-Muller transform.
 */
export function gaussianRandom(mean, stdDev) {
  let u1 = 0, u2 = 0;
  while (u1 === 0) u1 = Math.random();
  while (u2 === 0) u2 = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mean + z * stdDev;
}

/**
 * Analyze one cup's data and return prediction model.
 * futureMatchups: { week: matchupData[] } for weeks beyond last_scored_leg
 */
export function buildPredictions(cupData, futureMatchups) {
  if (!cupData) return null;

  const { standings, allMatchups, rosterToOwner, playoffWeekStart } = cupData;

  // Merge existing + future matchups into a full view
  const fullMatchups = { ...allMatchups, ...futureMatchups };

  // Find the last completed week (last week with non-zero scores)
  let currentWeek = 0;
  for (let w = 1; w < playoffWeekStart; w++) {
    const wd = fullMatchups[w];
    if (!wd || wd.length === 0) continue;
    const hasScores = wd.some(m => (m.points || 0) > 0);
    if (hasScores) currentWeek = w;
  }

  if (currentWeek === 0) return null; // no games played yet

  const remainingWeeks = [];
  for (let w = currentWeek + 1; w < playoffWeekStart; w++) {
    remainingWeeks.push(w);
  }

  // Build scoring history per roster
  const rosterScores = {}; // rosterId → [score, score, ...]
  const rosterWins = {};   // rosterId → current wins
  const rosterLosses = {}; // rosterId → current losses
  const rosterFpts = {};   // rosterId → current total fpts

  // Init from standings
  standings.forEach(team => {
    rosterScores[team.rosterId] = [];
    rosterWins[team.rosterId] = team.wins;
    rosterLosses[team.rosterId] = team.losses;
    rosterFpts[team.rosterId] = team.fpts;
  });

  // Collect weekly scores from completed weeks
  for (let w = 1; w <= currentWeek; w++) {
    const wd = fullMatchups[w];
    if (!wd) continue;
    wd.forEach(m => {
      if (rosterScores[m.roster_id] !== undefined && (m.points || 0) > 0) {
        rosterScores[m.roster_id].push(m.points);
      }
    });
  }

  // Compute mean and stdDev per roster
  const rosterStats = {};
  Object.entries(rosterScores).forEach(([rosterId, scores]) => {
    const rid = Number(rosterId);
    if (scores.length === 0) {
      rosterStats[rid] = { mean: 100, stdDev: 15 };
      return;
    }
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance = scores.length > 1
      ? scores.reduce((sum, s) => sum + (s - mean) ** 2, 0) / scores.length
      : 225; // default stdDev ~15
    rosterStats[rid] = { mean, stdDev: Math.sqrt(variance) };
  });

  // Get remaining schedule (matchup pairings) from future matchup data
  const remainingSchedule = []; // [{ week, pairs: [[rosterA, rosterB], ...] }]
  remainingWeeks.forEach(w => {
    const wd = fullMatchups[w];
    if (!wd || wd.length === 0) return;
    const groups = {};
    wd.forEach(m => {
      if (m.matchup_id == null) return;
      if (!groups[m.matchup_id]) groups[m.matchup_id] = [];
      groups[m.matchup_id].push(m.roster_id);
    });
    const pairs = Object.values(groups).filter(g => g.length === 2);
    if (pairs.length > 0) {
      remainingSchedule.push({ week: w, pairs });
    }
  });

  // If no schedule data for remaining weeks, generate random round-robin pairings
  const hasRealSchedule = remainingSchedule.length > 0;
  if (!hasRealSchedule && remainingWeeks.length > 0) {
    const rosterIds = standings.map(t => t.rosterId);
    remainingWeeks.forEach(w => {
      // Shuffle and pair up
      const shuffled = [...rosterIds].sort(() => Math.random() - 0.5);
      const pairs = [];
      for (let i = 0; i < shuffled.length - 1; i += 2) {
        pairs.push([shuffled[i], shuffled[i + 1]]);
      }
      remainingSchedule.push({ week: w, pairs });
    });
  }

  // Compute remaining SOS per roster (only meaningful with real schedule)
  const remainingSOS = {};
  standings.forEach(team => {
    if (!hasRealSchedule) {
      remainingSOS[team.rosterId] = 0;
      return;
    }
    const oppMeans = [];
    remainingSchedule.forEach(({ pairs }) => {
      pairs.forEach(([a, b]) => {
        if (a === team.rosterId) oppMeans.push(rosterStats[b]?.mean || 100);
        if (b === team.rosterId) oppMeans.push(rosterStats[a]?.mean || 100);
      });
    });
    remainingSOS[team.rosterId] = oppMeans.length > 0
      ? oppMeans.reduce((a, b) => a + b, 0) / oppMeans.length
      : 0;
  });

  // Monte Carlo simulation
  const playoffCounts = {};
  const winTotals = {};
  const rankCounts = {};
  const byeCount = {};

  standings.forEach(team => {
    playoffCounts[team.rosterId] = 0;
    winTotals[team.rosterId] = 0;
    rankCounts[team.rosterId] = {};
    byeCount[team.rosterId] = 0;
  });

  for (let sim = 0; sim < SIMULATIONS; sim++) {
    const simWins = {};
    const simFpts = {};
    standings.forEach(team => {
      simWins[team.rosterId] = rosterWins[team.rosterId] || 0;
      simFpts[team.rosterId] = rosterFpts[team.rosterId] || 0;
    });

    // For random schedule mode, re-shuffle pairings each sim
    const simSchedule = hasRealSchedule
      ? remainingSchedule
      : remainingWeeks.map(w => {
          const rosterIds = standings.map(t => t.rosterId);
          const shuffled = [...rosterIds].sort(() => Math.random() - 0.5);
          const pairs = [];
          for (let i = 0; i < shuffled.length - 1; i += 2) {
            pairs.push([shuffled[i], shuffled[i + 1]]);
          }
          return { week: w, pairs };
        });

    simSchedule.forEach(({ pairs }) => {
      pairs.forEach(([a, b]) => {
        const statsA = rosterStats[a] || { mean: 100, stdDev: 15 };
        const statsB = rosterStats[b] || { mean: 100, stdDev: 15 };
        const scoreA = Math.max(30, gaussianRandom(statsA.mean, statsA.stdDev));
        const scoreB = Math.max(30, gaussianRandom(statsB.mean, statsB.stdDev));

        simFpts[a] = (simFpts[a] || 0) + scoreA;
        simFpts[b] = (simFpts[b] || 0) + scoreB;

        if (scoreA > scoreB) simWins[a]++;
        else if (scoreB > scoreA) simWins[b]++;
        else {
          if (Math.random() > 0.5) simWins[a]++;
          else simWins[b]++;
        }
      });
    });

    const simStandings = standings.map(team => ({
      rosterId: team.rosterId,
      wins: simWins[team.rosterId] || 0,
      fpts: simFpts[team.rosterId] || 0,
    })).sort((a, b) => b.wins - a.wins || b.fpts - a.fpts);

    simStandings.forEach((team, idx) => {
      const rank = idx + 1;
      winTotals[team.rosterId] += team.wins;
      if (rank <= PLAYOFF_SPOTS) playoffCounts[team.rosterId]++;
      if (rank <= 2) byeCount[team.rosterId]++;
      rankCounts[team.rosterId][rank] = (rankCounts[team.rosterId][rank] || 0) + 1;
    });
  }

  // Build results
  const results = standings.map(team => {
    const info = rosterToOwner[team.rosterId] || {};
    const playoffPct = (playoffCounts[team.rosterId] / SIMULATIONS) * 100;
    const byePct = (byeCount[team.rosterId] / SIMULATIONS) * 100;
    const avgWins = winTotals[team.rosterId] / SIMULATIONS;
    const stats = rosterStats[team.rosterId] || { mean: 100, stdDev: 15 };

    return {
      rosterId: team.rosterId,
      ownerId: info.ownerId,
      character: info.character || '?',
      ownerName: info.ownerName || 'Unknown',
      currentWins: team.wins,
      currentLosses: team.losses,
      currentFpts: team.fpts,
      regRank: team.regRank,
      playoffPct,
      byePct,
      avgProjectedWins: avgWins,
      remainingSOS: remainingSOS[team.rosterId] || 0,
      avgPPG: stats.mean,
      consistency: stats.stdDev,
      rankDist: rankCounts[team.rosterId] || {},
    };
  })
    .filter(r => !DEPARTED_OWNER_IDS.has(r.ownerId))
    .sort((a, b) => b.playoffPct - a.playoffPct);

  return {
    results,
    currentWeek,
    remainingWeeks: remainingWeeks.length,
    playoffWeekStart,
    gamesSimulated: remainingSchedule.length,
    hasRealSchedule,
  };
}
