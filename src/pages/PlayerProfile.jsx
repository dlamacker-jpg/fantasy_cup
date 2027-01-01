import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import { useSound } from '../hooks/useSoundEffects';
import { OWNERS, CHARACTER_THEMES, DEPARTED_OWNER_IDS } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';
import { MyScheduleTab, MyRostersTab, MyBadgesTab } from '../components/ProfileTabs';
import MyPowerUpsPage from './MyPowerUps';

// ─── Login prompt (shared with MyPowerUps) ───
const ownerList = Object.entries(OWNERS)
  .filter(([id]) => !DEPARTED_OWNER_IDS.has(id))
  .map(([id, info]) => ({ id, ...info }))
  .sort((a, b) => a.name.localeCompare(b.name));

function LoginGate({ children }) {
  const { user, login } = useAuth();
  const [step, setStep] = useState('pick');
  const [selected, setSelected] = useState(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return children;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password || password.length < 4) { setError('Password must be at least 4 characters'); return; }
    setError(''); setLoading(true);
    try { await login(selected.sleeper, password); }
    catch (err) { setError(err.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  if (step === 'password' && selected) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <div className="bg-mk-dark rounded-2xl border border-white/10 p-5 sm:p-8 text-center">
          <div className="flex justify-center mb-4"><CharacterBadge character={selected.character} size="lg" noLink /></div>
          <h2 className="font-display text-lg text-white mb-1">{selected.character}</h2>
          <p className="text-sm text-gray-400 mb-6">{selected.name}</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-mk-darker border border-white/10 rounded-xl px-4 py-3 text-white text-center focus:border-mk-blue focus:outline-none"
              autoFocus />
            <p className="text-[10px] text-gray-500">First time? This creates your password. Returning? Enter the one you set.</p>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading || password.length < 4}
              className="w-full py-3 bg-mk-blue text-white rounded-xl font-bold hover:bg-mk-blue/80 transition disabled:opacity-50">
              {loading ? 'Checking...' : 'Enter the Race'}
            </button>
          </form>
          <button onClick={() => { setStep('pick'); setSelected(null); }} className="mt-4 text-xs text-gray-500 hover:text-white transition">
            ← Pick a different character
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto mt-8">
      <div className="bg-mk-dark rounded-2xl border border-white/10 p-5 sm:p-8 text-center">
        <span className="text-4xl block mb-4">🏎️</span>
        <h2 className="font-display text-base sm:text-lg text-white mb-2">OWNER LOGIN</h2>
        <p className="text-xs sm:text-sm text-gray-400 mb-4">Select your character below, then set a password.</p>
        <div className="bg-mk-darker/80 rounded-xl border border-white/5 p-3 mb-6 text-left space-y-1.5">
          <p className="text-[10px] font-display text-mk-blue uppercase tracking-wider mb-1">How to log in</p>
          <p className="text-xs text-gray-400 font-body">1. Tap your character below</p>
          <p className="text-xs text-gray-400 font-body">2. First time? Create any password (4+ characters)</p>
          <p className="text-xs text-gray-400 font-body">3. Returning? Enter the password you set before</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
          {ownerList.map(owner => (
            <button key={owner.id} onClick={() => { setSelected(owner); setStep('password'); setPassword(''); setError(''); }}
              className="flex flex-col items-center gap-1.5 p-2.5 sm:p-3 rounded-xl bg-mk-darker border border-white/5 hover:border-mk-blue/40 hover:bg-mk-darker transition-all active:scale-95 min-h-[72px]">
              <CharacterBadge character={owner.character} size="sm" noLink />
              <span className="text-[10px] sm:text-xs text-gray-400 truncate w-full">{owner.character}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MyPowerUpsTab({ sleeper }) {
  return <MyPowerUpsPage sleeper={sleeper} />;
}

// ═══════════════════════════════════════════════════
// MAIN PROFILE PAGE
// ═══════════════════════════════════════════════════
const TABS = [
  { key: 'schedule', label: 'My Schedule', emoji: '📅', icon: '/icons/my-schedule.svg' },
  { key: 'rosters', label: 'My Rosters', emoji: '📋', icon: '/icons/my-rosters.svg' },
  { key: 'badges', label: 'My Badges', emoji: '🏅', icon: '/icons/my-badges.svg' },
  { key: 'powerups', label: 'My Power-Ups', emoji: '🎒', icon: '/icons/my-power-ups.svg' },
];

export default function PlayerProfile({ sleeper }) {
  const { user } = useAuth();
  const { play } = useSound();
  const [activeTab, setActiveTab] = useState('schedule');

  const theme = user ? (CHARACTER_THEMES[user.character] || { primary: '#666' }) : {};

  return (
    <div>
      <LoginGate>
        {/* Profile header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="relative">
              <CharacterBadge character={user?.character} size="lg" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-mk-dark flex items-center justify-center">
                <span className="text-[8px] text-white font-bold">ON</span>
              </div>
            </div>
          </div>
          <h2 className="font-display text-lg text-white">{user?.character}</h2>
          <p className="text-sm text-gray-400">{OWNERS[user?.ownerId]?.name}</p>

          {/* Quick actions */}
          <div className="flex justify-center gap-3 mt-4">
            <a
              href="https://www.leaguesafe.com/league/4454337"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600/20 border border-green-500/30 text-green-400 text-xs font-bold hover:bg-green-600/30 hover:border-green-500/50 transition-all"
            >
              <span>💰</span> Pay Your Dues
            </a>
            <a
              href="https://discord.gg/DbZ44haYW"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-xs font-bold hover:bg-indigo-600/30 hover:border-indigo-500/50 transition-all"
            >
              <span>💬</span> Discord Server
            </a>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex justify-center gap-1 mb-6 bg-mk-dark rounded-xl border border-white/10 p-1.5 max-w-lg mx-auto">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => { setActiveTab(tab.key); play('tab'); }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all flex-1 justify-center ${
                activeTab === tab.key
                  ? 'bg-mk-blue text-white shadow-lg shadow-mk-blue/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon ? <img src={tab.icon} alt="" className="inline-block w-4 h-4" /> : <span>{tab.emoji}</span>}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.replace('My ', '')}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'schedule' && <MyScheduleTab sleeper={sleeper} ownerId={user?.ownerId} />}
          {activeTab === 'rosters' && <MyRostersTab sleeper={sleeper} ownerId={user?.ownerId} />}
          {activeTab === 'badges' && <MyBadgesTab sleeper={sleeper} ownerId={user?.ownerId} />}
          {activeTab === 'powerups' && <MyPowerUpsTab sleeper={sleeper} />}
        </div>
      </LoginGate>
    </div>
  );
}
