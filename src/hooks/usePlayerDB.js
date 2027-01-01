import { useState, useEffect } from 'react';

const API = 'https://api.sleeper.app/v1';

// ─── 2026 NFL Bye Weeks (Sleeper doesn't populate bye_week) ───
const BYE_WEEKS_2026 = {
  CAR: 5, KC: 5,
  CIN: 6, DET: 6, MIA: 6, MIN: 6,
  BUF: 7, JAX: 7, LAC: 7, WAS: 7,
  HOU: 8, NO: 8, NYG: 8, SF: 8,
  PIT: 9, TEN: 9,
  CHI: 10, DEN: 10, PHI: 10, TB: 10,
  ATL: 11, CLE: 11, GB: 11, LAR: 11, NE: 11, SEA: 11,
  BAL: 13, IND: 13, LV: 13, NYJ: 13,
  ARI: 14, DAL: 14,
};

// ─── Lightweight player metadata cache ───
// Sleeper's /players/nfl is ~30MB. We fetch it once per session and cache in memory.
let playerCachePromise = null;
let playerCache = null;

export function fetchPlayerDB() {
  if (playerCache) return Promise.resolve(playerCache);
  if (playerCachePromise) return playerCachePromise;
  playerCachePromise = fetch(`${API}/players/nfl`)
    .then(r => {
      if (!r.ok) throw new Error(`Players API ${r.status}`);
      return r.json();
    })
    .then(data => {
      const slim = {};
      for (const [pid, p] of Object.entries(data)) {
        if (!p || !p.position) continue;
        slim[pid] = {
          fn: p.first_name || '',
          ln: p.last_name || '',
          pos: p.position,
          team: p.team || 'FA',
          bye: p.bye_week || BYE_WEEKS_2026[p.team] || null,
        };
      }
      playerCache = slim;
      return slim;
    })
    .catch(() => {
      playerCachePromise = null;
      return null;
    });
  return playerCachePromise;
}

export function getPlayerCache() {
  return playerCache;
}

/**
 * React hook that returns the player DB (loads once, cached globally).
 * @returns {{ playerDB: object|null, loading: boolean }}
 */
export function usePlayerDB() {
  const [playerDB, setPlayerDB] = useState(playerCache);
  const [loading, setLoading] = useState(!playerCache);

  useEffect(() => {
    if (playerCache) { setPlayerDB(playerCache); setLoading(false); return; }
    let cancelled = false;
    fetchPlayerDB().then(db => {
      if (!cancelled) {
        if (db) setPlayerDB(db);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  return { playerDB, loading };
}
