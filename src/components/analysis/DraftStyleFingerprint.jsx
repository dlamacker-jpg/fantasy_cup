import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { OWNERS, DEPARTED_OWNER_IDS, LEAGUE_META } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

const POSITIONS = ['QB', 'RB', 'WR', 'TE'];
const POS_COLORS = {
  QB: '#ef4444', RB: '#22c55e', WR: '#3b82f6', TE: '#a855f7',
};

/**
 * DraftStyleFingerprint — Rich manager identity card combining:
 *   - Positional allocation DNA bar
 *   - Multi-cup vs single-cup preference
 *   - Team diversity score
 *   - Avg player ceiling vs floor (top scorer vs median)
 *   - Strategy archetype label with confidence
 */
export default function DraftStyleFingerprint({ allPlayers }) {
  const { play } = useSound();
  const [expanded, setExpanded] = useState(null);

  const fingerprints = useMemo(() => {
    if (!allPlayers) return [];

    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        posCounts: {},
        posPoints: {},
        teams: new Set(),
        totalPlayers: 0,
        totalPts: 0,
        multiCup: 0,       // players in 2+ cups
        singleCup: 0,      // players in exactly 1 cup
        playerPts: [],      // all individual player point totals
        perCup: { mushroom: 0, flower: 0, star: 0 },
      };
      for (const pos of POSITIONS) {
        managers[info.character].posCounts[pos] = 0;
        managers[info.character].posPoints[pos] = 0;
      }
    }

    for (const p of allPlayers) {
      if (!p.ownersByCup) continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = new Set();
        byChar[o.character].add(o.cupKey);
      }
      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        const m = managers[character];
        const pos = POSITIONS.includes(p.position) ? p.position : null;
        if (pos) {
          m.posCounts[pos]++;
          m.posPoints[pos] += p.totalPts;
        }
        if (p.team && p.team !== 'FA') m.teams.add(p.team);
        m.totalPlayers++;
        m.totalPts += p.totalPts;
        m.playerPts.push(p.totalPts);
        if (cups.size >= 2) m.multiCup++;
        else m.singleCup++;
        for (const c of cups) {
          if (m.perCup[c] !== undefined) m.perCup[c]++;
        }
      }
    }

    return Object.values(managers).map(m => {
      // Sort player pts for percentile analysis
      m.playerPts.sort((a, b) => b - a);
      const top10pct = m.playerPts.slice(0, Math.max(1, Math.floor(m.playerPts.length * 0.1)));
      const bottom50pct = m.playerPts.slice(Math.floor(m.playerPts.length * 0.5));

      m.ceiling = top10pct.length > 0 ? top10pct.reduce((s, v) => s + v, 0) / top10pct.length : 0;
      m.floor = bottom50pct.length > 0 ? bottom50pct.reduce((s, v) => s + v, 0) / bottom50pct.length : 0;
      m.teamDiversity = m.teams.size;
      m.multiCupPct = m.totalPlayers > 0 ? (m.multiCup / m.totalPlayers) * 100 : 0;

      // Compute archetype
      const rbPct = m.totalPlayers > 0 ? m.posCounts.RB / m.totalPlayers : 0;
      const wrPct = m.totalPlayers > 0 ? m.posCounts.WR / m.totalPlayers : 0;
      const qbPct = m.totalPlayers > 0 ? m.posCounts.QB / m.totalPlayers : 0;
      const tePct = m.totalPlayers > 0 ? m.posCounts.TE / m.totalPlayers : 0;

      // More nuanced archetypes
      const traits = [];
      if (rbPct < 0.12) traits.push('Zero RB');
      else if (rbPct > 0.35) traits.push('RB Heavy');
      if (wrPct > 0.40) traits.push('WR Centric');
      if (tePct > 0.12) traits.push('TE Premium');
      if (qbPct > 0.12) traits.push('QB Stacker');
      if (m.multiCupPct > 50) traits.push('Correlator');
      else if (m.multiCupPct < 20) traits.push('Diversifier');
      if (m.teamDiversity >= 12) traits.push('Spread Bettor');
      else if (m.teamDiversity <= 6) traits.push('Stack Builder');
      if (m.ceiling > 100 && m.floor < 10) traits.push('Boom/Bust');
      if (traits.length === 0) traits.push('Balanced');

      m.archetype = traits[0];
      m.traits = traits;

      return m;
    }).sort((a, b) => b.totalPts - a.totalPts);
  }, [allPlayers]);

  if (fingerprints.length === 0) return null;

  return (
    <div className="space-y-3">
      {/* Explainer */}
      <div className="bg-mk-dark rounded-xl border border-white/10 p-4">
        <p className="text-xs text-gray-300">
          <span className="text-white font-bold">Draft Style Fingerprint</span> — a complete identity card for each manager's roster construction philosophy.
          Positional DNA, multi-cup preference, team diversity, ceiling vs floor tendencies, and auto-detected strategy archetype.
        </p>
      </div>

      {/* Fingerprint cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {fingerprints.map(m => {
          const isExpanded = expanded === m.character;
          return (
            <button
              key={m.character}
              onClick={() => { setExpanded(isExpanded ? null : m.character); play('tab'); }}
              className={`w-full text-left bg-mk-dark rounded-2xl border transition-all ${
                isExpanded ? 'border-mk-blue/40 ring-1 ring-mk-blue/20' : 'border-white/10 hover:border-white/20'
              }`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 p-4 pb-3">
                <CharacterBadge character={m.character} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm text-white font-bold truncate">{m.character}</h3>
                    <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-mk-blue/10 text-mk-blue border border-mk-blue/20">
                      {m.archetype}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500">{m.totalPlayers} players · {m.teamDiversity} NFL teams · {m.totalPts.toFixed(0)} pts</p>
                </div>
              </div>

              {/* Positional DNA bar */}
              <div className="px-4 pb-2">
                <div className="flex h-3 rounded-full overflow-hidden bg-white/5">
                  {POSITIONS.map(pos => {
                    const pct = m.totalPlayers > 0 ? (m.posCounts[pos] / m.totalPlayers) * 100 : 0;
                    if (pct < 1) return null;
                    return (
                      <div
                        key={pos}
                        className="h-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: POS_COLORS[pos] + 'cc' }}
                        title={`${pos}: ${m.posCounts[pos]} (${pct.toFixed(0)}%)`}
                      />
                    );
                  })}
                </div>
                <div className="flex gap-2 mt-1.5">
                  {POSITIONS.map(pos => {
                    const pct = m.totalPlayers > 0 ? (m.posCounts[pos] / m.totalPlayers) * 100 : 0;
                    if (pct < 1) return null;
                    return (
                      <span key={pos} className="text-[8px] font-bold" style={{ color: POS_COLORS[pos] }}>
                        {pos} {pct.toFixed(0)}%
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Key metrics row */}
              <div className="grid grid-cols-4 gap-px mx-4 mb-3 bg-white/5 rounded-lg overflow-hidden">
                <div className="bg-mk-dark p-2 text-center">
                  <p className="text-[8px] text-gray-500 uppercase">Multi-Cup</p>
                  <p className="text-xs font-bold text-white">{m.multiCupPct.toFixed(0)}%</p>
                </div>
                <div className="bg-mk-dark p-2 text-center">
                  <p className="text-[8px] text-gray-500 uppercase">Teams</p>
                  <p className="text-xs font-bold text-white">{m.teamDiversity}</p>
                </div>
                <div className="bg-mk-dark p-2 text-center">
                  <p className="text-[8px] text-gray-500 uppercase">Ceiling</p>
                  <p className="text-xs font-bold text-green-400">{m.ceiling.toFixed(0)}</p>
                </div>
                <div className="bg-mk-dark p-2 text-center">
                  <p className="text-[8px] text-gray-500 uppercase">Floor</p>
                  <p className="text-xs font-bold text-red-400">{m.floor.toFixed(1)}</p>
                </div>
              </div>

              {/* Trait badges */}
              {m.traits.length > 1 && (
                <div className="flex flex-wrap gap-1 px-4 pb-3">
                  {m.traits.slice(1).map(t => (
                    <span key={t} className="text-[8px] font-medium px-1.5 py-0.5 rounded bg-white/5 text-gray-400 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* Expanded detail */}
              {isExpanded && (
                <div className="border-t border-white/5 p-4 space-y-3">
                  {/* Per-cup roster size */}
                  <div>
                    <p className="text-[9px] text-gray-500 uppercase font-bold mb-2">Cup Distribution</p>
                    <div className="grid grid-cols-3 gap-2">
                      {['mushroom', 'flower', 'star'].map(cup => (
                        <div key={cup} className="bg-black/20 rounded-lg p-2 text-center border border-white/5">
                          <p className="text-[10px] text-gray-400">{LEAGUE_META[cup]?.emoji} {LEAGUE_META[cup]?.name?.replace(' Cup', '')}</p>
                          <p className="text-sm font-bold text-white">{m.perCup[cup]}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Points by position */}
                  <div>
                    <p className="text-[9px] text-gray-500 uppercase font-bold mb-2">Points by Position</p>
                    <div className="space-y-1.5">
                      {POSITIONS.filter(pos => m.posPoints[pos] > 0).map(pos => {
                        const pct = m.totalPts > 0 ? (m.posPoints[pos] / m.totalPts) * 100 : 0;
                        return (
                          <div key={pos} className="flex items-center gap-2">
                            <span className="text-[9px] font-bold w-7" style={{ color: POS_COLORS[pos] }}>{pos}</span>
                            <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: POS_COLORS[pos] + '80' }} />
                            </div>
                            <span className="text-[9px] text-gray-400 w-12 text-right">{m.posPoints[pos].toFixed(0)}</span>
                            <span className="text-[8px] text-gray-600 w-8 text-right">{pct.toFixed(0)}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Preference signals */}
                  <div className="flex items-center justify-between text-[10px] text-gray-400">
                    <span>{m.multiCup} multi-cup · {m.singleCup} single-cup</span>
                    <span className={m.multiCupPct > 40 ? 'text-mk-gold' : 'text-gray-500'}>
                      {m.multiCupPct > 40 ? '⚡ High correlation' : '🔀 Diversified'}
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
