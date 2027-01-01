import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { LEAGUE_META, OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

const POSITIONS = ['QB', 'RB', 'WR', 'TE'];
const POS_COLORS_FG = {
  QB: '#ef4444', RB: '#22c55e', WR: '#3b82f6', TE: '#a855f7',
};

/**
 * RadarChart — pure SVG spider/radar chart for positional allocation.
 */
function RadarChart({ data, label, color = '#54c9ff', size = 200 }) {
  const cx = size / 2, cy = size / 2, r = size * 0.38;
  const n = POSITIONS.length;
  const angleStep = (2 * Math.PI) / n;

  // Normalize data to 0-1
  const maxVal = Math.max(...Object.values(data), 1);

  function pointAt(i, val) {
    const angle = angleStep * i - Math.PI / 2;
    const dist = (val / maxVal) * r;
    return [cx + dist * Math.cos(angle), cy + dist * Math.sin(angle)];
  }

  const gridRings = [0.25, 0.5, 0.75, 1.0];
  const dataPoints = POSITIONS.map((pos, i) => pointAt(i, data[pos] || 0));
  const polygon = dataPoints.map(p => p.join(',')).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid rings */}
        {gridRings.map(ring => (
          <polygon
            key={ring}
            points={POSITIONS.map((_, i) => {
              const a = angleStep * i - Math.PI / 2;
              return `${cx + r * ring * Math.cos(a)},${cy + r * ring * Math.sin(a)}`;
            }).join(' ')}
            fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1"
          />
        ))}
        {/* Axis lines */}
        {POSITIONS.map((_, i) => {
          const a = angleStep * i - Math.PI / 2;
          return (
            <line key={i} x1={cx} y1={cy}
              x2={cx + r * Math.cos(a)} y2={cy + r * Math.sin(a)}
              stroke="rgba(255,255,255,0.06)" strokeWidth="1"
            />
          );
        })}
        {/* Data polygon */}
        <polygon points={polygon} fill={color} fillOpacity="0.15" stroke={color} strokeWidth="2" />
        {/* Data points */}
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill={color} stroke="#1a1a2e" strokeWidth="1.5" />
        ))}
        {/* Labels */}
        {POSITIONS.map((pos, i) => {
          const a = angleStep * i - Math.PI / 2;
          const lx = cx + (r + 18) * Math.cos(a);
          const ly = cy + (r + 18) * Math.sin(a);
          return (
            <text key={pos} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
              className="text-[10px] font-bold" fill={POS_COLORS_FG[pos]}
            >
              {pos}
            </text>
          );
        })}
      </svg>
      <p className="text-xs text-white font-semibold mt-1">{label}</p>
    </div>
  );
}

/**
 * PositionalRadar — spider charts showing each manager's positional allocation across cups.
 */
export default function PositionalRadar({ allPlayers }) {
  const { play } = useSound();
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState([]);

  const managerPositions = useMemo(() => {
    if (!allPlayers) return [];

    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        posCounts: {},  // pos → count
        posPts: {},     // pos → totalPts
        perCup: {},     // cupKey → { pos → count }
        total: 0,
        totalPts: 0,
      };
      for (const pos of POSITIONS) {
        managers[info.character].posCounts[pos] = 0;
        managers[info.character].posPts[pos] = 0;
      }
    }

    for (const p of allPlayers) {
      if (!p.ownersByCup) continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }
      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        const pos = p.position || 'OTHER';
        if (!POSITIONS.includes(pos)) continue;
        managers[character].posCounts[pos]++;
        managers[character].posPts[pos] += p.totalPts;
        managers[character].total++;
        managers[character].totalPts += p.totalPts;

        for (const cup of cups) {
          if (!managers[character].perCup[cup]) {
            managers[character].perCup[cup] = {};
            for (const pp of POSITIONS) managers[character].perCup[cup][pp] = 0;
          }
          managers[character].perCup[cup][pos]++;
        }
      }
    }

    // Compute a "strategy label" based on positional weights
    for (const m of Object.values(managers)) {
      const rbPct = m.total > 0 ? m.posCounts.RB / m.total : 0;
      const wrPct = m.total > 0 ? m.posCounts.WR / m.total : 0;
      const qbPct = m.total > 0 ? m.posCounts.QB / m.total : 0;
      const tePct = m.total > 0 ? m.posCounts.TE / m.total : 0;

      if (rbPct < 0.15) m.strategy = 'Zero RB';
      else if (rbPct > 0.35) m.strategy = 'RB Heavy';
      else if (wrPct > 0.40) m.strategy = 'WR Heavy';
      else if (tePct > 0.15) m.strategy = 'TE Premium';
      else if (qbPct > 0.15) m.strategy = 'QB Premium';
      else m.strategy = 'Balanced';
    }

    return Object.values(managers).sort((a, b) => b.totalPts - a.totalPts);
  }, [allPlayers]);

  const handleSelect = (char) => {
    if (compareMode) {
      setSelected(prev =>
        prev.includes(char)
          ? prev.filter(c => c !== char)
          : prev.length < 4 ? [...prev, char] : prev
      );
    } else {
      setSelected(prev => prev[0] === char ? [] : [char]);
    }
    play('click');
  };

  const displayManagers = selected.length > 0
    ? managerPositions.filter(m => selected.includes(m.character))
    : [];

  const MANAGER_COLORS = ['#54c9ff', '#a855f7', '#22c55e', '#eab308'];

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select managers to compare</p>
        <button
          onClick={() => { setCompareMode(!compareMode); setSelected([]); play('tab'); }}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition border ${
            compareMode ? 'bg-mk-blue/20 border-mk-blue/40 text-mk-blue' : 'bg-mk-dark border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          {compareMode ? '✓ Compare Mode (up to 4)' : 'Compare Mode'}
        </button>
      </div>

      {/* Manager grid with strategy labels */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {managerPositions.map(m => (
          <button
            key={m.character}
            onClick={() => handleSelect(m.character)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition ${
              selected.includes(m.character)
                ? 'bg-mk-blue/20 border-mk-blue/40'
                : 'bg-mk-dark border-white/10 hover:border-white/20'
            }`}
          >
            <CharacterBadge character={m.character} size="md" />
            <span className="text-[10px] text-white font-semibold">{m.character}</span>
            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
              m.strategy === 'Zero RB' ? 'text-blue-400 bg-blue-500/10' :
              m.strategy === 'RB Heavy' ? 'text-green-400 bg-green-500/10' :
              m.strategy === 'WR Heavy' ? 'text-blue-400 bg-blue-500/10' :
              m.strategy === 'TE Premium' ? 'text-purple-400 bg-purple-500/10' :
              m.strategy === 'QB Premium' ? 'text-red-400 bg-red-500/10' :
              'text-gray-400 bg-gray-500/10'
            }`}>{m.strategy}</span>
          </button>
        ))}
      </div>

      {/* Radar charts */}
      {displayManagers.length > 0 && (
        <div className="space-y-4">
          {/* Overall comparison */}
          <div className="bg-mk-dark rounded-2xl border border-white/10 p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4">Overall Positional Allocation (by points)</p>
            <div className={`grid gap-4 justify-items-center ${
              displayManagers.length === 1 ? 'grid-cols-1' :
              displayManagers.length === 2 ? 'grid-cols-2' :
              displayManagers.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4'
            }`}>
              {displayManagers.map((m, i) => (
                <RadarChart key={m.character} data={m.posPts} label={m.character} color={MANAGER_COLORS[i]} size={180} />
              ))}
            </div>
          </div>

          {/* Per-cup breakdown */}
          <div className="bg-mk-dark rounded-2xl border border-white/10 p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4">Per-Cup Roster Construction</p>
            {displayManagers.map((m, mi) => (
              <div key={m.character} className="mb-4 last:mb-0">
                <div className="flex items-center gap-2 mb-3">
                  <CharacterBadge character={m.character} size="xs" />
                  <span className="text-xs text-white font-semibold">{m.character}</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {['mushroom', 'flower', 'star'].map(cupKey => {
                    const cupData = m.perCup[cupKey] || {};
                    const total = Object.values(cupData).reduce((s, v) => s + v, 0) || 1;
                    return (
                      <div key={cupKey} className="bg-black/20 rounded-xl border border-white/5 p-3">
                        <p className="text-[10px] text-gray-400 font-bold mb-2">
                          {LEAGUE_META[cupKey]?.emoji} {LEAGUE_META[cupKey]?.name?.replace(' Cup', '')}
                        </p>
                        <div className="space-y-1.5">
                          {POSITIONS.map(pos => {
                            const count = cupData[pos] || 0;
                            const pct = (count / total) * 100;
                            return (
                              <div key={pos} className="flex items-center gap-2">
                                <span className="text-[9px] font-bold w-6" style={{ color: POS_COLORS_FG[pos] }}>{pos}</span>
                                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                                  <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: POS_COLORS_FG[pos] + '80' }} />
                                </div>
                                <span className="text-[9px] text-gray-500 w-4 text-right">{count}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Data table */}
          <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
            <div className="grid grid-cols-[auto_repeat(6,1fr)_5rem] gap-2 px-4 py-2.5 border-b border-white/10 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
              <span>Manager</span>
              {POSITIONS.map(pos => <span key={pos} className="text-center" style={{ color: POS_COLORS_FG[pos] }}>{pos}</span>)}
              <span className="text-right">Style</span>
            </div>
            {displayManagers.map(m => (
              <div key={m.character} className="grid grid-cols-[auto_repeat(6,1fr)_5rem] gap-2 px-4 py-2.5 border-b border-white/5 items-center">
                <div className="flex items-center gap-1.5">
                  <CharacterBadge character={m.character} size="xs" />
                  <span className="text-xs text-white font-medium">{m.character}</span>
                </div>
                {POSITIONS.map(pos => {
                  const pct = m.total > 0 ? ((m.posCounts[pos] / m.total) * 100).toFixed(0) : 0;
                  return (
                    <div key={pos} className="text-center">
                      <span className="text-xs text-white font-bold">{m.posCounts[pos]}</span>
                      <span className="text-[9px] text-gray-500 ml-1">{pct}%</span>
                    </div>
                  );
                })}
                <span className="text-[9px] font-bold text-right text-gray-400">{m.strategy}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {displayManagers.length === 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          Select one or more managers to view their positional construction
        </div>
      )}
    </div>
  );
}
