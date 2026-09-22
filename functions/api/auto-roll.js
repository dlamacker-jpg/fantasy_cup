// POST /api/auto-roll?week=5
// Cron-triggered (or manual) endpoint that:
//   1. Detects eligibility for the given week
//   2. Auto-rolls power-ups for all eligible owners
//   3. Logs everything to a weekly auto-roll record in KV
//
// Can also be triggered manually by commissioner for a missed week.
// Idempotent: skips owners who already got their rolls for this week.

import { OWNERS, rollPowerUpWeighted, json, handleCors } from './_shared.js';

export async function onRequestOptions() {
  return handleCors();
}

// ─── Detect eligibility by calling the eligibility API ───
// Single source of truth — no duplicated logic.
async function detectEligibility(week, requestUrl) {
  const eligUrl = new URL(`/api/eligibility?week=${week}`, requestUrl);
  const response = await fetch(eligUrl.toString());
  if (!response.ok) throw new Error(`Eligibility API failed: ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(`Eligibility error: ${data.error}`);
  return data.eligible || [];
}

// ─── POST handler ───
export async function onRequestPost({ request, env }) {
  try {
    const url = new URL(request.url);
    const week = parseInt(url.searchParams.get('week'));
    if (!week || week < 1 || week > 17) {
      return json({ error: 'Valid week (1-17) required' }, 400);
    }

    const kv = env.POWERUPS_KV;
    if (!kv) return json({ error: 'KV store not bound' }, 500);

    // Check if auto-roll already ran for this week
    const autoRollKey = `autoRoll:${week}`;
    const existing = await kv.get(autoRollKey);
    if (existing) {
      return json({ alreadyRan: true, week, results: JSON.parse(existing) });
    }

    // Detect eligibility (calls the eligibility API — single source of truth)
    const eligible = await detectEligibility(week, request.url);

    // Roll for each eligible owner
    const results = [];
    for (const owner of eligible) {
      // Check current week rolls
      const weekRollsKey = `weekRolls:${week}`;
      const weekRollsRaw = await kv.get(weekRollsKey);
      const weekRolls = weekRollsRaw ? JSON.parse(weekRollsRaw) : {};
      const currentRolls = weekRolls[owner.ownerId] || 0;

      const rollsToGive = Math.min(owner.rollsEarned - currentRolls, 3 - currentRolls);

      const rolled = [];
      for (let i = 0; i < rollsToGive; i++) {
        // Check inventory cap
        const invKey = `inventory:${owner.ownerId}`;
        const invRaw = await kv.get(invKey);
        const inventory = invRaw ? JSON.parse(invRaw) : [];

        if (inventory.length >= 3) {
          rolled.push({ skipped: true, reason: 'Inventory full' });
          continue;
        }

        // Roll
        const powerUp = rollPowerUpWeighted();
        powerUp.week = week;
        powerUp.id = `${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        powerUp.autoRolled = true;

        inventory.push(powerUp);
        await kv.put(invKey, JSON.stringify(inventory));

        // Track week rolls
        weekRolls[owner.ownerId] = (weekRolls[owner.ownerId] || 0) + 1;
        await kv.put(weekRollsKey, JSON.stringify(weekRolls));

        // Add to history
        const histKey = `history:${owner.ownerId}`;
        const histRaw = await kv.get(histKey);
        const history = histRaw ? JSON.parse(histRaw) : [];
        history.unshift({
          type: 'roll',
          powerUp: powerUp.name,
          tier: powerUp.tier,
          week,
          autoRolled: true,
          at: powerUp.rolledAt,
        });
        if (history.length > 50) history.length = 50;
        await kv.put(histKey, JSON.stringify(history));

        rolled.push(powerUp);
      }

      results.push({
        ownerId: owner.ownerId,
        character: owner.character,
        ownerName: owner.ownerName,
        rollsEarned: owner.rollsEarned,
        rolled,
      });
    }

    // Record that auto-roll ran for this week
    const record = { ranAt: new Date().toISOString(), results };
    await kv.put(autoRollKey, JSON.stringify(record));

    // Add to feed: announce WHO earned rolls, but NOT what they got
    const feedKey = 'feed:global';
    const feedRaw = await kv.get(feedKey);
    const feed = feedRaw ? JSON.parse(feedRaw) : [];

    results.forEach(r => {
      const earned = r.rolled.filter(p => !p.skipped).length;
      if (earned > 0) {
        feed.unshift({
          type: 'earned',
          ownerId: r.ownerId,
          character: r.character,
          ownerName: r.ownerName,
          count: earned,
          week,
          at: new Date().toISOString(),
        });
      }
    });

    if (feed.length > 200) feed.length = 200;
    await kv.put(feedKey, JSON.stringify(feed));

    return json({ week, results });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
