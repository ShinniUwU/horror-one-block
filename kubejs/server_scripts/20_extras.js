// Trader levels, ammo boxes, the locked cage, balloons, wall breaking, daytime visits, damage numbers, jump scares.
// Uses the helpers and HCFG from 10_horror.js
let H_RARE = [['Common', 'white'], ['Uncommon', 'green'], ['Rare', 'aqua'], ['Epic', 'light_purple'], ['Legendary', 'gold'], ['Exotic', 'red']]
let HX = { shop: {}, open: {}, down: {}, arm: null, scared: {}, smash: {}, talk: {}, balloon: null, clownGun: null, dayMob: 0, nums: 0, hits: [], heads: {} }
// called from startup_scripts/horror.js, where the damage events live
global.hDmgAdd = (e, n, p) => { HX.hits.push([e, n, p]) }
global.hHeadAdd = e => { HX.heads[String(e.uuid)] = 1 }
// transformation nbt for display entities
function hShape(k, y) { return 'transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,' + (y || 0) + 'f,0f],scale:[' + k + 'f,' + k + 'f,' + k + 'f]}' }

// ---------- trader levels: spend emeralds, get promoted, unlock the next shelf
let H_LEVELS = [['NOVICE', 0], ['APPRENTICE', 12], ['JOURNEYMAN', 45], ['EXPERT', 130]], H_PRICE = [8, 16, 26, 40, 60, 64]
function hTraderLevel(pl) { let t = hNum(pl, 'traded'), lv = 0; H_LEVELS.forEach((q, i) => { if (t >= q[1]) lv = i }); return lv }
// the same gun for everyone, a new one every day
function hDayGun(n, tier, salt) { let ids = Object.keys(global.HGUNS).filter(k => global.HGUNS[k].tier == tier); return ids[Math.floor(hRng(n * 97 + tier * 13 + salt)() * ids.length)] }
function hEnch(st, list) { st.getOrCreateTag().put('Enchantments', NBT.toTag(list.map(q => ({ id: q[0].indexOf(':') > 0 ? q[0] : 'minecraft:' + q[0], lvl: NBT.s(q[1]) })))); return st }
// [item, price, how many a day]
function hShelves(pl) {
  let n = pl.server.persistentData.getInt('hob_night'), t = hTierOf(pl), g = hHeldAmmo(pl) || global.HGUNS['tacz:glock_17']
  let gun = (tier, salt) => [hGun(hDayGun(n, tier, salt)), H_PRICE[tier], 1]
  let best = hEnch(hGun(hDayGun(n, 4, 4)), [['horror:damage', 5], ['horror:fire_rate', 3], ['horror:burn', 1]]), plate = hEnch(Item.of('minecraft:diamond_chestplate'), [['protection', 2]])
  let part = hZoneOf(pl.server, pl.uuid) >= H_PARTS ? hAttach(pl, hRng(n * 61 + 5)) : null
  let out = [
    [[Item.of('minecraft:torch', 16), 3, 9], [Item.of('minecraft:bread', 4), 2, 9], [Item.of('minecraft:cooked_beef', 4), 2, 9], [Item.of('minecraft:leather', 4), 3, 9], [hAmmo(g.ammo, Math.min(60, hAmmoCount(g))), 2, 20], [Item.of('horror:repair_kit'), 4, 9], gun(Math.max(Math.min(1, t), Math.min(3, t - 1)), 1)],
    [[Item.of('horror:ammo_crate'), 10, 5], [Item.of('minecraft:iron_ingot', 6), 6, 5], [Item.of('minecraft:iron_helmet'), 7, 2], [Item.of('minecraft:iron_chestplate'), 10, 2], [Item.of('minecraft:golden_apple'), 5, 4], [Item.of('sophisticatedbackpacks:backpack'), 14, 1], gun(Math.max(1, Math.min(3, t)), 2)],
    [[Item.of('horror:cage_key'), 20, 1], [Item.of('minecraft:diamond', 2), 12, 4], [plate, 26, 1], [Item.of('minecraft:shield'), 5, 2], [Item.of('minecraft:glowstone', 8), 4, 5], gun(Math.max(2, Math.min(4, t + 1)), 3), gun(5, 3)],
    [[Item.of('minecraft:totem_of_undying'), 32, 2], [Item.of('minecraft:netherite_ingot'), 40, 2], [Item.of('minecraft:enchanted_golden_apple'), 45, 1], [Item.of('minecraft:ender_pearl', 4), 6, 4], [Item.of('minecraft:diamond_leggings'), 22, 1], gun(4, 5), [best, 90, 1]]
  ]
  if (part) out[2].push([part, 14, 1])
  out.forEach(shelf => shelf.forEach(q => { q[1] = hCheaper(pl, q[1]) }))
  return out
}
function hPane(color, name, c, lines) { return hIcon(Item.of('minecraft:' + color + '_stained_glass_pane'), name, c, lines || []) }
function hShopMenu(pl) {
  let lv = hTraderLevel(pl), traded = hNum(pl, 'traded'), have = hGold(pl), next = H_LEVELS[lv + 1], n = pl.server.persistentData.getInt('hob_night'), key = n + '_' + pl.uuid, shelves = hShelves(pl)
  if (!HX.shop[key]) HX.shop[key] = {}
  let sold = HX.shop[key]
  hMenu(pl, '§f' + H_LEVELS[lv][0] + '   ' + have + ' emeralds', gui => {
    shelves.forEach((shelf, r) => {
      let open = r <= lv
      gui.slot(0, r, s => { s.item = hPane(r == lv ? 'lime' : open ? 'green' : 'gray', H_LEVELS[r][0], open ? 'green' : 'dark_gray', [[r == lv ? 'Your level' : open ? 'Unlocked' : 'Trade ' + H_LEVELS[r][1] + ' emeralds to unlock', 'gray']]) })
      shelf.forEach((q, i) => gui.slot(i < 7 ? i + 2 : 1, r, s => {
        let early = /diamond|netherite/.test(String(q[0].id)) && !hGems(pl.server, pl), left = q[2] - (sold[r + '_' + i] || 0), nm = hItemName(q[0]), gun = String(q[0].id) == 'tacz:modern_kinetic_gun' ? global.HGUNS[String(q[0].nbt.getString('GunId'))] : null
        if (gun) nm = H_RARE[gun.tier][0] + ' ' + nm
        if (String(q[0].id) == 'tacz:ammo') nm = 'Ammo for your gun'
        if (q[0].count > 1) nm = q[0].count + ' ' + nm
        if (!open) { s.item = hPane('black', nm, 'dark_gray', [['Unlocks at ' + H_LEVELS[r][0], 'gray']]); return }
        if (early) { s.item = hPane('black', nm, 'dark_gray', [['Unlocks in ' + global.HZONES[H_GEMS][0], 'gray']]); return }
        s.item = hIcon(q[0], nm, gun ? H_RARE[gun.tier][1] : 'white', [left < 1 ? ['Sold out until tomorrow', 'red'] : [q[1] + ' emeralds', have >= q[1] ? 'green' : 'red']])
        s.leftClicked = e => {
          if (!hDealerNear(pl.server, H_STALL)) { hShopClose(pl.server); return }
          if (left < 1 || !hSpend(pl, q[1])) return
          sold[r + '_' + i] = (sold[r + '_' + i] || 0) + 1; pl.give(q[0].copy()); hSetNum(pl, 'traded', traded + q[1])
          let now = hTraderLevel(pl)
          if (now > lv) { hTitleTo(pl, H_LEVELS[now][0], 'gold', 'The trader has new stock for you'); hSoundTo(pl, 'minecraft:ui.toast.challenge_complete', 1) } else hSoundTo(pl, 'minecraft:entity.villager.yes')
          hShopMenu(pl)
        }
      }))
    })
    // promotion bar
    let from = H_LEVELS[lv][1], part = next ? (traded - from) / (next[1] - from) : 1, text = next ? 'Promotion to ' + next[0] + '   ' + (traded - from) + '/' + (next[1] - from) : 'Highest level'
    for (let k = 0; k < 9; k++) { let i = k; gui.slot(i, 4, s => { s.item = hPane(part * 9 > i + 0.001 ? 'yellow' : 'gray', text, 'gold', next ? [['Emeralds you spend here count', 'gray']] : []) }) }
  }, 5)
  HX.open[String(pl.uuid)] = pl.containerMenu.containerId
}
// the trader left: nobody keeps the shop open
function hShopClose(server) { server.players.forEach(p => { let id = String(p.uuid); if (HX.open[id] !== undefined && p.containerMenu.containerId == HX.open[id]) { p.closeMenu(); hBar(p, 'The Trader packed up', 'gold') } }); HX.open = {} }
// one way in for an empty hand and for a gun in hand, even if both events arrive
function hTalk(pl, e) {
  let now = hNow(pl.server), id = String(pl.uuid); if (now - (HX.talk[id] || -99) < 4) return
  if (pl.distanceToEntity(e) > 7) return
  if (e.getTags().contains('hob_dealer')) { HX.talk[id] = now; hShopMenu(pl) }
  if (e.getTags().contains('hob_balloon')) { HX.talk[id] = now; hBalloonBuy(pl) }
}
ItemEvents.entityInteracted(event => {
  let t = event.target.getTags(); if (!t.contains('hob_dealer') && !t.contains('hob_balloon')) return
  if (String(event.hand) == 'MAIN_HAND') hTalk(event.player, event.target)
  event.cancel()
})
NetworkEvents.dataReceived('hob_talk', event => { let id = Number(event.data.getInt('id')); event.player.level.getEntities().forEach(e => { if (e.getId() == id) hTalk(event.player, e) }) })

// ---------- ammo boxes: 150 rounds for any gun, shared by everyone
let H_CRATE = 150
function hCrateKey(b) { return 'crate_' + b.x + '_' + b.y + '_' + b.z }
function hCrateLabel(server, b, left) {
  let tag = 'hob_' + hCrateKey(b), dim = 'execute in ' + b.level.dimension + ' run '
  hCmd(server, dim + 'kill @e[type=minecraft:text_display,tag=' + tag + ']'); if (left < 1) return
  hCmd(server, dim + 'summon minecraft:text_display ' + (b.x + 0.5) + ' ' + (b.y + 0.95) + ' ' + (b.z + 0.5) + ' {Tags:["hob_crate","' + tag + '"],billboard:"center",shadow:1b,brightness:{sky:15,block:15},' + hShape(0.7) + ',text:' + JSON.stringify(JSON.stringify([{ text: 'AMMO BOX\n', color: 'yellow', bold: true }, { text: left + ' ROUNDS LEFT', color: 'white', bold: false }])) + '}')
}
BlockEvents.placed('horror:ammo_crate', event => {
  let p = event.entity, st = p && p.isPlayer() ? (String(p.mainHandItem.id) == 'horror:ammo_crate' ? p.mainHandItem : p.offHandItem) : null
  let left = st && st.nbt && st.nbt.contains('HobRounds') ? Number(st.nbt.getInt('HobRounds')) : H_CRATE
  event.server.persistentData.putInt(hCrateKey(event.block), left); hCrateLabel(event.server, event.block, left)
})
function hCrateUse(pl, b) {
  let d = pl.server.persistentData, left = d.getInt(hCrateKey(b)), st = pl.mainHandItem, g = String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt ? global.HGUNS[String(st.nbt.getString('GunId'))] : null
  if (!g) { hBar(pl, 'Hold a gun to fill it up', 'gray'); return }
  // a rocket takes as much room as 25 rounds
  let each = g.ammo == 'tacz:rpg_rocket' ? 25 : 1, got = Math.min(Math.floor(left / each), g.mag || 60)
  if (got < 1) { hBar(pl, 'Not enough left for this gun', 'red'); return }
  st.nbt.putInt('DummyAmmo', st.nbt.getInt('DummyAmmo') + got); left -= got * each
  hBar(pl, '+' + got + ' rounds', 'yellow'); hSoundTo(pl, 'minecraft:item.armor.equip_chain', 1.2)
  d.putInt(hCrateKey(b), left); hCrateLabel(pl.server, b, left)
  if (left < 1) { d.remove(hCrateKey(b)); b.set('minecraft:air'); hSoundTo(pl, 'minecraft:block.wood.break') }
}
BlockEvents.broken('horror:ammo_crate', event => {
  let d = event.server.persistentData, k = hCrateKey(event.block), left = d.getInt(k), it = Item.of('horror:ammo_crate')
  if (left < H_CRATE) it = hIcon(Item.of('horror:ammo_crate', '{HobRounds:' + left + '}'), 'Ammo Box', 'white', [[left + ' rounds left', 'gray']])
  d.remove(k); hCrateLabel(event.server, event.block, 0); if (event.player && left > 0) event.player.give(it)
})

// ---------- the locked cage: a dark little castle. One key, one opening. Locks and refills at dawn once it is empty
function hCageDoor(f) { for (let y = 1; y <= 3; y++) for (let z = -1; z <= 1; z++) f(H_CAGE[0] + 4, H_CAGE[1] + y, H_CAGE[2] + z, y == 2 && z == 0) }
function hCageShut(l) { hCageDoor((x, y, z, lock) => l.getBlock(x, y, z).set(lock ? 'horror:cage_lock' : 'horror:cage_bars')) }
function hCageLoot(server) {
  let n = server.persistentData.getInt('hob_night'), at = z => 'execute in minecraft:overworld run setblock ' + (H_CAGE[0] - 2) + ' ' + (H_CAGE[1] + 1) + ' ' + (H_CAGE[2] + z) + ' minecraft:chest[facing=east]'
  hCmd(server, at(-1) + hLoot({ guns: 2, emeralds: 24 }, Math.max(9, n + 6), hGems(server)) + ' replace')
  hCmd(server, at(1) + '{Items:[' + (hGems(server) ? '{Slot:10b,id:"minecraft:diamond",Count:6b},{Slot:12b,id:"minecraft:netherite_scrap",Count:2b},' : '{Slot:10b,id:"minecraft:gold_ingot",Count:12b},{Slot:12b,id:"minecraft:lapis_lazuli",Count:24b},') + '{Slot:13b,id:"horror:ammo_crate",Count:2b},{Slot:14b,id:"minecraft:golden_apple",Count:4b},{Slot:16b,id:"minecraft:totem_of_undying",Count:1b}]} replace')
}
function hCageBuild(server) {
  let l = server.overworld(), c = H_CAGE, put = (x, y, z, id) => l.getBlock(c[0] + x, c[1] + y, c[2] + z).set(id), free = (x, y, z, id) => { if (l.getBlock(c[0] + x, c[1] + y, c[2] + z).id == 'minecraft:air') put(x, y, z, id) }
  for (let x = -8; x <= 8; x++) for (let z = -8; z <= 8; z++) { let r = Math.sqrt(x * x + z * z); for (let y = 0; y < 5; y++) if (r < 8.4 - y * 1.5 + ((x * 31 + z * 17) % 3) * 0.2) free(x, -y, z, y == 0 ? ((x * 7 + z * 13) % 5 == 0 ? 'minecraft:purple_concrete' : 'minecraft:purple_terracotta') : y < 3 ? 'minecraft:blackstone' : 'minecraft:obsidian') }
  // walls nobody can mine, bars in front
  for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) for (let y = 0; y <= 5; y++) put(x, y, z, Math.abs(x) == 4 || Math.abs(z) == 4 || y == 0 || y == 5 ? 'horror:cage_wall' : 'minecraft:air')
  for (let x = -4; x <= 4; x += 2) for (let z = -4; z <= 4; z += 2) if (Math.abs(x) == 4 || Math.abs(z) == 4) put(x, 6, z, 'horror:cage_wall')
  ;[[-3, 4, -3], [-3, 4, 3], [5, 3, -3], [5, 3, 3]].forEach(q => put(q[0], q[1], q[2], 'minecraft:amethyst_block'))
  hCageShut(l)
  ;[[6, -4, 5], [-5, 6, 6]].forEach(q => {
    for (let y = 1; y <= q[2]; y++) free(q[0], y, q[1], 'minecraft:obsidian')
    for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) for (let y = 0; y < 3; y++) if (Math.abs(x) + Math.abs(z) + y < 4) free(q[0] + x, q[2] + y, q[1] + z, 'minecraft:purple_wool')
  })
  hCageLoot(server)
}
function hCageOpen(pl) {
  let server = pl.server, l = server.overworld()
  if (!pl.isCreative()) {
    if (pl.inventory.countItem('horror:cage_key') < 1) { hBar(pl, 'Locked. You need a Cage Key', 'red'); hSoundTo(pl, 'minecraft:block.chest.locked'); return }
    hCmd(server, 'clear ' + pl.username + ' horror:cage_key 1')
  }
  hCageDoor((x, y, z) => l.getBlock(x, y, z).set('minecraft:air')); server.persistentData.putBoolean('hob_cage_open', true)
  hCmd(server, 'execute in minecraft:overworld run playsound minecraft:block.iron_door.open block @a ' + (H_CAGE[0] + 4) + ' 66 ' + H_CAGE[2] + ' 1.5 0.6'); hSay(server, pl.username + ' opened the Locked Cage', 'light_purple')
}
function hCageLock(server) {
  let d = server.persistentData, l = server.overworld(), full = false; if (!d.getBoolean('hob_cage_open')) return
  // never shut anyone in, and never overwrite loot that is still there
  server.players.forEach(p => { if (Math.abs(p.x - H_CAGE[0]) < 6 && Math.abs(p.z - H_CAGE[2]) < 6) full = true })
  ;[-1, 1].forEach(z => { let b = l.getBlock(H_CAGE[0] - 2, H_CAGE[1] + 1, H_CAGE[2] + z); if (b.entity && b.id == 'minecraft:chest') for (let i = 0; i < 27; i++) if (!b.entity.getItem(i).isEmpty()) full = true })
  if (full) return
  d.putBoolean('hob_cage_open', false); hCageShut(l); hCageLoot(server)
}

// ---------- balloon: floats a cheap gun past your block. Buy it before the clock runs out, or its owner comes to collect
function hBalloonSpot(l, a) {
  let open = (x, y, z) => { for (let k = 0; k < 4; k++) if (l.getBlock(x, y + k, z).id != 'minecraft:air') return false; return true }, hit = null
  for (let k = 1; k < 5; k++) { let y = k; [[0, -2], [0, 2], [-1, -2], [1, 2], [0, -3], [0, 3]].forEach(q => { if (!hit && open(a[0] + q[0], a[1] + y, a[2] + q[1])) hit = [a[0] + q[0] + 0.5, a[1] + y, a[2] + q[1] + 0.5] }) }
  return hit
}
function hBalloonText(B, left) {
  let g = global.HGUNS[B.gun]
  return JSON.stringify([{ text: '0:' + ('0' + left).slice(-2) + '\n', color: left > 10 ? 'yellow' : 'red', bold: true }, { text: H_RARE[g.tier][0] + ' ' + g.name + '\n', color: H_RARE[g.tier][1], bold: false }, { text: B.cost + ' emeralds', color: 'green', bold: false }])
}
function hBalloon(server, pl) {
  let l = server.overworld(), a = hAnchor(server, pl.uuid), s = a && !HX.balloon ? hBalloonSpot(l, a) : null, e = s ? l.createEntity('horror:balloon') : null; if (!e) return false
  let gun = hPickGun(Math.min(4, hTierOf(pl) + (Math.random() < 0.5 ? 1 : 0)), pl), B = { e: e, gun: gun, cost: Math.ceil(H_PRICE[global.HGUNS[gun].tier] * 0.6), end: hNow(server) + 900, who: String(pl.uuid), at: s, last: -1, popped: false }
  e.setPosition(s[0], s[1], s[2]); e.addTag('hob_balloon'); e.setNoAi(true); e.setNoGravity(true); e.setPersistenceRequired(); hSetAttr(e, $Attr.MAX_HEALTH, 1); e.setHealth(1); e.spawn()
  let sm = 'execute in minecraft:overworld run summon minecraft:'
  hCmd(server, sm + 'item_display ' + s[0] + ' ' + (s[1] + 0.6) + ' ' + s[2] + ' {Tags:["hob_balloon"],item_display:"fixed",brightness:{sky:15,block:15},item:{id:"tacz:modern_kinetic_gun",Count:1b,tag:' + hGun(gun).nbt + '},' + hShape(1.3) + '}')
  hCmd(server, sm + 'text_display ' + s[0] + ' ' + (s[1] + 1.05) + ' ' + s[2] + ' {Tags:["hob_balloon","hob_btext"],billboard:"center",shadow:1b,see_through:1b,brightness:{sky:15,block:15},' + hShape(0.6) + ',text:' + JSON.stringify(hBalloonText(B, 45)) + '}')
  HX.balloon = B; hSoundTo(pl, 'minecraft:block.note_block.chime', 1.6); return true
}
function hBalloonGone(server) { let B = HX.balloon; HX.balloon = null; hCmd(server, 'execute in minecraft:overworld run kill @e[tag=hob_balloon,type=!horror:balloon]'); if (B && B.e.isAlive()) B.e.discard() }
function hBalloonBuy(pl) {
  let B = HX.balloon; if (!B || B.popped) return
  if (hGold(pl) < B.cost && !pl.isCreative()) { hBar(pl, 'You need ' + B.cost + ' emeralds', 'red'); hSoundTo(pl, 'minecraft:entity.villager.no'); return }
  if (!hSpend(pl, B.cost)) return
  hBalloonGone(pl.server); hGiveGun(pl, B.gun)
}
function hClown(server, B) {
  let l = server.overworld(), prey = hPrey(server), p = prey.find(q => String(q.uuid) == B.who) || prey[0]; if (!p) return
  let spot = null, e = l.createEntity('horror:clown'), def = global.HCAST.find(q => q[0] == 'horror:clown')
  for (let t = 0; t < 60 && !spot; t++) { let r = 3 + Math.random() * 3, w = Math.random() * 6.28, x = Math.floor(p.x + Math.cos(w) * r), z = Math.floor(p.z + Math.sin(w) * r), y = Math.floor(p.y); if (hStand(l, x, y, z)) spot = [x + 0.5, y, z + 0.5] }
  if (!spot) spot = [p.x, p.y, p.z]
  e.setPosition(spot[0], spot[1], spot[2]); e.addTag('hob_night'); e.setPersistenceRequired(); hTough(e, def[1] * hGrow(server, server.persistentData.getInt('hob_night'))); hSetAttr(e, $Attr.ATTACK_DAMAGE, def[2] * hHit(server.persistentData.getInt('hob_night'))); e.spawn()
  let id = String(e.uuid); HR.mobs.push(e); HR.swing[id] = hNow(server) + 40; HR.home[id] = spot; HR.born[id] = hNow(server); HR.falls[id] = 1
  HX.clownGun = B.gun; HX.dayMob = hNow(server); hScare(p, 'clown')
}
function hBalloonPop(server) {
  let B = HX.balloon; if (!B) return
  let at = B.at[0] + ' ' + (B.at[1] + 2.8) + ' ' + B.at[2], ow = 'execute in minecraft:overworld run '
  hCmd(server, ow + 'particle minecraft:explosion ' + at + ' 0 0 0 0 1'); hCmd(server, ow + 'playsound minecraft:entity.firework_rocket.large_blast hostile @a ' + at + ' 2 1.4')
  hBalloonGone(server); server.scheduleInTicks(30, () => hClown(server, B))
}
EntityEvents.death('horror:balloon', event => { let s = event.server; if (HX.balloon && !HX.balloon.popped) { HX.balloon.popped = true; s.scheduleInTicks(1, () => hBalloonPop(s)) } })
EntityEvents.death('horror:clown', event => { let k = event.source.player || hCredit(event.entity); if (k && HX.clownGun) { hGiveGun(k, HX.clownGun); HX.clownGun = null } })

// ---------- walls do not hold forever: the heavy ones beat through, slowly and loudly. Never floors, chests or the one blocks
let H_SMASH = { 'horror:grinner': 2, 'horror:clown': 2, 'horror:horned': 4.5, 'horror:longlegs': 4.5 }
function hBreakable(server, x, y, z, max) {
  let l = server.overworld(), b = l.getBlock(x, y, z)
  if (!hSolid(l, x, y, z) || String(b.id).indexOf('horror:') == 0 || b.entity || hOwnerAt(server, x, y, z)) return false
  if ([H_STALL, H_ENCH, H_ANVIL, H_CAGE].some(q => Math.abs(q[0] - x) < 6 && Math.abs(q[2] - z) < 6)) return false
  let h = b.blockState.getDestroySpeed(l, new $Pos(x, y, z)); return h >= 0 && h <= max
}
function hCrack(server, m, q, stage) { server.overworld().destroyBlockProgress(m.getId(), new $Pos(q[0], q[1], q[2]), stage) }
function hSmash(server, m, p, c, d, low) {
  let max = H_SMASH[c[0]], id = String(m.uuid), w = HX.smash[id], now = hNow(server), l = server.overworld()
  if (!max || server.persistentData.getInt('hob_night') < global.HCFG.breakFrom || d > 24) return
  if (!w) w = HX.smash[id] = { x: m.x, z: m.z, t: now, hit: 0, pos: null }
  // moving, or close enough to hit someone: nothing in the way
  if (Math.abs(m.x - w.x) + Math.abs(m.z - w.z) > 0.7 || (d < c[5] && low && m.hasLineOfSight(p))) { if (w.pos) hCrack(server, m, w.pos, -1); w.x = m.x; w.z = m.z; w.t = now; w.pos = null; w.hit = 0; return }
  if (now - w.t < 40) return
  if (!w.pos) {
    let dx = p.x - m.x, dz = p.z - m.z, far = m.getBbWidth() / 2 + 0.6, tall = Math.min(4, Math.ceil(m.getBbHeight())), fy = Math.floor(m.y + 0.1), ways = [[dx > 0 ? 1 : -1, 0], [0, dz > 0 ? 1 : -1]]
    if (Math.abs(dz) > Math.abs(dx)) ways.reverse()
    ways.forEach(v => { for (let y = 0; y < tall && !w.pos; y++) { let x = Math.floor(m.x + v[0] * far), z = Math.floor(m.z + v[1] * far); if (hBreakable(server, x, fy + y, z, max)) w.pos = [x, fy + y, z] } })
    if (!w.pos) { w.t = now - 20; return }
    w.hit = 0
  }
  let q = w.pos; m.setSprinting(true)
  if (!hSolid(l, q[0], q[1], q[2])) { w.pos = null; return }
  if (now % 12 < 4) { w.hit++; hCrack(server, m, q, Math.min(9, w.hit * 2)); hCmd(server, 'execute in minecraft:overworld run playsound minecraft:entity.zombie.attack_wooden_door hostile @a ' + q.join(' ') + ' 0.8 0.7') }
  if (w.hit >= 5) { hCrack(server, m, q, -1); hCmd(server, 'execute in minecraft:overworld run setblock ' + q.join(' ') + ' minecraft:air destroy'); w.pos = null; w.hit = 0 }
}

// ---------- jump scares: rare, and /horror scares turns them off
function hScare(pl, face) {
  let id = String(pl.uuid), now = hNow(pl.server); if (hNum(pl, 'noscare') || now - (HX.scared[id] || -9999) < 2400) return
  HX.scared[id] = now; pl.sendData('hob_scare', { face: face })
}

// ---------- damage numbers
function hNumbers(server) {
  let sum = {}, list = HX.hits, heads = HX.heads; if (!list.length) return
  HX.hits = []; HX.heads = {}
  list.forEach(q => { let id = String(q[0].uuid); if (!sum[id]) sum[id] = { e: q[0], n: 0, p: q[2] }; sum[id].n += q[1] })
  Object.keys(sum).forEach(id => {
    let s = sum[id], e = s.e, head = heads[id], tag = 'hob_n' + (HX.nums++ % 100000), d = s.p.distanceToEntity(e), k = Math.max(1.2, Math.min(9, d / 5)).toFixed(1), vx = s.p.x - e.x, vz = s.p.z - e.z, len = Math.max(0.1, Math.sqrt(vx * vx + vz * vz)), r = () => (Math.random() - 0.5) * (0.5 + d * 0.06)
    hCmd(server, 'execute in ' + e.level.dimension + ' run summon minecraft:text_display ' + (e.x + vx / len * 0.7 + r()).toFixed(2) + ' ' + (e.y + e.getBbHeight() * 0.7 + r()).toFixed(2) + ' ' + (e.z + vz / len * 0.7 + r()).toFixed(2) + ' {Tags:["hob_num","' + tag + '"],billboard:"center",see_through:1b,shadow:1b,background:0,view_range:8f,brightness:{sky:15,block:15},' + hShape(k) + ',text:' + JSON.stringify(JSON.stringify({ text: String(Math.max(1, Math.round(s.n))), color: head ? 'gold' : 'white', bold: !!head })) + '}')
    server.scheduleInTicks(2, () => hCmd(server, 'data merge entity @e[tag=' + tag + ',limit=1] {start_interpolation:0,interpolation_duration:10,' + hShape(k, (0.5 + d * 0.05).toFixed(2)) + '}'))
    server.scheduleInTicks(14, () => hCmd(server, 'kill @e[tag=' + tag + ']'))
  })
}

// ---------- by day: balloons and the odd visitor. By night: now and then a face out of nowhere
ServerEvents.tick(event => {
  let server = event.server, now = hNow(server), B = HX.balloon
  if (hEmpty(server)) return
  hNumbers(server)
  if (B && !B.popped) {
    let left = Math.ceil((B.end - now) / 20)
    if (left < 1) { B.popped = true; hBalloonPop(server) }
    else if (left != B.last) { B.last = left; hCmd(server, 'data merge entity @e[tag=hob_btext,limit=1] {text:' + JSON.stringify(hBalloonText(B, left)) + '}'); if (left <= 10) hCmd(server, 'execute in minecraft:overworld run playsound minecraft:block.note_block.hat hostile @a ' + B.at.join(' ') + ' 1 ' + (2 - left * 0.1).toFixed(1)) }
  }
  if (now % 20) return
  let d = server.persistentData, n = d.getInt('hob_night'), c = global.HCFG, prey = hPrey(server); if (!prey.length) return
  if (d.getBoolean('hob_active')) {
    HX.dayMob = 0
    if (n > 1 && Math.random() < 0.25 / c.nightSeconds) hScare(prey[Math.floor(Math.random() * prey.length)], ['grinner', 'faces', 'clown'][Math.floor(Math.random() * 3)])
    return
  }
  // the trader is at the stall all day, every day, whatever happened to them
  let tod = Number(server.overworld().getDayTime() % 24000)
  if (now > 100 && now % 60 == 0 && (tod < c.nightStart || tod >= c.nightEnd) && !hDealerNear(server, H_STALL)) hDealer(server, n, H_STALL, [])
  // visitors that fell off, or stood around for two minutes
  HR.mobs.forEach(m => {
    if (m.y < c.anchor[1] - 12) { if (hCredit(m)) hReward(server, m, hCredit(m)); m.discard() }
    else if (HX.dayMob && now - HX.dayMob > 2400) { hCmd(server, 'execute at ' + m.uuid + ' run particle minecraft:large_smoke ~ ~1 ~ 0.4 0.8 0.4 0.02 20'); m.discard() }
  })
  if (n < c.dayFrom) return
  if (!HX.balloon && !HR.mobs.length && Math.random() < c.balloonChance / c.daySeconds) hBalloon(server, prey[Math.floor(Math.random() * prey.length)])
  if (!HR.mobs.length && Math.random() < c.dayVisits / c.daySeconds) hVisit(server, n)
})
// by day they come whatever the light: creepy, but three or four pistol shots and they are gone
function hVisit(server, n, kind) {
  let pool = global.HCAST.filter(m => m[1] < 200 && m[3] <= n + 1), count = Math.ceil(hCount(server) / 2), got = 0
  for (let k = 0; k < count; k++) {
    let at = hDarkSpot(server, false, true); if (!at) continue
    let skin = !HR.skin && (kind ? kind == 'skin' : Math.random() < 0.5), e = skin ? hSkinwalker(server, n, at) : hSpawn(server, pool[Math.floor(Math.random() * pool.length)], n, false, at)
    if (e) { hTough(e, 24); hSetAttr(e, $Attr.ATTACK_DAMAGE, 3); HX.dayMob = hNow(server); got++ }
  }
  return got
}
ServerEvents.loaded(event => {
  HX.balloon = null; hCmd(event.server, 'kill @e[tag=hob_balloon]'); hCmd(event.server, 'kill @e[tag=hob_num]')
  if (!event.server.persistentData.getBoolean('hob_active')) hCmd(event.server, 'kill @e[tag=hob_night]')
})

// ---------- sort button on chests: stacks merge, then guns, tools, armor, food, blocks, the rest
let $IS = Java.loadClass('net.minecraft.world.item.ItemStack')
function hSortKey(st) {
  let id = String(st.id), g = id == 'tacz:modern_kinetic_gun' && st.nbt ? global.HGUNS[String(st.nbt.getString('GunId'))] : null
  let group = g ? '0' + (9 - g.tier) : id.indexOf('tacz:') == 0 ? '1' : /_(helmet|chestplate|leggings|boots)$/.test(id) ? '3' : st.isDamageableItem() ? '2' : st.isEdible() ? '4' : st.isBlock() ? '6' : '5'
  return group + ' ' + id.split(':')[1] + (g ? g.name : '')
}
NetworkEvents.dataReceived('hob_sort', event => {
  let p = event.player, m = p.containerMenu, kind = String(m.getClass().getName()), box = [], items = []
  // own: your inventory without the hotbar, from any screen
  if (event.data.getBoolean('own')) { m.slots.forEach(q => { if (q.container == p.inventory && q.getContainerSlot() >= 9 && q.getContainerSlot() < 36) box.push(q) }) }
  else { if (kind.indexOf('ChestMenu') < 0 || kind.indexOf('kubejs') >= 0) return; m.slots.forEach(q => { if (q.container != p.inventory) box.push(q) }) }
  box.forEach(q => { let st = q.getItem(); if (st.isEmpty()) return
    items.forEach(o => { if (!st.isEmpty() && o.count < o.getMaxStackSize() && $IS.isSameItemSameTags(o, st)) { let n = Math.min(st.count, o.getMaxStackSize() - o.count); o.grow(n); st.shrink(n) } })
    if (!st.isEmpty()) items.push(st.copy())
  })
  items = items.map(st => [hSortKey(st), st]).sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : y[1].count - x[1].count)
  box.forEach((q, i) => q.set(i < items.length ? items[i][1] : $IS.EMPTY))
  m.broadcastChanges(); hSoundTo(p, 'minecraft:item.book.page_turn', 1.2)
})

// ---------- fill button: like quick stack in Terraria. The hotbar always stays with you
NetworkEvents.dataReceived('hob_fill', event => {
  let p = event.player, m = p.containerMenu, kind = String(m.getClass().getName()), inv = p.inventory, box = [], moved = 0, all = !!event.data.getBoolean('all')
  if (kind.indexOf('ChestMenu') < 0 || kind.indexOf('kubejs') >= 0) return
  m.slots.forEach(q => { if (q.container != inv) box.push(q) })
  for (let i = 9; i < 36; i++) {
    let st = inv.getItem(i); if (st.isEmpty() || (!all && !box.some(q => $IS.isSameItemSameTags(q.getItem(), st)))) continue
    box.forEach(q => { let o = q.getItem(); if (!st.isEmpty() && !o.isEmpty() && $IS.isSameItemSameTags(o, st) && o.count < o.getMaxStackSize()) { let n = Math.min(st.count, o.getMaxStackSize() - o.count); o.grow(n); st.shrink(n); moved += n; q.setChanged() } })
    if (!st.isEmpty()) { let q = box.find(w => w.getItem().isEmpty() && w.mayPlace(st)); if (q) { moved += st.count; q.set(st.copy()); st.setCount(0) } }
  }
  m.broadcastChanges(); hSoundTo(p, moved ? 'minecraft:item.armor.equip_leather' : 'minecraft:entity.villager.no', 1.1)
})

// ---------- ammo packs, made from gunpowder
ItemEvents.rightClicked('horror:ammo_pack', event => {
  let pl = event.player, inv = pl.inventory, best = null, low = 1e9
  for (let i = 0; i < 36; i++) {
    let st = inv.getItem(i), g = String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt ? global.HGUNS[String(st.nbt.getString('GunId'))] : null; if (!g) continue
    let left = st.nbt.getInt('DummyAmmo') / hAmmoCount(g); if (left < low) { low = left; best = [st, g] }
  }
  if (!best) { hBar(pl, 'You need a gun for this', 'gray'); return }
  let n = hAmmoCount(best[1]); best[0].nbt.putInt('DummyAmmo', best[0].nbt.getInt('DummyAmmo') + n); if (!pl.isCreative()) event.item.shrink(1)
  hBar(pl, '+' + n + ' rounds   ' + best[1].name, 'yellow'); hSoundTo(pl, 'minecraft:item.armor.equip_chain', 1.2)
})

// ---------- someone is down: a label over them, and everyone close gets told what to do
let $ReviveS = Java.loadClass('team.creative.playerrevive.server.PlayerReviveServer')
// the game itself stops at half a heart on normal difficulty, this does not
function hStarveTick(server) {
  let c = global.HCFG; if (!c.starve || hNow(server) % (c.starveEvery * 20)) return
  server.players.forEach(p => {
    if (!p.isAlive() || p.isCreative() || p.isSpectator() || global.hDown(p) || p.getFoodData().getFoodLevel() > 0) return
    p.attack(server.overworld().damageSources().starve(), c.starve); p.displayClientMessage(Text.of('You are starving. Eat something').red(), true)
  })
}
function hDownTick(server) {
  let now = hNow(server), seen = {}; if (now % 2) return
  server.players.forEach(p => {
    if (!p.isAlive() || !global.hDown(p)) return
    let id = String(p.uuid), tag = 'hob_down_' + id, e = HX.down[id]; seen[id] = 1
    if (!e || e.isRemoved()) {
      hCmd(server, 'kill @e[tag=' + tag + ']')
      hCmd(server, 'execute in ' + p.level.dimension + ' run summon minecraft:text_display ' + p.x.toFixed(2) + ' ' + (p.y + 1.3).toFixed(2) + ' ' + p.z.toFixed(2) + ' {Tags:["hob_down","' + tag + '"],billboard:"center",see_through:1b,shadow:1b,view_range:3f,brightness:{sky:15,block:15},' + hShape(0.45) + ',text:' + JSON.stringify(JSON.stringify([{ text: p.username + ' IS DOWN\n', color: 'red', bold: true }, { text: 'Right click without a gun in hand', color: 'white', bold: false }])) + '}')
      HX.down[id] = null; p.level.getEntities().forEach(q => { if (q.getTags().contains(tag)) HX.down[id] = q })
    } else e.setPosition(p.x, p.y + 1.3, p.z)
    if (now % 10) return
    let B = $ReviveS.getBleeding(p)
    server.players.forEach(f => {
      if (String(f.uuid) == id || !f.isAlive() || global.hDown(f) || String(f.level.dimension) != String(p.level.dimension)) return
      let d = f.distanceToEntity(p); if (d > 12) return
      if (B.revivingPlayers().contains(f)) { hBar(f, 'Getting ' + p.username + ' up: ' + Math.min(100, Math.round(Number(B.getProgress()))) + '%. Stay close', 'green'); return }
      let armed = String(f.mainHandItem.id).indexOf('tacz:') == 0
      hBar(f, d > 3 ? p.username + ' is down. Get to them' : armed ? 'Put your gun away, then right click ' + p.username : 'Right click ' + p.username + ' to get them up', armed && d <= 3 ? 'red' : 'yellow')
    })
  })
  Object.keys(HX.down).forEach(id => { if (!seen[id]) { delete HX.down[id]; hCmd(server, 'kill @e[tag=hob_down_' + id + ']') } })
}

// ---------- the arm: comes up from the void at the edge of an island, crawls for someone and drags them down with it
// the hand is a mob (horror:arm), the arm behind it is a chain of stretched blocks laid along the way it came
let H_ARM = { depth: 13, climb: 0.11, crawl: 0.1, drag: 0.13, flee: 0.35, thick: 0.4, hp: 60, time: 800 }
let H_AROUND = [[1, 0], [-1, 0], [0, 1], [0, -1]]
// ground you can walk from a cell: [x, y, z, the entry it came from]
function hGround(l, from, max) {
  let list = [[from[0], from[1], from[2], null]], seen = {}; seen[from.join()] = 1
  for (let i = 0; i < list.length && i < max; i++) {
    let q = list[i]
    H_AROUND.forEach(v => { for (let dy = 1; dy >= -1; dy--) { let w = [q[0] + v[0], q[1] + dy, q[2] + v[1]], k = w.join(); if (!hStand(l, w[0], w[1], w[2])) continue; if (!seen[k]) { seen[k] = 1; list.push([w[0], w[1], w[2], q]) } break } })
  }
  return list
}
function hOpenDown(l, x, y, z) { for (let k = 1; k >= -H_ARM.depth; k--) if (hSolid(l, x, y + k, z)) return false; return true }
function hArm(server, p) {
  if (HX.arm || !p) return false
  let l = server.overworld(), f = hFloor(l, p); if (!f) return false
  let edges = []
  hGround(l, f, 300).forEach(q => H_AROUND.forEach(v => { if (hOpenDown(l, q[0] + v[0], q[1], q[2] + v[1])) edges.push([q[0] + v[0], q[1], q[2] + v[1], Math.abs(q[0] - f[0]) + Math.abs(q[2] - f[2]), v]) }))
  // far enough to be heard coming, if the island is big enough for that
  let good = edges.filter(q => q[3] >= 5 && q[3] <= 14)
  if (!good.length) { let far = -1; edges.forEach(q => { if (q[3] <= 14 && q[3] > far) far = q[3] }); good = edges.filter(q => q[3] == far) }
  if (!good.length) return false
  let s = good[Math.floor(Math.random() * good.length)], at = [s[0] + 0.5 + s[4][0] * 0.1, s[1] - H_ARM.depth, s[2] + 0.5 + s[4][1] * 0.1]
  HX.arm = { who: String(p.uuid), phase: 'under', t: 0, lost: 0, yaw: 0, top: s[1] + 0.35, back: [-s[4][0], -s[4][1]], pos: at, trail: [at.slice()], segs: [], e: null, path: [] }
  return true
}
// a block display stretched from a to b
function hArmSeg(server, A, a, b) {
  let dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.sqrt(dx * dx + dy * dy + dz * dz); if (len < 0.01) return
  let w = H_ARM.thick * (A.segs.length % 4 == 3 ? 1.3 : 0.9 + Math.random() * 0.2), yaw = Math.atan2(dx, dz) / 2, pit = -Math.asin(dy / len) / 2
  let q = [Math.cos(yaw) * Math.sin(pit), Math.sin(yaw) * Math.cos(pit), -Math.sin(yaw) * Math.sin(pit), Math.cos(yaw) * Math.cos(pit)]
  // turn the corner of the block too, so the arm runs through its middle
  let v = [-w / 2, -w / 2, -0.08], c = (i, j) => q[i] * v[j] - q[j] * v[i], t = [2 * c(1, 2), 2 * c(2, 0), 2 * c(0, 1)]
  let o = [v[0] + q[3] * t[0] + q[1] * t[2] - q[2] * t[1], v[1] + q[3] * t[1] + q[2] * t[0] - q[0] * t[2], v[2] + q[3] * t[2] + q[0] * t[1] - q[1] * t[0]], f = n => n.toFixed(4) + 'f'
  let e = server.overworld().createEntity('minecraft:block_display')
  e.mergeNbt('{view_range:2f,block_state:{Name:"horror:arm_skin"},transformation:{left_rotation:[' + q.map(f).join(',') + '],right_rotation:[0f,0f,0f,1f],translation:[' + o.map(f).join(',') + '],scale:[' + [w, w, len + 0.16].map(f).join(',') + ']}}')
  e.setPosition(a[0], a[1] + 0.3, a[2]); e.addTag('hob_arm'); e.spawn(); A.segs.push(e)
}
function hArmSound(server, A, id, vol, pitch) { hCmd(server, 'execute in minecraft:overworld run playsound ' + id + ' hostile @a ' + A.pos.map(v => v.toFixed(1)).join(' ') + ' ' + vol + ' ' + pitch.toFixed(2)) }
function hArmGone() { let A = HX.arm; HX.arm = null; if (!A) return; A.segs.forEach(e => e.discard()); if (A.e && A.e.isAlive()) A.e.discard() }
// moves the hand towards a point, true once it is there
function hArmMove(A, to, step) {
  let d = [to[0] - A.pos[0], to[1] - A.pos[1], to[2] - A.pos[2]], len = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]), k = len <= step ? 1 : step / len
  A.pos = A.pos.map((v, i) => v + d[i] * k)
  if (Math.abs(d[0]) + Math.abs(d[2]) > 0.05 && A.phase == 'crawl') A.yaw = Math.atan2(-d[0], d[2]) * 180 / Math.PI
  return len <= step
}
// back along the way it came, true once it is all the way down
function hArmBack(A, step) {
  if (hArmMove(A, A.trail[A.trail.length - 1], step)) { if (A.trail.length < 2) return true; A.trail.pop(); let e = A.segs.pop(); if (e) e.discard() }
  return false
}
function hArmTick(server) {
  let A = HX.arm; if (!A) return
  let l = server.overworld(), p = hPrey(server).find(q => String(q.uuid) == A.who); A.t++
  if (!server.persistentData.getBoolean('hob_active') && !A.test && A.phase != 'flee' && A.phase != 'dead') { if (!A.e) { hArmGone(); return } A.phase = 'flee' }
  if (A.phase == 'dead') {
    for (let i = 0; i < 2; i++) { let e = A.segs.pop(); if (e) { hCmd(server, 'execute at ' + e.uuid + ' run particle minecraft:poof ~ ~ ~ 0.2 0.2 0.2 0.01 2'); e.discard() } }
    if (!A.segs.length) HX.arm = null
    return
  }
  if (A.phase == 'under') {
    // first only something scratching below
    if (A.t % 18 == 1) hArmSound(server, A, 'minecraft:block.bone_block.step', 2.5, 0.5 + Math.random() * 0.2)
    if (A.t < 100) return
    let e = l.createEntity('horror:arm'); e.setPosition(A.pos[0], A.pos[1], A.pos[2]); e.addTag('hob_arm'); e.setNoAi(true); e.setNoGravity(true); e.setPersistenceRequired()
    hTough(e, H_ARM.hp * hGrow(server, Math.max(1, server.persistentData.getInt('hob_night')))); e.spawn(); A.e = e; A.phase = 'climb'; A.yaw = Math.atan2(-A.back[0], A.back[1]) * 180 / Math.PI
    return
  }
  if (!A.e.isAlive() || A.e.isRemoved()) { A.phase = 'dead'; return }
  // it moves in pulls, like something heavy dragging itself along
  let moved = false, pull = Math.max(0.15, Math.sin(A.t * 0.3) * 1.7)
  if (A.phase == 'climb') {
    if (hArmMove(A, [A.pos[0], A.top, A.pos[2]], H_ARM.climb * pull)) { A.phase = 'crawl'; A.since = A.t }
    moved = true
  } else if (A.phase == 'crawl') {
    if (!p || global.hDown(p) || A.t - A.since > H_ARM.time) A.phase = 'flee'
    else {
      let dx = p.x - A.pos[0], dz = p.z - A.pos[2], dy = p.y - A.pos[1]
      if (Math.sqrt(dx * dx + dz * dz) < 1.35 && Math.abs(dy) < 1.8) {
        A.phase = 'grab'; A.hp = A.e.getHealth(); hScare(p, 'faces')
        hArmSound(server, A, 'minecraft:entity.warden.attack_impact', 2, 0.6); hArmSound(server, A, 'minecraft:entity.warden.roar', 1, 1.4)
      } else {
        // look for the way again every half second, people move
        if (A.t % 10 == 0 || !A.path.length) {
          let f = hFloor(l, p), cell = [Math.floor(A.pos[0]), Math.round(A.pos[1] - 0.3), Math.floor(A.pos[2])], path = null
          if (!hStand(l, cell[0], cell[1], cell[2])) cell = [cell[0] + A.back[0], cell[1], cell[2] + A.back[1]]
          if (f) { let hit = hGround(l, f, 400).find(q => q[0] == cell[0] && Math.abs(q[1] - cell[1]) < 2 && q[2] == cell[2]); if (hit) { path = []; for (let q = hit; q; q = q[3]) path.push([q[0] + 0.5, q[1] + 0.12, q[2] + 0.5]) } }
          if (path && path.length > 1 && Math.abs(path[0][0] - A.pos[0]) + Math.abs(path[0][2] - A.pos[2]) < 0.8) path.shift()
          if (path) { path[path.length - 1] = [p.x, path[path.length - 1][1], p.z]; A.path = path; A.lost = 0 } else { A.path = []; if (++A.lost > 100) A.phase = 'flee' }
        }
        if (A.path.length) { moved = true; if (hArmMove(A, A.path[0], H_ARM.crawl * pull)) A.path.shift() }
      }
    }
  } else if (A.phase == 'grab') {
    let far = p ? Math.abs(p.x - A.pos[0]) + Math.abs(p.z - A.pos[2]) : 99
    if (!p || global.hDown(p) || far > 4) A.phase = 'flee'
    else if (A.hp - A.e.getHealth() > A.e.getMaxHealth() * 0.3) { A.phase = 'flee'; hBar(p, 'It let go', 'green'); hArmSound(server, A, 'minecraft:entity.warden.hurt', 2, 1.3) }
    else {
      let end = hArmBack(A, H_ARM.drag * Math.max(0.5, pull * 0.8)), dx = A.pos[0] - p.x, dz = A.pos[2] - p.z, over = A.pos[1] < A.top - 0.6, lim = v => Math.max(-0.45, Math.min(0.45, v))
      // hauled along by the legs, then over the edge
      p.setDeltaMovement(new Vec3d(lim(dx * 0.6), over ? Math.max(-0.6, Math.min(0.1, (A.pos[1] - p.y) * 0.4)) : A.pos[1] > p.y + 0.4 ? 0.3 : Math.min(0.1, p.deltaMovement.y()), lim(dz * 0.6))); p.hurtMarked = true; p.fallDistance = 0
      if (A.t % 10 == 0) { hBar(p, 'SHOOT THE HAND', 'red'); hArmSound(server, A, 'minecraft:block.gravel.step', 2, 0.5) }
      if (end) { hArmGone(); return }
    }
  } else if (A.phase == 'flee' && hArmBack(A, H_ARM.flee)) { hArmGone(); return }
  A.e.setSprinting(A.phase == 'grab')
  // the arm follows
  let last = A.trail[A.trail.length - 1], gap = Math.sqrt(Math.pow(A.pos[0] - last[0], 2) + Math.pow(A.pos[1] - last[1], 2) + Math.pow(A.pos[2] - last[2], 2))
  if ((A.phase == 'climb' || A.phase == 'crawl') && gap > 0.7) { hArmSeg(server, A, last, A.pos); A.trail.push(A.pos.slice()) }
  A.e.setPositionAndRotation(A.pos[0], A.pos[1], A.pos[2], A.yaw, 0); A.e.setYBodyRot(A.yaw); A.e.setYHeadRot(A.yaw)
  if (moved && A.t % 21 == 5) { hArmSound(server, A, 'minecraft:entity.spider.step', 2, 0.5); hArmSound(server, A, 'minecraft:block.bone_block.step', 2, 0.5 + Math.random() * 0.2) }
  if (moved && A.t % 90 == 40) hArmSound(server, A, 'minecraft:entity.warden.sniff', 1.6, 0.7)
}
EntityEvents.death('horror:arm', event => {
  let k = event.source.player, n = event.server.persistentData.getInt('hob_night'); if (HX.arm) HX.arm.phase = 'dead'
  if (k) { let em = 6 + Math.min(10, n); k.give(Item.of('minecraft:emerald', em)); hBar(k, '+' + em + ' emeralds', 'green') }
})
ServerEvents.tick(event => {
  let server = event.server; if (hEmpty(server)) return
  hDownTick(server); hStarveTick(server); if (HR.intro) return
  hArmTick(server)
  let n = server.persistentData.getInt('hob_night'), c = global.HCFG
  if (hNow(server) % 20 || HX.arm || n < c.armFrom || !server.persistentData.getBoolean('hob_active') || Math.random() > c.armsPerNight * Math.min(2, hCrowd(server)) / c.nightSeconds) return
  let prey = hPrey(server).filter(p => !global.hDown(p)); hArm(server, prey[Math.floor(Math.random() * prey.length)])
})
ServerEvents.loaded(event => { hCmd(event.server, 'kill @e[tag=hob_arm]'); hCmd(event.server, 'kill @e[tag=hob_down]') })
