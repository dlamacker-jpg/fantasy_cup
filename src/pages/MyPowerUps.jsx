import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import { api } from '../hooks/useApi';
import { LEAGUES, OWNERS, POWER_UPS, TIER_CONFIG, CHARACTER_IMAGES } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';
import { POWER_UP_ICON_MAP } from '../components/PowerUpIcons';
import { MyScheduleTab, MyRostersTab, MyBadgesTab } from '../components/ProfileTabs';
import LoadingSpinner from '../components/LoadingSpinner';

const ownerList = Object.entries(OWNERS)
  .map(([id, info]) => ({ id, ...info }))
  .sort((a, b) => a.name.localeCompare(b.name));

// ─── Login / Register Form ───
function LoginForm() {
  const { login } = useAuth();
  const [step, setStep] = useState('pick');
  const [selected, setSelected] = useState(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSelectCharacter = (owner) => {
    setSelected(owner);
    setPassword('');
    setError('');
    setSuccessMsg('');
    setStep('password');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password || password.length < 4) { setError('Password must be at least 4 characters'); return; }
    setError('');
    setLoading(true);
    try {
      const result = await login(selected.sleeper, password);
      if (result.firstLogin) setSuccessMsg('Account created! Welcome to the race.');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'password' && selected) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <div className="bg-mk-dark/80 rounded-2xl border border-white/10 p-5 sm:p-8 text-center">
          <div className="flex justify-center mb-3 sm:mb-4">
            <CharacterBadge character={selected.character} size="lg" />
          </div>
          <h2 className="font-display text-lg text-white mb-1">{selected.character}</h2>
          <p className="text-sm text-gray-400 mb-6">{selected.name}</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-mk-darker border border-white/10 rounded-xl px-4 py-3 text-white text-center focus:border-mk-blue focus:outline-none"
                autoFocus />
              <p className="text-[10px] text-gray-500 mt-2">
                First time? This will create your password. Returning? Enter the password you set.
              </p>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            {successMsg && <p className="text-green-400 text-sm">{successMsg}</p>}
            <button type="submit" disabled={loading || password.length < 4}
              className="w-full py-3 bg-mk-blue text-white rounded-xl font-bold hover:bg-mk-blue/80 transition-all disabled:opacity-50">
              {loading ? 'Checking...' : 'Enter the Race'}
            </button>
          </form>
          <button onClick={() => { setStep('pick'); setSelected(null); }}
            className="mt-4 text-xs text-gray-500 hover:text-white transition">
            ← Pick a different character
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto mt-8">
      <div className="bg-mk-dark/80 rounded-2xl border border-white/10 p-5 sm:p-8 text-center">
        <span className="text-4xl sm:text-5xl block mb-3 sm:mb-4">🏎️</span>
        <h2 className="font-display text-base sm:text-lg text-white mb-2">OWNER LOGIN</h2>
        <p className="text-xs sm:text-sm text-gray-400 mb-4 sm:mb-6">Select your character to log in</p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
          {ownerList.map(owner => (
            <button key={owner.id} onClick={() => handleSelectCharacter(owner)}
              className="flex flex-col items-center gap-1 sm:gap-1.5 p-2.5 sm:p-3 rounded-xl bg-mk-darker/60 border border-white/5 hover:border-mk-blue/40 hover:bg-mk-darker transition-all active:scale-95 min-h-[72px]">
              <CharacterBadge character={owner.character} size="sm" />
              <span className="text-[10px] sm:text-xs text-gray-400 leading-tight truncate w-full">{owner.character}</span>
              <span className="text-[9px] text-gray-600 hidden sm:block">{owner.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Deploy Power-Up Modal ───
function DeployModal({ powerUp, powerUpIndex, ownerId, onClose, onDeploy }) {
  const [league, setLeague] = useState('');
  const [action, setAction] = useState('use'); // 'use' or 'hold'
  const [notes, setNotes] = useState('');
  const [deploying, setDeploying] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(null);
  const [opponent, setOpponent] = useState(null);
  const [loadingOpponent, setLoadingOpponent] = useState(false);

  // Blue Shell roster picker state
  const [blueShellRoster, setBlueShellRoster] = useState(null);
  const [loadingRoster, setLoadingRoster] = useState(false);
  const [selectedBenchPlayer, setSelectedBenchPlayer] = useState(null);

  // Kimek's Magic matchup picker state
  const [kimekData, setKimekData] = useState(null); // { standings, currentOpponent }
  const [loadingKimek, setLoadingKimek] = useState(false);
  const [kimekChoice, setKimekChoice] = useState(null); // 'pick' or 'random'
  const [kimekNewOpponent, setKimekNewOpponent] = useState(null); // selected or randomly assigned

  const isBlueShell = powerUp.name === 'Blue Spiked Shell';
  const isKimek = powerUp.name === "Kimek's Magic";

  // Multi-shot state (triple shells) — one league per shot
  const [shotLeagues, setShotLeagues] = useState(['', '', '']);
  const [shotOpponents, setShotOpponents] = useState([null, null, null]);
  const [loadingShotOpponents, setLoadingShotOpponents] = useState([false, false, false]);

  const puDef = POWER_UPS.find(p => p.name === powerUp.name);
  const isOffensive = puDef?.type === 'offensive' || puDef?.type === 'offensive-aoe';
  const isAOE = puDef?.type === 'offensive-aoe';
  const isHoldable = puDef?.holdable;
  const isMultiShot = (puDef?.shots || 1) > 1;
  const numShots = puDef?.shots || 1;
  const tierCfg = TIER_CONFIG[powerUp.tier] || TIER_CONFIG[1];

  // Fetch current NFL week on mount
  useEffect(() => {
    api.getCurrentWeek()
      .then(data => setCurrentWeek(data.week))
      .catch(() => setError('Could not determine current NFL week'));
  }, []);

  // Auto-lookup opponent for SINGLE-shot shells
  useEffect(() => {
    if (isMultiShot || !league || !currentWeek || !isOffensive || isAOE || action === 'hold') {
      setOpponent(null);
      return;
    }
    setLoadingOpponent(true);
    setOpponent(null);
    api.getOpponent(ownerId, league, currentWeek)
      .then(data => setOpponent(data))
      .catch(err => setOpponent({ error: err.message }))
      .finally(() => setLoadingOpponent(false));
  }, [league, currentWeek, ownerId, isOffensive, isAOE, isMultiShot, action]);

  // Blue Shell: fetch opponent's full roster when league selected
  useEffect(() => {
    if (!isBlueShell || !league || !currentWeek || action === 'hold') {
      setBlueShellRoster(null);
      setSelectedBenchPlayer(null);
      return;
    }
    setLoadingRoster(true);
    setBlueShellRoster(null);
    setSelectedBenchPlayer(null);
    api.getRoster(league, currentWeek, ownerId)
      .then(data => setBlueShellRoster(data))
      .catch(err => setBlueShellRoster({ error: err.message }))
      .finally(() => setLoadingRoster(false));
  }, [isBlueShell, league, currentWeek, ownerId, action]);

  // Kimek's Magic: fetch standings + current opponent when league selected
  useEffect(() => {
    if (!isKimek || !league || !currentWeek || action === 'hold') {
      setKimekData(null);
      setKimekChoice(null);
      setKimekNewOpponent(null);
      return;
    }
    setLoadingKimek(true);
    setKimekData(null);
    setKimekChoice(null);
    setKimekNewOpponent(null);
    Promise.all([
      api.getStandings(league),
      api.getRoster(league, currentWeek, ownerId),
    ])
      .then(([standingsData, rosterData]) => {
        setKimekData({
          standings: standingsData.standings,
          currentOpponent: rosterData.opponent,
        });
      })
      .catch(err => setKimekData({ error: err.message }))
      .finally(() => setLoadingKimek(false));
  }, [isKimek, league, currentWeek, ownerId, action]);

  // Auto-lookup opponents for MULTI-shot shells (per-shot)
  const updateShotLeague = (idx, value) => {
    setShotLeagues(prev => { const n = [...prev]; n[idx] = value; return n; });
  };

  useEffect(() => {
    if (!isMultiShot || !currentWeek || action === 'hold') return;
    shotLeagues.forEach((lk, idx) => {
      if (!lk) {
        setShotOpponents(prev => { const n = [...prev]; n[idx] = null; return n; });
        return;
      }
      setLoadingShotOpponents(prev => { const n = [...prev]; n[idx] = true; return n; });
      api.getOpponent(ownerId, lk, currentWeek)
        .then(data => setShotOpponents(prev => { const n = [...prev]; n[idx] = data; return n; }))
        .catch(err => setShotOpponents(prev => { const n = [...prev]; n[idx] = { error: err.message }; return n; }))
        .finally(() => setLoadingShotOpponents(prev => { const n = [...prev]; n[idx] = false; return n; }));
    });
  }, [shotLeagues[0], shotLeagues[1], shotLeagues[2], currentWeek, ownerId, isMultiShot, action]);

  const handleDeploy = async () => {
    setDeploying(true);
    setError('');
    try {
      let res;
      if (action === 'hold') {
        res = await api.deployPowerUp(ownerId, powerUpIndex, { action: 'hold', notes });
      } else if (isMultiShot && isOffensive && !isAOE) {
        // Multi-shot: send array of leagues
        const activeLanes = shotLeagues.filter(Boolean);
        if (activeLanes.length === 0) { setError('Select at least one league'); setDeploying(false); return; }
        res = await api.deployPowerUp(ownerId, powerUpIndex, { targetLeagues: activeLanes, action: 'use', notes });
      } else {
        if (!league) { setError('Select a league'); setDeploying(false); return; }
        // Blue Shell: require a bench player selection
        if (isBlueShell && !selectedBenchPlayer) { setError('Select which starter to bench'); setDeploying(false); return; }
        // Kimek's Magic: require an opponent selection
        if (isKimek && !kimekNewOpponent) { setError('Choose your new opponent'); setDeploying(false); return; }
        const extra = isBlueShell ? {
          benchPlayerId: selectedBenchPlayer.id,
          benchPlayerName: selectedBenchPlayer.name,
          targetOwnerId: blueShellRoster?.opponent?.ownerId,
        } : isKimek ? {
          newOpponentId: kimekNewOpponent.ownerId,
          newOpponentCharacter: kimekNewOpponent.character,
          originalOpponentId: kimekData?.currentOpponent?.ownerId,
          kimekChoice: kimekChoice,
        } : {};
        res = await api.deployPowerUp(ownerId, powerUpIndex, { targetLeague: league, action: 'use', notes, ...extra });
      }
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeploying(false);
    }
  };

  // ─── Result screen ───
  if (result) {
    const isHeld = result.held;
    const isQueued = result.queued;
    const dep = result.deployment;
    return (
      <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-mk-dark rounded-2xl border border-white/10 p-6 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
          <span className="text-4xl block mb-3">{isHeld ? '🛡️' : '🔒'}</span>
          <h3 className="font-display text-lg text-white mb-2">
            {isHeld ? 'ITEM HELD!' : 'LOCKED IN!'}
          </h3>
          <p className="text-sm text-gray-300 mb-2">
            {powerUp.name} — {isHeld
              ? `Held for defense${isMultiShot ? ` (${numShots} blocking charges)` : ''}`
              : `Week ${dep?.week}`}
          </p>

          {dep?.benchPlayerName && (
            <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-2 mb-2">
              <p className="text-xs text-blue-300">💙 Force-benching: {dep.benchPlayerName}</p>
            </div>
          )}

          {dep?.newOpponentCharacter && (
            <div className="bg-purple-900/20 border border-purple-500/20 rounded-lg p-2 mb-2">
              <p className="text-xs text-purple-300">🪄 New opponent: {dep.newOpponentCharacter}</p>
            </div>
          )}

          {isQueued && (
            <div className="bg-mk-darker/60 rounded-xl p-4 mb-4">
              <p className="text-xs text-yellow-400 font-bold uppercase mb-1">Queued for Resolution</p>
              <p className="text-[11px] text-gray-400">
                All power-ups resolve in random order after Thursday kickoff.
                Results will appear in the feed once the commish triggers resolution.
              </p>
              {dep?.targetLeagues && (
                <div className="mt-2 flex gap-1 justify-center flex-wrap">
                  {dep.targetLeagues.map(lk => (
                    <span key={lk} className="text-xs bg-mk-darker px-2 py-0.5 rounded text-gray-300">
                      {LEAGUES[lk]?.emoji} {LEAGUES[lk]?.name}
                    </span>
                  ))}
                </div>
              )}
              {dep?.targetLeague && !dep?.targetLeagues && (
                <p className="text-xs text-gray-400 mt-1">
                  {LEAGUES[dep.targetLeague]?.emoji} {LEAGUES[dep.targetLeague]?.name}
                </p>
              )}
            </div>
          )}

          <button onClick={() => { onDeploy(); onClose(); }}
            className="w-full py-3 bg-mk-blue text-white rounded-xl font-bold hover:bg-mk-blue/80 transition">
            Back to Garage
          </button>
        </div>
      </div>
    );
  }

  const hasMultiSelection = isMultiShot && shotLeagues.some(Boolean);
  const canDeploy = action === 'hold'
    || (isBlueShell ? (league && selectedBenchPlayer) : false)
    || (isKimek ? (league && kimekNewOpponent) : false)
    || (!isBlueShell && !isKimek && (league || hasMultiSelection));

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center sm:p-4" onClick={onClose}>
      <div className="bg-mk-dark rounded-t-2xl sm:rounded-2xl border border-white/10 p-4 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h3 className="font-display text-sm text-mk-blue">DEPLOY POWER-UP</h3>
          {currentWeek && (
            <span className="text-xs text-gray-400 bg-mk-darker px-2 py-1 rounded-lg">Week {currentWeek}</span>
          )}
        </div>

        {/* Power-up card */}
        <div className={`rounded-xl p-3 mb-4 flex items-center gap-3 border ${tierCfg.borderClass}`}>
          {POWER_UP_ICON_MAP[powerUp.name] && (() => { const Icon = POWER_UP_ICON_MAP[powerUp.name]; return <Icon size={44} />; })()}
          <div className="flex-1">
            <p className="font-bold text-white text-sm">{powerUp.name}</p>
            <p className={`text-xs ${tierCfg.textClass}`}>{tierCfg.name}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">{puDef?.effect}</p>
          </div>
        </div>

        {/* Action toggle: use vs hold */}
        {isHoldable && (
          <div className="flex gap-2 mb-4">
            <button onClick={() => setAction('use')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${action === 'use' ? 'bg-mk-blue text-white' : 'bg-mk-darker text-gray-400'}`}>
              🎯 Use Now
            </button>
            <button onClick={() => setAction('hold')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${action === 'hold' ? 'bg-yellow-600 text-white' : 'bg-mk-darker text-gray-400'}`}>
              🛡️ Hold for Defense
            </button>
          </div>
        )}

        {action === 'use' && (
          <div className="space-y-3 mb-6">

            {/* ─── MULTI-SHOT: per-shot league selectors (triple shells) ─── */}
            {isMultiShot && isOffensive && !isAOE ? (
              <>
                <p className="text-xs text-gray-400">Assign each shot to a league — each targets your opponent in that cup</p>
                {Array.from({ length: numShots }).map((_, idx) => (
                  <div key={idx} className="bg-mk-darker/40 rounded-xl p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500 w-14">Shot {idx + 1}</span>
                      <select value={shotLeagues[idx] || ''} onChange={e => updateShotLeague(idx, e.target.value)}
                        className="flex-1 bg-mk-darker border border-white/10 rounded-lg px-2 py-1.5 text-white text-sm focus:border-mk-blue focus:outline-none">
                        <option value="">Skip...</option>
                        {Object.entries(LEAGUES).map(([k, l]) => (
                          <option key={k} value={k}>{l.emoji} {l.name}</option>
                        ))}
                      </select>
                    </div>
                    {/* Show auto-detected opponent for this shot */}
                    {shotLeagues[idx] && (
                      <div className="ml-14">
                        {loadingShotOpponents[idx] ? (
                          <p className="text-[10px] text-gray-500">Looking up opponent...</p>
                        ) : shotOpponents[idx]?.error ? (
                          <p className="text-[10px] text-red-400">{shotOpponents[idx].error}</p>
                        ) : shotOpponents[idx] ? (
                          <div className="flex items-center gap-1.5">
                            <CharacterBadge character={shotOpponents[idx].opponentCharacter} size="xs" />
                            <span className="text-xs text-white font-bold">{shotOpponents[idx].opponentCharacter}</span>
                            <span className="text-[10px] text-red-400 ml-auto">Auto-targeted</span>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                ))}
              </>
            ) : (
              <>
                {/* ─── SINGLE-SHOT: standard league selector ─── */}
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Target League</label>
                  <select value={league} onChange={e => setLeague(e.target.value)}
                    className="w-full bg-mk-darker border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-mk-blue focus:outline-none">
                    <option value="">Select league...</option>
                    {Object.entries(LEAGUES).map(([k, l]) => (
                      <option key={k} value={k}>{l.emoji} {l.name}</option>
                    ))}
                  </select>
                </div>

                {/* Auto-detected opponent (for offensive, non-AOE, single-shot) */}
                {league && isOffensive && !isAOE && (
                  <div className="bg-mk-darker/60 rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase mb-1.5">Your Opponent This Week</p>
                    {loadingOpponent ? (
                      <p className="text-xs text-gray-400">Looking up matchup...</p>
                    ) : opponent?.error ? (
                      <p className="text-xs text-red-400">{opponent.error}</p>
                    ) : opponent ? (
                      <div className="flex items-center gap-2">
                        <CharacterBadge character={opponent.opponentCharacter} size="sm" />
                        <div>
                          <p className="text-sm font-bold text-white">{opponent.opponentCharacter}</p>
                          <p className="text-[10px] text-gray-400">{opponent.opponentName}</p>
                        </div>
                        <span className="ml-auto text-xs text-red-400">Auto-targeted</span>
                      </div>
                    ) : null}
                  </div>
                )}

                {/* Lightning note */}
                {isAOE && league && (
                  <div className="bg-yellow-900/20 border border-yellow-500/20 rounded-xl p-3">
                    <p className="text-xs text-yellow-300">Lightning hits ALL opponents — no specific target needed.</p>
                  </div>
                )}

                {/* ─── BLUE SHELL: Opponent roster picker ─── */}
                {isBlueShell && league && (
                  <div className="bg-mk-darker/60 rounded-xl p-3 space-y-2">
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Choose Starter to Bench</p>
                    {loadingRoster ? (
                      <p className="text-xs text-gray-400">Loading opponent's roster...</p>
                    ) : blueShellRoster?.error ? (
                      <p className="text-xs text-red-400">{blueShellRoster.error}</p>
                    ) : blueShellRoster?.opponent ? (
                      <>
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
                          <CharacterBadge character={blueShellRoster.opponent.character} size="sm" />
                          <div>
                            <p className="text-sm font-bold text-white">{blueShellRoster.opponent.character}</p>
                            <p className="text-[10px] text-gray-400">{blueShellRoster.opponent.name}'s starters</p>
                          </div>
                        </div>
                        <div className="grid gap-1.5">
                          {blueShellRoster.opponent.starters.map(player => (
                            <button key={player.id} onClick={() => setSelectedBenchPlayer(player)}
                              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left transition ${
                                selectedBenchPlayer?.id === player.id
                                  ? 'bg-blue-600/30 border border-blue-400/50 ring-1 ring-blue-400/30'
                                  : 'bg-mk-darker/60 border border-white/5 hover:border-blue-400/30'
                              }`}>
                              <span className="text-[10px] font-bold text-blue-400 w-7">{player.position}</span>
                              <span className="text-xs text-white flex-1">{player.name}</span>
                              <span className="text-[10px] text-gray-500">{player.team}</span>
                              {selectedBenchPlayer?.id === player.id && (
                                <span className="text-[10px] text-blue-300 font-bold">BENCHED</span>
                              )}
                            </button>
                          ))}
                        </div>
                        {selectedBenchPlayer && (
                          <div className="mt-2 bg-blue-900/20 border border-blue-500/20 rounded-lg p-2">
                            <p className="text-xs text-blue-300">
                              💙 {selectedBenchPlayer.name} ({selectedBenchPlayer.position}) will be force-benched
                            </p>
                          </div>
                        )}
                      </>
                    ) : null}
                  </div>
                )}

                {/* ─── KIMEK'S MAGIC: Matchup change picker ─── */}
                {isKimek && league && (
                  <div className="bg-mk-darker/60 rounded-xl p-3 space-y-3">
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Choose New Matchup</p>
                    {loadingKimek ? (
                      <p className="text-xs text-gray-400">Loading standings & matchup...</p>
                    ) : kimekData?.error ? (
                      <p className="text-xs text-red-400">{kimekData.error}</p>
                    ) : kimekData?.standings ? (() => {
                      const currentOppId = kimekData.currentOpponent?.ownerId;
                      const userStanding = kimekData.standings.find(s => s.ownerId === ownerId);
                      const userRank = userStanding ? kimekData.standings.indexOf(userStanding) + 1 : 999;
                      const oppStanding = kimekData.standings.find(s => s.ownerId === currentOppId);
                      const oppRank = oppStanding ? kimekData.standings.indexOf(oppStanding) + 1 : 999;
                      const teamsAbove = kimekData.standings.filter(s => {
                        const rank = kimekData.standings.indexOf(s) + 1;
                        return rank < userRank && s.ownerId !== ownerId && s.ownerId !== currentOppId;
                      });
                      const teamsBelow = kimekData.standings.filter(s => {
                        const rank = kimekData.standings.indexOf(s) + 1;
                        return rank > userRank && s.ownerId !== ownerId && s.ownerId !== currentOppId;
                      });

                      return (
                        <>
                          {/* Current matchup context */}
                          <div className="bg-mk-darker/80 rounded-lg p-2.5">
                            <p className="text-xs text-gray-400">
                              You are ranked <span className="text-white font-bold">#{userRank}</span>
                              {kimekData.currentOpponent && (
                                <> — currently facing <span className="text-white font-bold">{kimekData.currentOpponent.character}</span> (#{oppRank})</>
                              )}
                            </p>
                          </div>

                          {/* Two options */}
                          {!kimekChoice && (
                            <div className="grid gap-2">
                              {teamsAbove.length > 0 && (
                                <button onClick={() => setKimekChoice('pick')}
                                  className="flex items-center gap-3 p-3 rounded-xl bg-purple-900/20 border border-purple-500/20 hover:border-purple-400/40 transition text-left">
                                  <span className="text-lg">🎯</span>
                                  <div>
                                    <p className="text-xs text-white font-bold">Pick a team ranked above you</p>
                                    <p className="text-[10px] text-gray-400">{teamsAbove.length} team{teamsAbove.length !== 1 ? 's' : ''} available</p>
                                  </div>
                                </button>
                              )}
                              {teamsBelow.length > 0 && (
                                <button onClick={() => {
                                  setKimekChoice('random');
                                  // Randomly pick from teams below
                                  const pick = teamsBelow[Math.floor(Math.random() * teamsBelow.length)];
                                  setKimekNewOpponent(pick);
                                }}
                                  className="flex items-center gap-3 p-3 rounded-xl bg-green-900/20 border border-green-500/20 hover:border-green-400/40 transition text-left">
                                  <span className="text-lg">🎲</span>
                                  <div>
                                    <p className="text-xs text-white font-bold">Randomly assign from teams below you</p>
                                    <p className="text-[10px] text-gray-400">{teamsBelow.length} team{teamsBelow.length !== 1 ? 's' : ''} in the pool</p>
                                  </div>
                                </button>
                              )}
                              {teamsAbove.length === 0 && teamsBelow.length === 0 && (
                                <p className="text-xs text-red-400">No eligible opponents to swap to.</p>
                              )}
                            </div>
                          )}

                          {/* Pick mode: show teams above */}
                          {kimekChoice === 'pick' && !kimekNewOpponent && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <p className="text-[10px] text-purple-300 uppercase font-bold">Teams Ranked Above You</p>
                                <button onClick={() => setKimekChoice(null)} className="text-[10px] text-gray-500 hover:text-white">← Back</button>
                              </div>
                              <div className="grid gap-1.5">
                                {teamsAbove.map(s => (
                                  <button key={s.ownerId} onClick={() => setKimekNewOpponent(s)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-mk-darker/60 border border-white/5 hover:border-purple-400/40 transition text-left">
                                    <span className="text-[10px] font-bold text-purple-400 w-6">#{kimekData.standings.indexOf(s) + 1}</span>
                                    <CharacterBadge character={s.character} size="xs" />
                                    <span className="text-xs text-white flex-1">{s.character}</span>
                                    <span className="text-[10px] text-gray-500">{s.wins}-{s.losses}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Result: show selected new opponent */}
                          {kimekNewOpponent && (
                            <div className="bg-purple-900/20 border border-purple-500/20 rounded-lg p-3">
                              <p className="text-[10px] text-gray-400 uppercase mb-1.5">
                                {kimekChoice === 'random' ? '🎲 Randomly Assigned' : '🎯 Your Choice'}
                              </p>
                              <div className="flex items-center gap-2">
                                <CharacterBadge character={kimekNewOpponent.character} size="sm" />
                                <div>
                                  <p className="text-sm font-bold text-white">{kimekNewOpponent.character}</p>
                                  <p className="text-[10px] text-gray-400">
                                    #{kimekData.standings.indexOf(kimekNewOpponent) + 1} · {kimekNewOpponent.wins}-{kimekNewOpponent.losses} · {kimekNewOpponent.pointsFor?.toFixed(1)} PF
                                  </p>
                                </div>
                                <span className="ml-auto text-xs text-purple-300 font-bold">NEW OPP</span>
                              </div>
                              <button onClick={() => { setKimekNewOpponent(null); setKimekChoice(null); }}
                                className="text-[10px] text-gray-500 hover:text-white mt-2">Change selection</button>
                            </div>
                          )}
                        </>
                      );
                    })() : null}
                  </div>
                )}
              </>
            )}

            {/* Notes */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">Notes (optional)</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)}
                className="w-full bg-mk-darker border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-mk-blue focus:outline-none resize-none"
                rows={2} placeholder="Strategy notes, specific players, etc." />
            </div>
          </div>
        )}

        {action === 'hold' && (
          <div className="mb-6">
            <div className="bg-yellow-900/20 border border-yellow-500/20 rounded-xl p-3">
              <p className="text-xs text-yellow-300">
                {isMultiShot
                  ? `This triple shell will be held with ${numShots} defensive charges. If an opponent fires a shell at you, one charge blocks the hit automatically.`
                  : 'This shell will be held and must be deployed before you can use any other power-up.'
                }
              </p>
            </div>
          </div>
        )}

        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 bg-mk-darker text-gray-400 rounded-xl text-sm hover:text-white transition">Cancel</button>
          <button onClick={handleDeploy} disabled={!canDeploy || deploying || !currentWeek}
            className={`flex-1 py-2 text-white rounded-xl font-bold text-sm transition disabled:opacity-50 ${
              action === 'hold' ? 'bg-yellow-600 hover:bg-yellow-500' : 'bg-mk-blue hover:bg-mk-blue/80'
            }`}>
            {deploying ? 'Deploying...' : action === 'hold' ? '🛡️ Hold for Defense' : '🎯 Deploy!'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Fire Held Shell Modal ───
function FireHeldModal({ heldItem, ownerId, onClose, onDeploy }) {
  const [league, setLeague] = useState('');
  const [notes, setNotes] = useState('');
  const [deploying, setDeploying] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(null);
  const [opponent, setOpponent] = useState(null);
  const [loadingOpponent, setLoadingOpponent] = useState(false);

  // Multi-shot state
  const [shotLeagues, setShotLeagues] = useState(['', '', '']);
  const [shotOpponents, setShotOpponents] = useState([null, null, null]);
  const [loadingShotOpponents, setLoadingShotOpponents] = useState([false, false, false]);

  const puDef = POWER_UPS.find(p => p.name === heldItem.name);
  const isOffensive = puDef?.type === 'offensive' || puDef?.type === 'offensive-aoe';
  const isAOE = puDef?.type === 'offensive-aoe';
  const isMultiShot = (puDef?.shots || 1) > 1;
  const numShots = puDef?.shots || 1;
  const tierCfg = TIER_CONFIG[heldItem.tier] || TIER_CONFIG[1];
  const shots = heldItem.defensiveShotsLeft || (isMultiShot ? numShots : 0);

  useEffect(() => {
    api.getCurrentWeek()
      .then(data => setCurrentWeek(data.week))
      .catch(() => setError('Could not determine current NFL week'));
  }, []);

  // Auto-lookup opponent for single-shot
  useEffect(() => {
    if (isMultiShot || !league || !currentWeek || !isOffensive || isAOE) {
      setOpponent(null);
      return;
    }
    setLoadingOpponent(true);
    api.getOpponent(ownerId, league, currentWeek)
      .then(data => setOpponent(data))
      .catch(err => setOpponent({ error: err.message }))
      .finally(() => setLoadingOpponent(false));
  }, [league, currentWeek, ownerId, isOffensive, isAOE, isMultiShot]);

  // Auto-lookup opponents for multi-shot
  const updateShotLeague = (idx, value) => {
    setShotLeagues(prev => { const n = [...prev]; n[idx] = value; return n; });
  };

  useEffect(() => {
    if (!isMultiShot || !currentWeek) return;
    shotLeagues.forEach((lk, idx) => {
      if (!lk) {
        setShotOpponents(prev => { const n = [...prev]; n[idx] = null; return n; });
        return;
      }
      setLoadingShotOpponents(prev => { const n = [...prev]; n[idx] = true; return n; });
      api.getOpponent(ownerId, lk, currentWeek)
        .then(data => setShotOpponents(prev => { const n = [...prev]; n[idx] = data; return n; }))
        .catch(err => setShotOpponents(prev => { const n = [...prev]; n[idx] = { error: err.message }; return n; }))
        .finally(() => setLoadingShotOpponents(prev => { const n = [...prev]; n[idx] = false; return n; }));
    });
  }, [shotLeagues[0], shotLeagues[1], shotLeagues[2], currentWeek, ownerId, isMultiShot]);

  const handleFire = async () => {
    setDeploying(true);
    setError('');
    try {
      let res;
      if (isMultiShot && isOffensive && !isAOE) {
        const activeLanes = shotLeagues.filter(Boolean);
        if (activeLanes.length === 0) { setError('Select at least one league'); setDeploying(false); return; }
        res = await api.deployHeldItem(ownerId, { targetLeagues: activeLanes, notes });
      } else if (isOffensive && !isAOE) {
        if (!league) { setError('Select a league to target'); setDeploying(false); return; }
        res = await api.deployHeldItem(ownerId, { targetLeague: league, notes });
      } else {
        res = await api.deployHeldItem(ownerId, { notes });
      }
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeploying(false);
    }
  };

  // Result screen
  if (result) {
    return (
      <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-mk-dark rounded-2xl border border-white/10 p-6 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
          <span className="text-4xl block mb-3">🎯</span>
          <h3 className="font-display text-lg text-white mb-2">SHELL FIRED!</h3>
          <p className="text-sm text-gray-300 mb-4">{heldItem.name} has been deployed</p>
          <div className="bg-mk-darker/60 rounded-xl p-4 mb-4">
            <p className="text-xs text-yellow-400 font-bold uppercase mb-1">Queued for Resolution</p>
            <p className="text-[11px] text-gray-400">
              Results will appear in the feed once the commish triggers resolution.
            </p>
          </div>
          <button onClick={() => { onDeploy(); onClose(); }}
            className="w-full py-3 bg-mk-blue text-white rounded-xl font-bold hover:bg-mk-blue/80 transition">
            Back to Garage
          </button>
        </div>
      </div>
    );
  }

  const Icon = POWER_UP_ICON_MAP[heldItem.name];
  const hasMultiSelection = isMultiShot && shotLeagues.some(Boolean);
  const canFire = isOffensive && !isAOE ? (isMultiShot ? hasMultiSelection : !!league) : true;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-end sm:items-center justify-center sm:p-4" onClick={onClose}>
      <div className="bg-mk-dark rounded-t-2xl sm:rounded-2xl border border-white/10 p-4 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-sm text-red-400">🎯 FIRE HELD SHELL</h3>
          {currentWeek && (
            <span className="text-xs text-gray-400 bg-mk-darker px-2 py-1 rounded-lg">Week {currentWeek}</span>
          )}
        </div>

        {/* Held item card */}
        <div className={`rounded-xl p-3 mb-4 flex items-center gap-3 border ${tierCfg.borderClass}`}>
          {Icon && (() => { return <Icon size={44} />; })()}
          <div>
            <p className="font-bold text-white text-sm">{heldItem.name}</p>
            <p className={`text-[10px] font-bold uppercase ${tierCfg.textClass}`}>
              {TIER_CONFIG[heldItem.tier]?.name} — Held since Week {heldItem.heldWeek || '?'}
            </p>
            {shots > 0 && (
              <p className="text-[10px] text-yellow-400 mt-0.5">🛡️ {shots} defensive charge{shots !== 1 ? 's' : ''}</p>
            )}
          </div>
        </div>

        {/* Target selection for offensive shells */}
        {isOffensive && !isAOE && !isMultiShot && (
          <div className="mb-4">
            <label className="text-xs text-gray-400 block mb-1.5 font-bold uppercase">Select League to Target</label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(LEAGUES).map(([key, l]) => (
                <button key={key} onClick={() => setLeague(key)}
                  className={`p-2.5 rounded-xl text-center border transition-all ${
                    league === key ? 'border-red-500 bg-red-900/30 text-white' : 'border-white/10 bg-mk-darker text-gray-400 hover:border-white/20'
                  }`}>
                  <span className="text-lg block">{l.emoji}</span>
                  <span className="text-[10px] font-bold block mt-0.5">{l.name.replace(' Cup', '')}</span>
                </button>
              ))}
            </div>
            {opponent && !opponent.error && (
              <p className="text-xs text-gray-400 mt-2">
                Target: <span className="text-red-400 font-bold">{opponent.character}</span> ({opponent.name})
              </p>
            )}
            {loadingOpponent && <p className="text-[10px] text-gray-500 mt-1">Looking up opponent...</p>}
          </div>
        )}

        {/* Multi-shot target selection */}
        {isOffensive && !isAOE && isMultiShot && (
          <div className="mb-4">
            <label className="text-xs text-gray-400 block mb-1.5 font-bold uppercase">
              Assign {numShots} Shots Across Leagues
            </label>
            {Array.from({ length: numShots }).map((_, idx) => (
              <div key={idx} className="mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-14">Shot {idx + 1}:</span>
                  <div className="flex gap-1.5 flex-1">
                    {Object.entries(LEAGUES).map(([key, l]) => (
                      <button key={key} onClick={() => updateShotLeague(idx, shotLeagues[idx] === key ? '' : key)}
                        className={`flex-1 py-1.5 rounded-lg text-center border text-[10px] font-bold transition-all ${
                          shotLeagues[idx] === key ? 'border-red-500 bg-red-900/30 text-white' : 'border-white/10 bg-mk-darker text-gray-500 hover:border-white/20'
                        }`}>
                        {l.emoji} {l.name.replace(' Cup', '')}
                      </button>
                    ))}
                  </div>
                </div>
                {shotOpponents[idx] && !shotOpponents[idx].error && (
                  <p className="text-[10px] text-gray-500 ml-14 mt-0.5">→ {shotOpponents[idx].character}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Notes */}
        <div className="mb-4">
          <label className="text-xs text-gray-400 block mb-1 font-bold uppercase">Notes (optional)</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)}
            className="w-full bg-mk-darker border border-white/10 rounded-xl p-3 text-sm text-white resize-none focus:border-red-500/50 focus:outline-none"
            rows={2} placeholder="Strategy notes..." />
        </div>

        {error && <div className="mb-3 p-2 bg-red-900/30 border border-red-500/30 rounded-lg text-xs text-red-300">{error}</div>}

        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-3 bg-mk-darker text-gray-400 rounded-xl font-bold border border-white/10 hover:bg-mk-darker/80 transition">
            Cancel
          </button>
          <button onClick={handleFire} disabled={deploying || !canFire}
            className="flex-1 py-3 rounded-xl font-bold text-white transition-all disabled:opacity-40 bg-red-600 hover:bg-red-500">
            {deploying ? 'Firing...' : '🎯 Fire Shell!'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Activity Feed (deployments only — rolls are secret) ───
function ActivityFeed() {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getFeed().then(setFeed).catch(() => setFeed([])).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-gray-500 text-sm text-center py-4">Loading feed...</p>;

  // Show earned announcements + deployments — but never reveal WHAT was rolled
  const publicFeed = feed.filter(e => e.type === 'deploy' || e.type === 'hold' || e.type === 'earned');

  if (publicFeed.length === 0) return (
    <div className="text-center py-8">
      <span className="text-3xl block mb-2">🔇</span>
      <p className="text-gray-500 text-sm">No power-up activity yet this season</p>
      <p className="text-gray-600 text-[10px] mt-1">Earned rolls and deployments will appear here</p>
    </div>
  );

  return (
    <div className="space-y-2">
      {publicFeed.slice(0, 30).map((entry, i) => {
        const isDeploy = entry.type === 'deploy';
        const isHold = entry.type === 'hold';
        const isEarned = entry.type === 'earned';
        const tierCfg = entry.tier ? (TIER_CONFIG[entry.tier] || TIER_CONFIG[1]) : null;
        return (
          <div key={i} className="bg-mk-darker/40 rounded-xl p-3 flex items-center gap-3">
            <span className="text-lg">{isEarned ? '🎁' : isDeploy ? '🎯' : '🛡️'}</span>
            <CharacterBadge character={entry.character} size="xs" />
            <div className="flex-1">
              <p className="text-sm text-white">
                <span className="font-bold">{entry.character}</span>
                {isEarned && (
                  <span className="text-gray-400"> earned {entry.count} power-up{entry.count > 1 ? 's' : ''} <span className="text-gray-600">🔒</span></span>
                )}
                {isDeploy && (
                  <>
                    <span className="text-gray-400"> deployed </span>
                    <span className={tierCfg?.textClass}>{entry.powerUp}</span>
                    {entry.targetCharacter && (
                      <span className="text-gray-400"> on <span className="text-red-400">{entry.targetCharacter}</span></span>
                    )}
                  </>
                )}
                {isHold && (
                  <>
                    <span className="text-gray-400"> is holding </span>
                    <span className={tierCfg?.textClass}>{entry.powerUp}</span>
                  </>
                )}
              </p>
              <p className="text-[10px] text-gray-500">
                {entry.week === 0 ? 'Pre-season' : `Week ${entry.week}`}
                {entry.targetLeague && ` • ${LEAGUES[entry.targetLeague]?.name || entry.targetLeague}`}
                {entry.shotResults && ` • Impact: ${entry.shotResults.totalImpact} pts`}
              </p>
            </div>
            <span className="text-[10px] text-gray-600">
              {entry.at ? new Date(entry.at).toLocaleDateString() : ''}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Rarity helpers ───
const RARITY_LABELS = {
  1: { name: 'Common',    color: 'text-gray-400',   border: 'border-gray-500/40',    shadow: '' },
  2: { name: 'Uncommon',  color: 'text-emerald-400', border: 'border-emerald-500/50', shadow: '' },
  3: { name: 'Rare',      color: 'text-blue-400',    border: 'border-blue-500/50',    shadow: '' },
  4: { name: 'Epic',      color: 'text-purple-400',  border: 'border-purple-500/50',  shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.15)]' },
  5: { name: 'Legendary', color: 'text-yellow-400',  border: 'border-yellow-500/50',  shadow: 'shadow-[0_0_25px_rgba(255,211,58,0.2)]' },
};

// ─── Main Dashboard (post-login) ───
function Dashboard({ sleeper }) {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deployModal, setDeployModal] = useState(null);
  const [fireHeldModal, setFireHeldModal] = useState(false);
  const [error, setError] = useState('');
  const [apiAvailable, setApiAvailable] = useState(true);
  const [tab, setTab] = useState('garage'); // 'garage' | 'feed' | 'rules'
  const [profileTab, setProfileTab] = useState('powerups'); // 'schedule' | 'rosters' | 'badges' | 'powerups'

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const inv = await api.getInventory(user.ownerId);
      setData(inv);
      setApiAvailable(true);
    } catch (err) {
      if (err.message?.includes('API error') || err.message?.includes('Failed to fetch') || err.message?.includes('Unexpected token')) {
        setApiAvailable(false);
        setData({ inventory: [], history: [] });
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [user.ownerId]);

  if (loading) return <LoadingSpinner message="Loading your power-ups..." />;

  const inventory = data?.inventory || [];
  const history = data?.history || [];
  const heldItem = data?.heldItem || null;
  const avatarUrl = CHARACTER_IMAGES[user.character] || '/characters/mario.webp';

  return (
    <div>
      {/* ─── Page heading ─── */}
      <div className="flex items-end justify-between gap-3 mb-5">
        <div>
          <p className="text-[11px] text-[#41c8ff] uppercase tracking-[.18em] font-black mb-1">
            My Profile / Player Garage
          </p>
          <h1 className="font-display text-2xl sm:text-4xl text-white tracking-tight leading-none">
            {user.character}'s Garage
          </h1>
          <p className="text-sm text-gray-400 mt-1">{user.name}'s season headquarters</p>
        </div>
        <button onClick={logout}
          className="text-xs text-green-400 font-black border border-green-700 bg-green-900/30 rounded-full px-3 py-2 hover:bg-green-900/50 transition shrink-0 active:scale-95">
          ● Racer online
        </button>
      </div>

      {/* ─── Garage scene (illustrated background) ─── */}
      <section
        className="relative rounded-[23px] border border-[#4b5f91] overflow-hidden mb-5"
        style={{
          background: 'linear-gradient(rgba(6,18,42,0.19), rgba(6,18,42,0.03) 56%, rgba(8,17,41,0.31)), url(/garage/garage.webp) center center / cover no-repeat',
          minHeight: '500px',
          boxShadow: '0 24px 70px rgba(0,0,0,.5)',
        }}
      >
        <div className="relative z-10 px-5 pt-6 pb-5 sm:px-8 sm:pt-8">
          {/* Identity card */}
          <div className="text-center mb-5" style={{ textShadow: '0 2px 12px #000' }}>
            <img
              src={avatarUrl}
              alt={user.character}
              className="w-[75px] h-[75px] object-cover rounded-full border-[3px] border-yellow-400 mx-auto mb-2"
              style={{ boxShadow: '0 0 28px rgba(255,211,58,0.4)', background: '#552e22' }}
            />
            <p className="text-[10px] tracking-[.14em] uppercase font-black text-yellow-400 mb-0.5">
              Garage owner
            </p>
            <p className="text-2xl font-bold text-white leading-none tracking-tight mb-0.5">
              {user.character}
            </p>
            <p className="text-[13px] text-[#d4ddf2]">{user.name}</p>
          </div>

          {/* Profile tabs (inside garage scene) */}
          <div className="flex justify-center gap-2 flex-wrap mb-7">
            {[
              { key: 'schedule', label: 'My Schedule' },
              { key: 'rosters',  label: 'My Rosters' },
              { key: 'badges',   label: 'My Badges' },
              { key: 'powerups', label: 'My Power-Ups' },
            ].map(t => (
              <button key={t.key}
                onClick={() => setProfileTab(t.key)}
                className={`px-3.5 py-2 rounded-[10px] text-xs font-extrabold border transition-all ${
                  profileTab === t.key
                    ? 'bg-[#1688d2] text-white border-[#4dd4ff] shadow-[0_5px_20px_rgba(20,157,221,0.47)]'
                    : 'bg-[#0b1638]/85 text-[#d6e3ff] border-[#5b75a4] hover:border-[#4dd4ff]/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Schedule / Rosters / Badges tabs */}
          {profileTab !== 'powerups' && (
            <div className="rounded-2xl border border-[#6e8aba] p-4 sm:p-6"
              style={{ background: 'rgba(16,27,55,0.85)' }}
            >
              {profileTab === 'schedule' && sleeper && <MyScheduleTab sleeper={sleeper} ownerId={user.ownerId} />}
              {profileTab === 'rosters' && sleeper && <MyRostersTab sleeper={sleeper} ownerId={user.ownerId} />}
              {profileTab === 'badges' && sleeper && <MyBadgesTab sleeper={sleeper} ownerId={user.ownerId} />}
              {!sleeper && (
                <p className="text-gray-500 text-center py-8">Loading season data...</p>
              )}
            </div>
          )}

          {/* Inventory Bay (inside scene) */}
          {profileTab === 'powerups' && <div>
            <div className="flex items-center justify-between mb-3" style={{ textShadow: '0 2px 8px #000' }}>
              <h2 className="text-[15px] uppercase tracking-[.15em] font-bold text-white">Inventory Bay</h2>
              <span className="text-xs font-black text-yellow-400">{inventory.length} / 3 Equipped</span>
            </div>

            {!apiAvailable && (
              <div className="mb-4 p-4 bg-yellow-900/30 border border-yellow-500/30 rounded-xl text-sm text-yellow-200">
                <p className="font-bold mb-1">Backend Not Connected</p>
                <p className="text-yellow-300/80">The Cloudflare KV backend hasn't been deployed yet. Power-up features will be available once deployed.</p>
              </div>
            )}

            {error && <div className="mb-4 p-3 bg-red-900/30 border border-red-500/30 rounded-xl text-sm text-red-300">{error}</div>}

            {/* Held Shell Banner */}
            {heldItem && (() => {
              const HeldIcon = POWER_UP_ICON_MAP[heldItem.name];
              const heldPuDef = POWER_UPS.find(p => p.name === heldItem.name);
              const heldTier = TIER_CONFIG[heldItem.tier] || TIER_CONFIG[1];
              const shots = heldItem.defensiveShotsLeft || (heldPuDef?.shots > 1 ? heldPuDef.shots : 0);
              return (
                <div className="mb-4 p-4 rounded-2xl border-2 border-yellow-500/60 bg-gradient-to-r from-yellow-900/30 via-yellow-800/20 to-yellow-900/30"
                  style={{ boxShadow: '0 0 20px rgba(234,179,8,0.15)' }}>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 flex items-center justify-center shrink-0">
                      {HeldIcon ? <HeldIcon size={52} /> : <span className="text-4xl">{heldPuDef?.icon}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-yellow-400 text-lg">🛡️</span>
                        <h3 className="font-bold text-white text-sm">HELD: {heldItem.name}</h3>
                        {shots > 0 && (
                          <span className="text-[10px] font-bold bg-yellow-600/40 text-yellow-300 px-2 py-0.5 rounded-full">
                            {shots} defensive charge{shots !== 1 ? 's' : ''} remaining
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mb-1">
                        Held since Week {heldItem.heldWeek || '?'} — must fire this before deploying from inventory
                      </p>
                    </div>
                    <button
                      onClick={() => setFireHeldModal(true)}
                      className="shrink-0 px-5 py-3 rounded-xl font-black text-sm text-white border border-red-500 transition-all hover:shadow-[0_0_18px_rgba(239,68,68,0.4)] active:scale-95"
                      style={{ background: 'linear-gradient(#dc2626, #b91c1c)' }}
                    >
                      🎯 Fire!
                    </button>
                  </div>
                </div>
              );
            })()}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[0, 1, 2].map(i => {
                const item = inventory[i];
                if (!item) {
                  return (
                    <div key={i}
                      className="min-h-[244px] border border-dashed border-[#6d87ad]/60 rounded-2xl bg-[#0b1430]/65 flex flex-col items-center justify-center gap-1.5 text-center p-4 sm:p-6"
                    >
                      <span className="text-[34px] text-[#5c86bc]">+</span>
                      <strong className="text-sm text-gray-300">Empty bay</strong>
                      <small className="text-[11px] text-gray-500">Your next power-up appears here</small>
                    </div>
                  );
                }

                const tierCfg = TIER_CONFIG[item.tier] || TIER_CONFIG[1];
                const rarity = RARITY_LABELS[item.tier] || RARITY_LABELS[1];
                const Icon = POWER_UP_ICON_MAP[item.name];
                const puDef = POWER_UPS.find(p => p.name === item.name);
                const isLegendary = item.tier >= 4;

                return (
                  <div key={i}
                    className={`group min-h-[244px] rounded-2xl p-3.5 sm:p-4 flex flex-col items-center text-center relative overflow-hidden transition-all duration-200 hover:-translate-y-1.5 ${
                      isLegendary
                        ? 'border border-yellow-500/50 shadow-[0_10px_30px_rgba(0,0,0,.56),0_0_25px_rgba(255,197,49,0.19)]'
                        : `border ${rarity.border}`
                    }`}
                    style={{
                      background: 'linear-gradient(160deg, rgba(16,27,58,0.85), rgba(11,19,45,0.81))',
                      boxShadow: isLegendary ? undefined : '0 10px 30px rgba(0,0,0,.56), inset 0 1px rgba(255,255,255,0.16)',
                    }}
                  >
                    {/* Power-up artwork */}
                    {Icon
                      ? <div className="h-[120px] w-[120px] flex items-center justify-center mb-1 drop-shadow-[0_8px_16px_rgba(0,0,0,.6)]">
                          <Icon size={100} />
                        </div>
                      : <div className="h-[120px] w-[120px] flex items-center justify-center mb-1 text-6xl">{puDef?.icon}</div>
                    }

                    <h3 className="text-base font-bold text-white mb-0.5">{item.name}</h3>
                    <p className={`text-[10px] font-black uppercase tracking-[.13em] ${rarity.color} mb-1`}>
                      {rarity.name}
                    </p>
                    <p className="text-[11px] text-[#d7dff2] leading-snug mb-3 min-h-[30px]">{puDef?.effect}</p>

                    <button
                      onClick={() => setDeployModal({ item, index: i })}
                      className="mt-auto w-full py-2.5 rounded-[9px] font-black text-sm text-white border border-[#4bd0ff] transition-all hover:shadow-[0_0_14px_rgba(75,208,255,0.3)] active:scale-95"
                      style={{ background: 'linear-gradient(#137cad, #0e5e90)' }}
                    >
                      Deploy
                    </button>
                  </div>
                );
              })}
            </div>
          </div>}
        </div>
      </section>

      {/* ─── Sub-tabs (below garage scene) ─── */}
      <div className="flex gap-2 mb-5">
        {[
          { key: 'garage', label: 'My Garage' },
          { key: 'feed',   label: 'Race Feed' },
          { key: 'rules',  label: 'Rules' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-3.5 py-2.5 rounded-[10px] text-xs font-extrabold border transition-all active:scale-95 ${
              tab === t.key
                ? 'bg-[#1688d2] text-white border-[#4dd4ff] shadow-[0_5px_20px_rgba(20,157,221,0.47)]'
                : 'bg-[#0b1638]/85 text-[#d6e3ff] border-[#5b75a4] hover:border-[#4dd4ff]/60'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ─── GARAGE TAB: History + Driver Dashboard ─── */}
      {tab === 'garage' && (
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_.85fr] gap-4">
          {/* Garage History panel */}
          <section
            className="rounded-2xl border border-[#31436f] p-5"
            style={{ background: 'linear-gradient(150deg, #1b2546, #11172f)' }}
          >
            <h2 className="text-[15px] uppercase tracking-[.12em] font-bold text-white mb-3">Garage History</h2>
            {history.length === 0 ? (
              <p className="text-sm text-gray-600 text-center py-4">No power-up history yet</p>
            ) : (
              <div>
                {history.slice(0, 15).map((entry, i) => {
                  const tierCfg = TIER_CONFIG[entry.tier] || TIER_CONFIG[1];
                  const Icon = POWER_UP_ICON_MAP[entry.powerUp];
                  return (
                    <div key={i} className="flex items-center gap-3 py-2.5 border-t border-white/[.08] first:border-0">
                      {Icon
                        ? <div className="w-[44px] h-[44px] flex items-center justify-center shrink-0"><Icon size={40} /></div>
                        : <span className="text-3xl shrink-0 w-[44px] text-center">
                            {entry.type === 'roll' ? '🎲' : entry.type === 'deployed' ? '🎯' : entry.type === 'held' ? '🛡️' : '🗑️'}
                          </span>
                      }
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-white truncate">{entry.powerUp}</p>
                        <p className="text-[11px] text-gray-400">
                          {entry.type === 'roll' ? (entry.autoRolled ? 'Auto-rolled' : 'Rolled') : entry.type === 'deployed' ? 'Deployed' : entry.type === 'held' ? 'Held' : 'Discarded'}
                          {entry.week != null ? ` · Week ${entry.week}` : ''}
                          {entry.targetCharacter ? ` → ${entry.targetCharacter}` : ''}
                          {entry.shotResults ? ` · Impact: ${entry.shotResults.totalImpact} pts` : ''}
                        </p>
                      </div>
                      <time className="text-[11px] text-[#8d9ab9] shrink-0 ml-auto">
                        {entry.at ? new Date(entry.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}
                      </time>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Driver Dashboard panel */}
          <section
            className="rounded-2xl border border-[#31436f] p-5"
            style={{ background: 'linear-gradient(150deg, #1b2546, #11172f)' }}
          >
            <h2 className="text-[15px] uppercase tracking-[.12em] font-bold text-white mb-3">Driver Dashboard</h2>
            <div className="divide-y divide-white/[.08]">
              <div className="flex justify-between py-2.5 text-[13px]">
                <span className="text-gray-400">Racer</span>
                <strong className="text-white">{user.character}</strong>
              </div>
              <div className="flex justify-between py-2.5 text-[13px]">
                <span className="text-gray-400">Power-ups held</span>
                <strong className="text-white">{inventory.length} / 3</strong>
              </div>
              <div className="flex justify-between py-2.5 text-[13px]">
                <span className="text-gray-400">Items deployed</span>
                <strong className="text-white">{history.filter(h => h.type === 'deployed').length}</strong>
              </div>
              <div className="flex justify-between py-2.5 text-[13px]">
                <span className="text-gray-400">Current season</span>
                <strong className="text-white">2026</strong>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap mt-4">
              <a href="https://discord.gg" target="_blank" rel="noopener noreferrer"
                className="rounded-[9px] border border-[#48679f] bg-[#1b3061] text-white font-extrabold text-xs px-3 py-2.5 no-underline hover:bg-[#243d75] transition">
                Discord Server
              </a>
            </div>
          </section>
        </div>
      )}

      {/* ─── FEED TAB ─── */}
      {tab === 'feed' && (
        <section
          className="rounded-2xl border border-[#31436f] p-5"
          style={{ background: 'linear-gradient(150deg, #1b2546, #11172f)' }}
        >
          <h2 className="text-[15px] uppercase tracking-[.12em] font-bold text-white mb-1">Race Feed</h2>
          <p className="text-[10px] text-gray-500 mb-4">All power-up rolls and deployments across the Fantasy Cup</p>
          <ActivityFeed />
        </section>
      )}

      {/* ─── RULES TAB ─── */}
      {tab === 'rules' && (
        <section
          className="rounded-2xl border border-[#31436f] p-5"
          style={{ background: 'linear-gradient(150deg, #1b2546, #11172f)' }}
        >
          <h2 className="text-[15px] uppercase tracking-[.12em] font-bold text-white mb-4">Power-Up Rules</h2>
          <div className="bg-[#0b1430]/60 rounded-xl border border-white/[.06] p-4 mb-8">
            <p className="text-xs text-gray-400 font-bold mb-2">HOW IT WORKS</p>
            <div className="space-y-1.5 text-sm text-gray-300">
              <p>• Power-ups auto-roll every Tuesday after Monday Night Football scores finalize</p>
              <p>• Deploy your power-up before Thursday Night Football kickoff (8:15 PM ET)</p>
              <p>• Power-ups stay in your inventory until you deploy or discard them — max 3 at a time</p>
              <p>• Offensive power-ups (except Lightning) automatically target your current opponent</p>
              <p>• Triple shells fire one shell per league — hitting your opponent in each cup</p>
              <p>• Holding a triple shell gives you defensive charges — if an opponent fires a shell at you, one charge blocks it automatically</p>
              <p>• One power-up per week — choose wisely</p>
              <p>• Shells can be "held" to free up inventory and used for defense</p>
              <p>• Must use your held item before deploying anything else</p>
              <p>• No power-ups during playoffs (Weeks 15-17)</p>
            </div>
          </div>

          <h3 className="text-[13px] uppercase tracking-[.12em] font-bold text-gray-400 mb-3">All Power-Ups</h3>
          <div className="space-y-2">
            {POWER_UPS.map((pu, i) => {
              const tierCfg = TIER_CONFIG[pu.tier];
              const rarity = RARITY_LABELS[pu.tier] || RARITY_LABELS[1];
              const Icon = POWER_UP_ICON_MAP[pu.name];
              return (
                <div key={i}
                  className={`rounded-xl p-3 border flex items-center gap-3 ${rarity.border}`}
                  style={{ background: 'linear-gradient(160deg, rgba(16,27,58,0.7), rgba(11,19,45,0.65))' }}
                >
                  {Icon ? <Icon size={40} /> : <span className="text-2xl">{pu.icon}</span>}
                  <div className="flex-1">
                    <p className="font-bold text-white text-sm">{pu.name}</p>
                    <p className="text-[10px] text-gray-400">{pu.effect}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-bold ${rarity.color}`}>{rarity.name}</span>
                    <p className="text-[10px] text-gray-600">{pu.prob}% chance</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Deploy modal */}
      {deployModal && (
        <DeployModal
          powerUp={deployModal.item}
          powerUpIndex={deployModal.index}
          ownerId={user.ownerId}
          onClose={() => setDeployModal(null)}
          onDeploy={fetchData}
        />
      )}

      {/* Fire held shell modal */}
      {fireHeldModal && heldItem && (
        <FireHeldModal
          heldItem={heldItem}
          ownerId={user.ownerId}
          onClose={() => setFireHeldModal(false)}
          onDeploy={fetchData}
        />
      )}
    </div>
  );
}

// ─── Main Export ───
export default function MyPowerUps({ sleeper }) {
  const { user } = useAuth();
  if (!user) return <LoginForm />;
  return <Dashboard sleeper={sleeper} />;
}
