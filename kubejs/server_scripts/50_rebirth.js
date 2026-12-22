// Rebirth at the blood altar: start your own block over, keep one gun, pick a perk for good.
// Per player: reb_ (how often), mawok_ (saw the Maw die since the last one), pk_<perk>_ (perk levels)
let H_REB = { blocks: 200, hurt: 0.1, em: 0.2 }   // Hollow blocks needed, extra damage taken and extra emeralds per rebirth
// name, icon, highest level, what one more level gives
let H_PERKS = {
  dmg: ['Killer', 'minecraft:iron_sword', 5, '+10% damage with everything'],
  hp: ['Thick Skin', 'minecraft:golden_apple', 5, '+1 heart'],
  mine: ['Fast Hands', 'minecraft:golden_pickaxe', 3, '+20% mining speed'],
  luck: ['Lucky', 'horror:lucky_block', 5, '20% more lucky blocks'],
  shop: ['Haggler', 'minecraft:emerald', 5, 'The trader is 8% cheaper']
}
function hReb(pl) { return hNum(pl, 'reb') }
function hPerk(pl, k) { return hNum(pl, 'pk_' + k) }
function hLuckOf(server, uuid) { return 1 + 0.2 * server.persistentData.getInt('pk_luck_' + uuid) }
function hCheaper(pl, price) { return Math.max(1, Math.round(price * (1 - 0.08 * hPerk(pl, 'shop')))) }
// called from startup_scripts/horror.js before anything else touches the damage
global.hRebHurt = event => {
  let e = event.entity, by = event.source.player, from = event.source.actual
  if (by && !e.isPlayer()) { let n = hPerk(by, 'dmg'); if (n) event.setAmount(event.amount * (1 + 0.1 * n)) }
  if (e.isPlayer() && from && !from.isPlayer()) { let n = hReb(e); if (n) event.setAmount(event.amount * (1 + H_REB.hurt * n)) }
}
// hearts, mining speed and the number behind the name. Safe to call as often as you like
function hRebApply(pl) {
  let n = hReb(pl), hp = 20 + 2 * hPerk(pl, 'hp'), fast = hPerk(pl, 'mine'), s = pl.server
  if (pl.getAttributeBaseValue($Attr.MAX_HEALTH) != hp) { hSetAttr(pl, $Attr.MAX_HEALTH, hp); if (pl.getHealth() > hp) pl.setHealth(hp) }
  if (fast) hCmd(s, 'effect give ' + pl.username + ' minecraft:haste infinite ' + (fast - 1) + ' true')
  if (n) hRebTeam(s, 'hobr_' + hNum(pl, 'island'), n, pl.username)
}
function hRebTeam(server, team, n, who) {
  hCmd(server, 'team add ' + team); hCmd(server, 'team modify ' + team + ' suffix ' + JSON.stringify({ text: ' [R' + n + ']', color: 'gold' }))
  hCmd(server, 'team join ' + team + ' ' + who)
}
// a skinwalker wears the number too, or it would give itself away. Its own team, monsters do not attack team mates
function hRebSkin(server, who, e) { let n = hReb(who); if (n) hRebTeam(server, 'hobs_' + hNum(who, 'island'), n, String(e.uuid)) }
PlayerEvents.loggedIn(event => { let p = event.player; event.server.scheduleInTicks(20, () => hRebApply(p)) })
PlayerEvents.respawned(event => { let p = event.player; event.server.scheduleInTicks(2, () => { hRebApply(p); if (hPerk(p, 'hp')) p.setHealth(p.getMaxHealth()) }) })
// milk washes the mining speed off
ServerEvents.tick(event => { if (event.server.tickCount % 100 == 0) event.server.players.forEach(p => { if (p.isAlive() && hPerk(p, 'mine') && !p.hasEffect('minecraft:haste')) hRebApply(p) }) })

// what is still missing: [text, done]
function hRebNeeds(pl) {
  let last = global.HZONES.length - 1, there = hZoneOf(pl.server, pl.uuid) == last, at = there ? Math.min(H_REB.blocks, hNum(pl, 'prog')) : 0
  return [
    [there ? at + '/' + H_REB.blocks + ' blocks in The Hollow' : 'Reach The Hollow, then mine ' + H_REB.blocks + ' blocks', there && at >= H_REB.blocks],
    ['Be online when the Maw dies', !!hNum(pl, 'mawok')],
    ['Only by day', !pl.server.persistentData.getBoolean('hob_active')]
  ]
}
function hRebReady(pl) { return hRebNeeds(pl).every(q => q[1]) }
function hRebSlot(pl, gui, x, row) {
  gui.slot(x, row, s => {
    let need = hRebNeeds(pl), ok = need.every(q => q[1])
    s.item = hIcon(Item.of('minecraft:nether_star'), 'Rebirth ' + (hReb(pl) + 1), ok ? 'gold' : 'gray', [['Start over with a perk that stays', 'white']].concat(need.map(q => [(q[1] ? '\u2714 ' : '\u2718 ') + q[0], q[1] ? 'green' : 'red'])))
    s.leftClicked = e => { if (hRebReady(pl)) hRebGun(pl); else hSoundTo(pl, 'minecraft:entity.villager.no') }
  })
}
// the same three every time you look, so closing the menu does not roll new ones
function hRebOffer(pl) {
  let left = Object.keys(H_PERKS).filter(k => hPerk(pl, k) < H_PERKS[k][2]), out = [], r = hRng(hNum(pl, 'island') * 131 + hReb(pl) * 17 + 3)
  while (left.length && out.length < 3) out.push(left.splice(Math.floor(r() * left.length), 1)[0])
  return out
}
// every title says emeralds: that keeps the Sort buttons off these screens
function hRebTitle(pl, t) { return '\u00a7f' + t + '   ' + hGold(pl) + ' emeralds' }
// 1: the gun that stays
function hRebGun(pl) {
  let inv = pl.inventory, guns = []; for (let i = 0; i < 41; i++) { let st = inv.getItem(i); if (hGunOf(st)) guns.push([i, st.copy()]) }
  if (!guns.length) { hRebPerk(pl, -1, ''); return }
  hMenu(pl, hRebTitle(pl, 'Keep which gun?'), gui => guns.forEach((q, k) => gui.slot(k % 9, Math.floor(k / 9), s => {
    let g = hGunOf(q[1]); s.item = hIcon(q[1], H_RARE[g.tier][0] + ' ' + hItemName(q[1]), H_RARE[g.tier][1], [['Keep this one, with its upgrades', 'green'], ['Every other gun you carry is lost', 'red']])
    s.leftClicked = e => hRebPerk(pl, q[0], String(q[1].nbt))
  })), 5)
}
// 2: the perk
function hRebPerk(pl, slot, was) {
  let offer = hRebOffer(pl); if (!offer.length) { hRebSure(pl, slot, was, ''); return }
  hMenu(pl, hRebTitle(pl, 'Pick a perk'), gui => offer.forEach((k, i) => gui.slot([2, 4, 6][i], 1, s => {
    let q = H_PERKS[k], lv = hPerk(pl, k); s.item = hIcon(Item.of(q[1]), q[0] + ' ' + (lv + 1), 'light_purple', [[q[3], 'aqua'], ['Level ' + lv + ' of ' + q[2], 'dark_gray'], ['Stays through every rebirth', 'gray']])
    s.leftClicked = e => hRebSure(pl, slot, was, k)
  })), 3)
}
// 3: are you sure
function hRebSure(pl, slot, was, perk) {
  let n = hReb(pl) + 1, night = pl.server.persistentData.getInt('hob_night'), kept = slot < 0 ? '' : hItemName(pl.inventory.getItem(slot))
  let lines = [['Lost: emeralds, gun parts and guns you carry', 'red'], ['Lost: trader level, block goes back to ' + global.HZONES[0][0], 'red'], ['Kept: ' + (kept ? kept + ', ' : '') + 'gear, chests, builds', 'green']]
  if (perk) lines.push(['New: ' + H_PERKS[perk][0] + ', ' + H_PERKS[perk][3], 'aqua'])
  lines.push(['Monsters hurt you ' + Math.round(H_REB.hurt * n * 100) + '% more, kills pay ' + Math.round(H_REB.em * n * 100) + '% more', 'yellow'])
  if (night >= 6) lines.push(['It stays night ' + night + ' for everyone. Bring friends', 'gold'])
  hMenu(pl, hRebTitle(pl, 'Rebirth ' + n + '?'), gui => {
    gui.slot(4, 0, s => { s.item = hIcon(Item.of('minecraft:nether_star'), 'Rebirth ' + n, 'gold', lines) })
    gui.slot(2, 1, s => { s.item = hPane('red', 'No, go back', 'red'); s.leftClicked = e => hEnchantMenu(pl, null) })
    gui.slot(6, 1, s => { s.item = hPane('lime', 'Yes, start over', 'green', lines); s.leftClicked = e => hRebirth(pl, slot, was, perk) })
  }, 3)
}
function hRebirth(pl, slot, was, perk) {
  let inv = pl.inventory, server = pl.server, d = server.persistentData
  if (!hRebReady(pl)) { pl.closeMenu(); hBar(pl, 'Not now', 'red'); return }
  // something moved since the gun was picked: ask again rather than eat the wrong one
  if (slot >= 0 && String(inv.getItem(slot).nbt) != was) { hRebGun(pl); return }
  for (let i = 0; i < 41; i++) { if (i == slot) continue; let st = inv.getItem(i); if (hGunOf(st) || /^minecraft:emerald(_block)?$/.test(String(st.id))) inv.setItem(i, Item.empty) }
  let n = hReb(pl) + 1; hSetNum(pl, 'reb', n); if (perk) hSetNum(pl, 'pk_' + perk, hPerk(pl, perk) + 1)
  ;['zone', 'prog', 'since', 'mawok', 'parts', 'traded', 'sellbits'].forEach(k => hSetNum(pl, k, 0))
  // a chest or lucky block that is already out stays, it was earned
  let a = hAnchor(server, pl.uuid); if (a) { let b = server.overworld().getBlock(a[0], a[1], a[2]); if (b.id != 'minecraft:chest' && b.id != 'horror:lucky_block') b.set('minecraft:grass_block') }
  pl.closeMenu(); hRebApply(pl); pl.setHealth(pl.getMaxHealth()); hZoneBar(server)
  hTitleTo(pl, 'REBIRTH ' + n, 'gold', perk ? H_PERKS[perk][0] + ': ' + H_PERKS[perk][3] : 'Back to the start')
  hSay(server, pl.username + ' was reborn. Rebirth ' + n, 'gold'); hSound(server, 'minecraft:item.totem.use', 0.5, 0.8)
  hCmd(server, 'execute at ' + pl.username + ' run particle minecraft:totem_of_undying ~ ~1 ~ 0.4 0.8 0.4 0.4 80')
}
