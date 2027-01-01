import { useMemo } from 'react';
import { OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

/**
 * UniquenessScore — single contrarian score per manager.
 *
 * Formula: weighted average of exclusivity across roster.
 *   - 1-cup-only player (exclusive): 100 pts
 *   - 2-cup player: 33 pts (shared with 1 other manager)
 *   - 3-cup player: 0 pts (everyone has them)
 *
 * Score = sum(weight per player) / totalPlayers → 0-100 scale
 * Higher = more contrarian / unique roster
 */
export default function UniquenessScore({ allPlayers }) {
  const managerScores = useMemo(() => {
    if (!allPlayers) return [];

    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        players: [],
        exclusive: 0,
        shared2: 0,
        shared3: 0,
        score: 0,
        exclusivePts: 0,
        totalPts: 0,
      };
    }

    for (const p of allPlayers) {
      if (!p.ownersByCup) continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }
      // How many distinct managers own this player (across all cups)?
      const managerCount = Object.keys(byChar).length;

      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        const exclusivity = managerCount === 1 ? 100 : managerCount === 2 ? 50 : managerCount >= 3 ? 0 : 100;
        managers[character].players.push({ ...p, exclusivity, managerCount, myCups: cups });
        managers[character].totalPts += p.totalPts;
        if (managerCount === 1) { managers[character].exclusive++; managers[character].exclusivePts += p.totalPts; }
        else if (managerCount === 2) managers[character].shared2++;
        else managers[character].shared3++;
      }
    }

    for (const m of Object.values(managers)) {
      if (m.players.length > 0) {
        m.score = m.players.reduce((s, p) => s + p.exclusivity, 0) / m.players.length;
      }
    }

    return Object.values(managers).sort((a, b) => b.score - a.score);
  }, [allPlayers]);

  const maxScore = managerScores.length > 0 ? managerScores[0].score : 100;

  return (
    <div className="space-y-4">
      {/* Explainer */}
      <div className="bg-mk-dark rounded-xl border border-white/10 p-4">
        <p className="text-xs text-gray-300">
          <span className="text-white font-bold">Roster Uniqueness</span> measures how contrarian each manager's roster is.
          Exclusive players (no one else rosters) score 100, players shared with one other manager score 50, and universally-owned players score 0.
          Higher = more differentiated = higher variance in head-to-head outcomes.
        </p>
      </div>

      {/* Leaderboard */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[2rem_auto_1fr_4rem_4rem_4rem_5rem] gap-2 px-4 py-2.5 border-b border-white/10 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
          <span>#</span>
          <span className="w-24">Manager</span>
          <span>Uniqueness</span>
          <span className="text-center">Only Me</span>
          <span className="text-center">+1 Other</span>
          <span className="text-center">All Own</span>
          <span className="text-right">Score</span>
        </div>

        {managerScores.map((m, i) => {
          const barWidth = maxScore > 0 ? (m.score / 100) * 100 : 0;
          const label = m.score >= 70 ? '🎰 Contrarian' :
                        m.score >= 50 ? '🔀 Mixed' :
                        m.score >= 30 ? '📊 Mainstream' : '🤝 Correlated';
          const labelColor = m.score >= 70 ? 'text-mk-gold' :
                             m.score >= 50 ? 'text-blue-400' :
                             m.score >= 30 ? 'text-gray-400' : 'text-red-400';
          return (
            <div key={m.character} className={`grid grid-cols-[2rem_auto_1fr_4rem_4rem_4rem_5rem] gap-2 px-4 py-3 border-b border-white/5 items-center transition hover:bg-white/[0.03] ${
              i < 3 ? 'bg-mk-gold/[0.03]' : ''
            }`}>
              <span className={`text-xs font-bold ${i < 3 ? 'text-mk-gold' : 'text-gray-500'}`}>{i + 1}</span>
              <div className="flex items-center gap-2 w-24">
                <CharacterBadge character={m.character} size="xs" />
                <span className="text-xs text-white font-semibold truncate">{m.character}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      m.score >= 70 ? 'bg-mk-gold' : m.score >= 50 ? 'bg-blue-500' : m.score >= 30 ? 'bg-gray-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <span className={`text-[9px] font-bold ${labelColor} hidden sm:inline whitespace-nowrap`}>{label}</span>
              </div>
              <span className="text-xs text-green-400 font-bold text-center">{m.exclusive}</span>
              <span className="text-xs text-yellow-400 font-medium text-center">{m.shared2}</span>
              <span className="text-xs text-red-400 font-medium text-center">{m.shared3}</span>
              <span className="text-sm text-white font-bold text-right">{m.score.toFixed(1)}</span>
            </div>
          );
        })}
      </div>

      {/* Fun insight */}
      {managerScores.length >= 2 && (
        <div className="text-center text-[10px] text-gray-600 space-y-1">
          <p>Most contrarian: <span className="text-mk-gold font-bold">{managerScores[0]?.character}</span> — {managerScores[0]?.exclusive} players nobody else rosters</p>
          <p>Most mainstream: <span className="text-gray-400 font-bold">{managerScores[managerScores.length - 1]?.character}</span> — heavy overlap with the field</p>
        </div>
      )}
    </div>
  );
}
