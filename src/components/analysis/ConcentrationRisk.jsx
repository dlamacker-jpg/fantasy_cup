import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

/**
 * ConcentrationRisk — How reliant is each manager on a single NFL team?
 * Measures HHI (Herfindahl–Hirschman Index) of team concentration.
 * Also shows top-heavy teams and what happens if that team busts.
 */
export default function ConcentrationRisk({ allPlayers }) {
  const { play } = useSound();
  const [selectedManager, setSelectedManager] = useState(null);

  const managerConcentration = useMemo(() => {
    if (!allPlayers) return [];

    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        teams: {},  // team → { players: [], pts, pct }
        totalPts: 0,
        hhi: 0,
        topTeam: null,
        topTeamPct: 0,
        riskLevel: 'low',
      };
    }

    for (const p of allPlayers) {
      if (!p.ownersByCup || !p.team || p.team === 'FA') continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }
      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        if (!managers[character].teams[p.team]) {
          managers[character].teams[p.team] = { players: [], pts: 0, count: 0 };
        }
        managers[character].teams[p.team].players.push({ name: p.name, position: p.position, totalPts: p.totalPts, cups });
        managers[character].teams[p.team].pts += p.totalPts;
        managers[character].teams[p.team].count++;
        managers[character].totalPts += p.totalPts;
      }
    }

    for (const m of Object.values(managers)) {
      // Calculate HHI and find top team
      let maxPct = 0;
      let maxTeam = null;
      for (const [team, data] of Object.entries(m.teams)) {
        data.pct = m.totalPts > 0 ? (data.pts / m.totalPts) * 100 : 0;
        data.players.sort((a, b) => b.totalPts - a.totalPts);
        m.hhi += (data.pct / 100) ** 2;
        if (data.pct > maxPct) { maxPct = data.pct; maxTeam = team; }
      }
      m.hhi *= 10000; // standard HHI scale
      m.topTeam = maxTeam;
      m.topTeamPct = maxPct;

      // Risk rating
      if (m.topTeamPct >= 25) m.riskLevel = 'critical';
      else if (m.topTeamPct >= 18) m.riskLevel = 'high';
      else if (m.topTeamPct >= 12) m.riskLevel = 'moderate';
      else m.riskLevel = 'low';
    }

    return Object.values(managers).sort((a, b) => b.hhi - a.hhi);
  }, [allPlayers]);

  const selected = selectedManager ? managerConcentration.find(m => m.character === selectedManager) : null;

  const riskConfig = {
    critical: { color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', icon: '🔴', label: 'Critical' },
    high: { color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20', icon: '🟠', label: 'High' },
    moderate: { color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', icon: '🟡', label: 'Moderate' },
    low: { color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20', icon: '🟢', label: 'Low' },
  };

  return (
    <div className="space-y-4">
      {/* Explainer */}
      <div className="bg-mk-dark rounded-xl border border-white/10 p-4">
        <p className="text-xs text-gray-300">
          <span className="text-white font-bold">Concentration Risk</span> measures how dependent each manager is on players from a single NFL team.
          If your top team has a bye or a bad week, how much of your points evaporate?
          HHI (Herfindahl Index) quantifies overall diversification — lower is more spread out.
        </p>
      </div>

      {/* Risk leaderboard with sparkline bars */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[2rem_auto_1fr_5rem_5rem_5rem_4rem] gap-2 px-4 py-2.5 border-b border-white/10 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
          <span>#</span>
          <span className="w-24">Manager</span>
          <span>Top Team Exposure</span>
          <span className="text-center">Top Team</span>
          <span className="text-center">% Pts</span>
          <span className="text-center">HHI</span>
          <span className="text-right">Risk</span>
        </div>

        {managerConcentration.map((m, i) => {
          const risk = riskConfig[m.riskLevel];
          return (
            <button
              key={m.character}
              onClick={() => { setSelectedManager(selectedManager === m.character ? null : m.character); play('tab'); }}
              className={`w-full grid grid-cols-[2rem_auto_1fr_5rem_5rem_5rem_4rem] gap-2 px-4 py-3 border-b border-white/5 items-center transition hover:bg-white/[0.03] text-left ${
                selectedManager === m.character ? 'bg-mk-blue/5' : ''
              }`}
            >
              <span className="text-xs text-gray-500 font-bold">{i + 1}</span>
              <div className="flex items-center gap-1.5 w-24">
                <CharacterBadge character={m.character} size="xs" />
                <span className="text-xs text-white font-medium truncate">{m.character}</span>
              </div>
              <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    m.riskLevel === 'critical' ? 'bg-red-500' :
                    m.riskLevel === 'high' ? 'bg-orange-500' :
                    m.riskLevel === 'moderate' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${m.topTeamPct}%` }}
                />
              </div>
              <span className="text-xs text-white font-bold text-center">{m.topTeam || '—'}</span>
              <span className="text-xs text-white font-bold text-center">{m.topTeamPct.toFixed(1)}%</span>
              <span className="text-xs text-gray-400 text-center">{m.hhi.toFixed(0)}</span>
              <span className={`text-[9px] font-bold text-right ${risk.color}`}>{risk.icon}</span>
            </button>
          );
        })}
      </div>

      {/* Detail view */}
      {selected && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <CharacterBadge character={selected.character} size="sm" />
            <div>
              <h3 className="text-white font-bold text-sm">{selected.character} — Team Breakdown</h3>
              <p className="text-[10px] text-gray-500">{Object.keys(selected.teams).length} NFL teams · {selected.totalPts.toFixed(0)} total pts</p>
            </div>
            <span className={`ml-auto text-[10px] font-bold px-2 py-1 rounded border ${riskConfig[selected.riskLevel].bg} ${riskConfig[selected.riskLevel].color}`}>
              {riskConfig[selected.riskLevel].icon} {riskConfig[selected.riskLevel].label} Risk
            </span>
          </div>

          <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
            {Object.entries(selected.teams)
              .sort(([, a], [, b]) => b.pts - a.pts)
              .map(([team, data]) => (
                <div key={team} className="px-4 py-3 border-b border-white/5">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-white font-bold">{team}</span>
                      <span className="text-[10px] text-gray-500">{data.count} player{data.count !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-white font-bold">{data.pts.toFixed(1)} pts</span>
                      <span className={`text-[10px] font-bold ${
                        data.pct >= 25 ? 'text-red-400' : data.pct >= 18 ? 'text-orange-400' : data.pct >= 12 ? 'text-yellow-400' : 'text-gray-400'
                      }`}>{data.pct.toFixed(1)}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-1.5">
                    <div
                      className={`h-full rounded-full ${
                        data.pct >= 25 ? 'bg-red-500' : data.pct >= 18 ? 'bg-orange-500' : data.pct >= 12 ? 'bg-yellow-500' : 'bg-blue-500/50'
                      }`}
                      style={{ width: `${data.pct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                    {data.players.map(p => (
                      <span key={p.name} className="text-[10px] text-gray-500">
                        {p.name.split(' ').pop()} <span className="text-gray-600">({p.position}) {p.totalPts.toFixed(1)}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {!selected && (
        <div className="text-center py-4 text-gray-500 text-[10px]">
          Click a manager to see their full NFL team breakdown
        </div>
      )}
    </div>
  );
}
