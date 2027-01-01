// Power-Up Inventory & Randomizer API
// GET  /api/powerups?ownerId=xxx         — get owner's inventory
// GET  /api/powerups?all=true            — get all owners' inventories (admin)
// POST /api/powerups   { action: "roll", ownerId, week }  — roll a random power-up
// POST /api/powerups   { action: "remove", ownerId, index }  — remove from inventory
// POST /api/powerups   { action: "use", ownerId, index, week, details }  — mark as used

import { POWER_UPS, OWNERS, ACTIVE_OWNERS, rollPowerUpWeighted, getCustomPowerUps, getOwnerRole, json, handleCors } from './_shared.js';

export async function onRequestOptions() {
  return handleCors();
}

// KV key for an owner's power-up inventory
const inventoryKey = (ownerId) => `inventory:${ownerId}`;
const historyKey = (ownerId) => `history:${ownerId}`;
const weekRollsKey = (week) => `weekRolls:${week}`;

async function getInventory(kv, ownerId) {
  const raw = await kv.get(inventoryKey(ownerId));
  return raw ? JSON.parse(raw) : [];
}

async function setInventory(kv, ownerId, items) {
  await kv.put(inventoryKey(ownerId), JSON.stringify(items));
}

async function getHistory(kv, ownerId) {
  const raw = await kv.get(historyKey(ownerId));
  return raw ? JSON.parse(raw) : [];
}

async function addHistory(kv, ownerId, entry) {
  const history = await getHistory(kv, ownerId);
  history.unshift(entry); // newest first
  // Keep last 50 entries
  if (history.length > 50) history.length = 50;
  await kv.put(historyKey(ownerId), JSON.stringify(history));
}

async function getWeekRolls(kv, week) {
  const raw = await kv.get(weekRollsKey(week));
  return raw ? JSON.parse(raw) : {};
}

async function addWeekRoll(kv, week, ownerId) {
  const rolls = await getWeekRolls(kv, week);
  if (!rolls[ownerId]) rolls[ownerId] = 0;
  rolls[ownerId]++;
  await kv.put(weekRollsKey(week), JSON.stringify(rolls));
  return rolls[ownerId];
}

// ─── GET handler ───
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const kv = env.POWERUPS_KV;

  // Admin: get all inventories (active owners only)
  if (url.searchParams.get('all') === 'true') {
    const allData = {};
    await Promise.all(Object.entries(ACTIVE_OWNERS).map(async ([id, info]) => {
      const heldRaw = await kv.get(`held:${id}`);
      allData[id] = {
        ...info,
        ownerId: id,
        inventory: await getInventory(kv, id),
        history: await getHistory(kv, id),
        heldItem: heldRaw ? JSON.parse(heldRaw) : null,
      };
    }));
    return json(allData);
  }

  // Single owner inventory
  const ownerId = url.searchParams.get('ownerId');
  if (!ownerId || !OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);

  // Also fetch held item so the frontend can show "Fire Held Shell" button
  const heldRaw = await kv.get(`held:${ownerId}`);
  const heldItem = heldRaw ? JSON.parse(heldRaw) : null;

  return json({
    ownerId,
    ...OWNERS[ownerId],
    inventory: await getInventory(kv, ownerId),
    history: await getHistory(kv, ownerId),
    heldItem,
  });
}

// ─── POST handler ───
export async function onRequestPost({ request, env }) {
  const kv = env.POWERUPS_KV;
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }

  const { action, ownerId, week, index, details } = body;
  if (!ownerId || !OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);

  if (action === 'roll') {
    // Roll a new power-up
    if (!week) return json({ error: 'week required for roll' }, 400);

    // Check weekly roll cap (max 3)
    const weekRolls = await getWeekRolls(kv, week);
    const currentRolls = weekRolls[ownerId] || 0;
    if (currentRolls >= 3) {
      return json({ error: 'Max 3 power-ups earned per week' }, 400);
    }

    // Check inventory cap (max 3 slots)
    const inventory = await getInventory(kv, ownerId);
    if (inventory.length >= 3) {
      return json({ error: 'Inventory full (3 slots). Must use or discard a power-up first.' }, 400);
    }

    // Roll! (use custom config from KV if available)
    const customPUs = await getCustomPowerUps(kv);
    const powerUp = rollPowerUpWeighted(customPUs);
    powerUp.week = week;
    powerUp.id = `${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;

    inventory.push(powerUp);
    await setInventory(kv, ownerId, inventory);
    await addWeekRoll(kv, week, ownerId);
    await addHistory(kv, ownerId, {
      type: 'roll',
      powerUp: powerUp.name,
      tier: powerUp.tier,
      week,
      at: powerUp.rolledAt,
    });

    return json({
      rolled: powerUp,
      inventory,
      weekRollCount: currentRolls + 1,
    });
  }

  if (action === 'remove') {
    // Remove (discard) a power-up from inventory
    if (index == null) return json({ error: 'index required' }, 400);
    const inventory = await getInventory(kv, ownerId);
    if (index < 0 || index >= inventory.length) return json({ error: 'Invalid index' }, 400);

    const removed = inventory.splice(index, 1)[0];
    await setInventory(kv, ownerId, inventory);
    await addHistory(kv, ownerId, {
      type: 'discard',
      powerUp: removed.name,
      tier: removed.tier,
      at: new Date().toISOString(),
    });

    return json({ removed, inventory });
  }

  if (action === 'use') {
    // Mark a power-up as used (moves to history)
    if (index == null) return json({ error: 'index required' }, 400);
    const inventory = await getInventory(kv, ownerId);
    if (index < 0 || index >= inventory.length) return json({ error: 'Invalid index' }, 400);

    const used = inventory.splice(index, 1)[0];
    await setInventory(kv, ownerId, inventory);
    await addHistory(kv, ownerId, {
      type: 'used',
      powerUp: used.name,
      tier: used.tier,
      week: week || null,
      details: details || '',
      at: new Date().toISOString(),
    });

    return json({ used, inventory });
  }

  // ─── Commissioner: Grant a specific power-up to a racer ───
  if (action === 'grant') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can grant power-ups' }, 403);
    }

    const { powerUpName, week: grantWeek, reason } = body;
    if (!powerUpName) return json({ error: 'powerUpName required' }, 400);

    // Find the power-up definition (check custom config first)
    const customPUs = await getCustomPowerUps(kv);
    const source = customPUs || POWER_UPS;
    const puDef = source.find(p => p.name === powerUpName);
    if (!puDef) return json({ error: `Unknown power-up: ${powerUpName}` }, 400);

    const inventory = await getInventory(kv, ownerId);
    if (inventory.length >= 3) {
      return json({ error: `${OWNERS[ownerId].character} has a full inventory (3/3). Revoke one first.` }, 400);
    }

    const granted = {
      name: puDef.name,
      tier: puDef.tier,
      effect: puDef.effect,
      type: puDef.type,
      holdable: puDef.holdable || false,
      rolledAt: new Date().toISOString(),
      grantedBy: commissionerId,
      week: grantWeek || null,
      id: `grant-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    };

    inventory.push(granted);
    await setInventory(kv, ownerId, inventory);
    await addHistory(kv, ownerId, {
      type: 'commissioner_grant',
      powerUp: granted.name,
      tier: granted.tier,
      week: grantWeek || null,
      reason: reason || '',
      grantedBy: OWNERS[commissionerId]?.character || commissionerId,
      at: granted.rolledAt,
    });

    // Log to commissioner action log
    await addCommissionerLog(kv, {
      action: 'grant',
      targetOwnerId: ownerId,
      targetCharacter: OWNERS[ownerId].character,
      powerUp: granted.name,
      tier: granted.tier,
      reason: reason || '',
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: granted.rolledAt,
    });

    // Add to global feed
    const feedRaw = await kv.get('feed:global');
    const feed = feedRaw ? JSON.parse(feedRaw) : [];
    feed.unshift({
      type: 'commissioner_grant',
      character: OWNERS[ownerId].character,
      ownerId,
      powerUp: granted.name,
      tier: granted.tier,
      week: grantWeek || null,
      at: granted.rolledAt,
    });
    if (feed.length > 300) feed.length = 300;
    await kv.put('feed:global', JSON.stringify(feed));

    return json({ granted, inventory });
  }

  // ─── Commissioner: Revoke a power-up from a racer ───
  if (action === 'revoke') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can revoke power-ups' }, 403);
    }

    if (index == null) return json({ error: 'index required' }, 400);
    const inventory = await getInventory(kv, ownerId);
    if (index < 0 || index >= inventory.length) return json({ error: 'Invalid index' }, 400);

    const revoked = inventory.splice(index, 1)[0];
    await setInventory(kv, ownerId, inventory);

    const reason = body.reason || '';
    await addHistory(kv, ownerId, {
      type: 'commissioner_revoke',
      powerUp: revoked.name,
      tier: revoked.tier,
      reason,
      revokedBy: OWNERS[commissionerId]?.character || commissionerId,
      at: new Date().toISOString(),
    });

    await addCommissionerLog(kv, {
      action: 'revoke',
      targetOwnerId: ownerId,
      targetCharacter: OWNERS[ownerId].character,
      powerUp: revoked.name,
      tier: revoked.tier,
      reason,
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: new Date().toISOString(),
    });

    return json({ revoked, inventory });
  }

  // ─── Ghost Resolution — steal a random power-up from a random owner ───
  if (action === 'ghost-resolve') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can resolve Ghost' }, 403);
    }

    const { ghostOwnerId, week: ghostWeek } = body;
    if (!ghostOwnerId) return json({ error: 'ghostOwnerId required (the owner who played the Ghost)' }, 400);
    if (!ACTIVE_OWNERS[ghostOwnerId]) return json({ error: 'Invalid ghostOwnerId' }, 400);

    // Get this week's pending deploys so we exclude already-deployed items
    // (deployed items are removed from inventory at deploy time, but this is a safety net)
    const pendingKey = `pending-deploys:week:${ghostWeek || 'unknown'}`;
    const pendingRaw = ghostWeek ? await kv.get(pendingKey) : null;
    const pendingDeploys = pendingRaw ? JSON.parse(pendingRaw) : [];
    const deployedItemIds = new Set(pendingDeploys.map(d => d.itemId).filter(Boolean));
    const deployedOwnerIds = new Set(pendingDeploys.map(d => d.ownerId));

    // Find all active owners (excluding the ghost user) who have AVAILABLE items
    // Items that were deployed this week are already removed from inventory at deploy time,
    // but we double-check by filtering out any item IDs that match pending deploys
    const candidates = [];
    for (const [oid] of Object.entries(ACTIVE_OWNERS)) {
      if (oid === ghostOwnerId) continue;
      const inv = await getInventory(kv, oid);
      // Filter to only truly available items (not deployed this week)
      const available = inv.filter(item => !item.id || !deployedItemIds.has(item.id));
      if (available.length > 0) candidates.push({ ownerId: oid, inventory: available, fullInventory: inv });
    }

    if (candidates.length === 0) {
      return json({ error: 'No other owners have power-ups to steal' }, 400);
    }

    // Pick a random owner from candidates
    const target = candidates[Math.floor(Math.random() * candidates.length)];
    // Pick a random available item
    const stolenAvailableIndex = Math.floor(Math.random() * target.inventory.length);
    const stolenItem = target.inventory[stolenAvailableIndex];

    // Remove stolen item from the FULL inventory (find by reference/id)
    const fullInv = target.fullInventory || target.inventory;
    const realIndex = fullInv.findIndex(item =>
      item.id === stolenItem.id || (item.name === stolenItem.name && item.rolledAt === stolenItem.rolledAt)
    );
    if (realIndex >= 0) fullInv.splice(realIndex, 1);

    // Save target's reduced inventory
    await setInventory(kv, target.ownerId, fullInv);

    // Add stolen item to ghost user's inventory (mark it as stolen)
    const ghostInventory = await getInventory(kv, ghostOwnerId);
    const stolenEntry = {
      ...stolenItem,
      stolenFrom: target.ownerId,
      stolenAt: new Date().toISOString(),
      id: `ghost-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    };

    // Check inventory cap
    if (ghostInventory.length >= 3) {
      // Can't add — put it back and error
      fullInv.push(stolenItem);
      await setInventory(kv, target.ownerId, fullInv);
      return json({ error: `${ACTIVE_OWNERS[ghostOwnerId].character} has a full inventory (3/3). Clear a slot first.` }, 400);
    }

    ghostInventory.push(stolenEntry);
    await setInventory(kv, ghostOwnerId, ghostInventory);

    const targetCharacter = ACTIVE_OWNERS[target.ownerId]?.character || 'Unknown';
    const ghostCharacter = ACTIVE_OWNERS[ghostOwnerId]?.character || 'Unknown';

    // Log to both owners' histories
    await addHistory(kv, target.ownerId, {
      type: 'ghost_stolen',
      powerUp: stolenItem.name,
      tier: stolenItem.tier,
      stolenBy: ghostCharacter,
      week: ghostWeek || null,
      at: stolenEntry.stolenAt,
    });

    await addHistory(kv, ghostOwnerId, {
      type: 'ghost_received',
      powerUp: stolenItem.name,
      tier: stolenItem.tier,
      stolenFrom: targetCharacter,
      week: ghostWeek || null,
      at: stolenEntry.stolenAt,
    });

    // Commissioner log
    await addCommissionerLog(kv, {
      action: 'ghost-resolve',
      ghostOwnerId,
      ghostCharacter,
      targetOwnerId: target.ownerId,
      targetCharacter,
      powerUp: stolenItem.name,
      tier: stolenItem.tier,
      week: ghostWeek || null,
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: stolenEntry.stolenAt,
    });

    // Global feed
    const feedRaw = await kv.get('feed:global');
    const feed = feedRaw ? JSON.parse(feedRaw) : [];
    feed.unshift({
      type: 'ghost_steal',
      character: ghostCharacter,
      ownerId: ghostOwnerId,
      stolenFrom: targetCharacter,
      stolenFromId: target.ownerId,
      powerUp: stolenItem.name,
      tier: stolenItem.tier,
      week: ghostWeek || null,
      at: stolenEntry.stolenAt,
    });
    if (feed.length > 300) feed.length = 300;
    await kv.put('feed:global', JSON.stringify(feed));

    return json({
      success: true,
      ghostCharacter,
      targetCharacter,
      stolenPowerUp: stolenItem.name,
      stolenTier: stolenItem.tier,
      message: `${ghostCharacter} stole ${stolenItem.name} from ${targetCharacter}!`,
    });
  }

  // ─── Star Activation — record immunity + 5 pts for the week ───
  if (action === 'star-activate') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can activate Star' }, 403);
    }

    const { week: starWeek } = body;
    if (!starWeek) return json({ error: 'week required' }, 400);
    if (!ACTIVE_OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);

    const character = ACTIVE_OWNERS[ownerId].character;

    // Record star activation in KV
    const starKey = `star-active:week:${starWeek}`;
    const starRaw = await kv.get(starKey);
    const starActive = starRaw ? JSON.parse(starRaw) : [];
    if (starActive.includes(ownerId)) {
      return json({ error: `${character} already has Star active for Week ${starWeek}` }, 400);
    }
    starActive.push(ownerId);
    await kv.put(starKey, JSON.stringify(starActive));

    // History
    await addHistory(kv, ownerId, {
      type: 'star_activated',
      powerUp: 'Star',
      tier: 4,
      week: starWeek,
      at: new Date().toISOString(),
    });

    // Commissioner log
    await addCommissionerLog(kv, {
      action: 'star-activate',
      targetOwnerId: ownerId,
      targetCharacter: character,
      week: starWeek,
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: new Date().toISOString(),
    });

    return json({
      success: true,
      character,
      week: starWeek,
      message: `⭐ ${character} is immune to all power-ups Week ${starWeek} and gets +5 pts.`,
      sleeperAction: 'No manual Sleeper action needed. Immunity is tracked in the platform and +5 pts will be applied at resolution.',
    });
  }

  // ─── Kimek's Magic — change matchup ───
  if (action === 'kimek-resolve') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can resolve Kimek\'s Magic' }, 403);
    }

    const { league: leagueKey, week: kimekWeek, newOpponentId, originalOpponentId } = body;
    if (!kimekWeek) return json({ error: 'week required' }, 400);
    if (!leagueKey) return json({ error: 'league required' }, 400);
    if (!newOpponentId) return json({ error: 'newOpponentId required' }, 400);
    if (!ACTIVE_OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);
    if (!ACTIVE_OWNERS[newOpponentId]) return json({ error: 'Invalid newOpponentId' }, 400);

    const character = ACTIVE_OWNERS[ownerId].character;
    const newOpponentCharacter = ACTIVE_OWNERS[newOpponentId].character;
    const originalOpponentCharacter = originalOpponentId ? (ACTIVE_OWNERS[originalOpponentId]?.character || 'Unknown') : 'Unknown';
    const leagueName = LEAGUES[leagueKey]?.name || leagueKey;

    // History
    await addHistory(kv, ownerId, {
      type: 'kimek_magic_used',
      powerUp: "Kimek's Magic",
      tier: 5,
      week: kimekWeek,
      league: leagueKey,
      originalOpponent: originalOpponentCharacter,
      newOpponent: newOpponentCharacter,
      at: new Date().toISOString(),
    });

    // Commissioner log
    await addCommissionerLog(kv, {
      action: 'kimek-resolve',
      targetOwnerId: ownerId,
      targetCharacter: character,
      league: leagueKey,
      leagueName,
      week: kimekWeek,
      originalOpponent: originalOpponentCharacter,
      originalOpponentId: originalOpponentId || null,
      newOpponent: newOpponentCharacter,
      newOpponentId,
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: new Date().toISOString(),
    });

    return json({
      success: true,
      character,
      league: leagueKey,
      leagueName,
      week: kimekWeek,
      originalOpponent: originalOpponentCharacter,
      newOpponent: newOpponentCharacter,
      message: `🪄 ${character} changed matchup from ${originalOpponentCharacter} to ${newOpponentCharacter} in ${leagueName}`,
      sleeperAction: `In ${leagueName}, change ${character}'s Week ${kimekWeek} matchup from ${originalOpponentCharacter} to ${newOpponentCharacter}.`,
    });
  }

  // ─── Blue Spiked Shell — force bench an opponent's starter ───
  if (action === 'blue-shell-resolve') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can resolve Blue Shell' }, 403);
    }

    const { league: leagueKey, week: shellWeek, targetOwnerId, benchPlayerId, benchPlayerName } = body;
    if (!shellWeek) return json({ error: 'week required' }, 400);
    if (!leagueKey) return json({ error: 'league required' }, 400);
    if (!targetOwnerId) return json({ error: 'targetOwnerId required' }, 400);
    if (!benchPlayerId) return json({ error: 'benchPlayerId required (the starter to bench)' }, 400);
    if (!ACTIVE_OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);

    const character = ACTIVE_OWNERS[ownerId].character;
    const targetCharacter = ACTIVE_OWNERS[targetOwnerId]?.character || OWNERS[targetOwnerId]?.character || 'Unknown';
    const leagueName = LEAGUES[leagueKey]?.name || leagueKey;

    // History
    await addHistory(kv, ownerId, {
      type: 'blue_shell_used',
      powerUp: 'Blue Spiked Shell',
      tier: 5,
      week: shellWeek,
      league: leagueKey,
      targetCharacter,
      benchedPlayer: benchPlayerName || benchPlayerId,
      at: new Date().toISOString(),
    });

    // Commissioner log
    await addCommissionerLog(kv, {
      action: 'blue-shell-resolve',
      targetOwnerId: ownerId,
      targetCharacter: character,
      victimOwnerId: targetOwnerId,
      victimCharacter: targetCharacter,
      league: leagueKey,
      leagueName,
      week: shellWeek,
      benchedPlayer: benchPlayerName || benchPlayerId,
      benchPlayerId,
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: new Date().toISOString(),
    });

    return json({
      success: true,
      character,
      targetCharacter,
      league: leagueKey,
      leagueName,
      week: shellWeek,
      benchedPlayer: benchPlayerName || benchPlayerId,
      message: `💙 ${character} force-benched ${benchPlayerName || benchPlayerId} from ${targetCharacter}'s lineup in ${leagueName}`,
      sleeperAction: `In ${leagueName}, move ${benchPlayerName || benchPlayerId} from ${targetCharacter}'s starting lineup to their bench for Week ${shellWeek}.`,
    });
  }

  // ─── Warp Pipe — swap bench player for a starter on own team (retro) ───
  if (action === 'warp-pipe-resolve') {
    const commissionerId = request.headers.get('X-Owner-Id') || body.commissionerId;
    const role = getOwnerRole(commissionerId);
    if (role !== 'admin' && role !== 'super_admin') {
      return json({ error: 'Only the commissioner can resolve Warp Pipe' }, 403);
    }

    const {
      league: leagueKey, week: pipeWeek,
      benchPlayerId, benchPlayerName,
      starterPlayerId, starterPlayerName,
    } = body;
    if (!pipeWeek) return json({ error: 'week required' }, 400);
    if (!leagueKey) return json({ error: 'league required' }, 400);
    if (!benchPlayerId || !starterPlayerId) return json({ error: 'benchPlayerId and starterPlayerId required' }, 400);
    if (!ACTIVE_OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);

    const character = ACTIVE_OWNERS[ownerId].character;
    const leagueName = LEAGUES[leagueKey]?.name || leagueKey;

    // History
    await addHistory(kv, ownerId, {
      type: 'warp_pipe_used',
      powerUp: 'Warp Pipe',
      tier: 5,
      week: pipeWeek,
      league: leagueKey,
      swappedIn: benchPlayerName || benchPlayerId,
      swappedOut: starterPlayerName || starterPlayerId,
      at: new Date().toISOString(),
    });

    // Commissioner log
    await addCommissionerLog(kv, {
      action: 'warp-pipe-resolve',
      targetOwnerId: ownerId,
      targetCharacter: character,
      league: leagueKey,
      leagueName,
      week: pipeWeek,
      swappedIn: benchPlayerName || benchPlayerId,
      swappedInId: benchPlayerId,
      swappedOut: starterPlayerName || starterPlayerId,
      swappedOutId: starterPlayerId,
      by: commissionerId,
      byCharacter: OWNERS[commissionerId]?.character || 'Unknown',
      at: new Date().toISOString(),
    });

    return json({
      success: true,
      character,
      league: leagueKey,
      leagueName,
      week: pipeWeek,
      swappedIn: benchPlayerName || benchPlayerId,
      swappedOut: starterPlayerName || starterPlayerId,
      message: `🟩 ${character} swapped ${benchPlayerName || benchPlayerId} in for ${starterPlayerName || starterPlayerId} in ${leagueName} (retro)`,
      sleeperAction: `In ${leagueName}, swap ${benchPlayerName || benchPlayerId} into ${character}'s starting lineup for ${starterPlayerName || starterPlayerId} for Week ${pipeWeek} (retroactive).`,
    });
  }

  return json({ error: 'Unknown action. Use: roll, remove, use, grant, revoke, ghost-resolve, star-activate, kimek-resolve, blue-shell-resolve, warp-pipe-resolve' }, 400);
}

// ─── Commissioner action log helper ───
async function addCommissionerLog(kv, entry) {
  const raw = await kv.get('commissioner-log');
  const log = raw ? JSON.parse(raw) : [];
  log.unshift(entry);
  if (log.length > 200) log.length = 200;
  await kv.put('commissioner-log', JSON.stringify(log));
}
