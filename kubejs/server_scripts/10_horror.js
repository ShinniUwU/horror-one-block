// Horror One Block: nights, daily roster, rift, gun loot, arms dealer, badges.
// Tweak the numbers in HCFG, then run /reload.
global.HCFG = {
  anchor: [0, 64, 0],        // the one block
  nightStart: 13000, nightEnd: 23000,
  waveTimes: [13300, 15000, 16800, 18600, 20400],
  mobsPerNight: 0.35, maxPerWave: 7,                       // for one player. Night 1 sends one at a time
  perPlayer: 0.6,                                          // every extra player online adds 60% more monsters, at most maxAliveEver at once
  maxAliveEver: 32,
  bossPerPlayer: 0.6,                                      // and 60% more boss health
  maxAlive: 4, aliveGrowth: 0.5, aliveCap: 16,             // alive at once: 4, then one more every second night
  spawnLight: 0, spawnGap: 10,                             // torches stop spawns, and never this close to a player
  speed: 1.25, sneakShare: 0.35,                           // how fast they walk, and how many of them stalk: quick and silent while unseen, slow while watched
  starve: 2, starveEvery: 3,                              // an empty hunger bar costs this much health every so many seconds, down to nothing
  litShare: 0.4,                                           // but this share of the night monsters does not care about light, and neither do daytime visitors
  bridgeFirst: 10, bridgeChance: 0.25,                     // from this night on, and only on this share of nights, stranded monsters build
  bridgeWait: 35,                                          // seconds before stranded monsters start building
  breakFrom: 4, dayFrom: 1, dayVisits: 2.5, balloonChance: 0.5, // walls get broken from night 4. After night 1: daytime visitors (about this many a day) and balloons, chance per day
  mawEvery: 4, mawFirst: 4,  // nights 4, 8, 12...
  giantEvery: 3,             // nights 6, 9... and every blood moon. Every 2nd night from night 12, two at once from night 15
  firstGunAt: 12,            // blocks broken before the guaranteed first gun
  armFrom: 3, armsPerNight: 0.8,                           // the arm from below: from this night on, about this often per night for one player
  luckyChance: 0.05, luckyLate: 0.025, luckyPity: 32,      // half as many lucky blocks from Bone Desert on
  sciFiChance: 0.08,
  daySeconds: 300, nightSeconds: 240   // real time, like the Roblox game
}
// id, health, damage. Every mob here was checked to be killable and to hunt players.
global.HPOOL = [
  [['boh:demon', 65, 5], ['boh:ghost', 65, 3], ['boh:fuwatti', 28, 3], ['boh:gray_alien', 28, 3], ['boh:krasue', 65, 5], ['boh:swamp_monster', 55, 4], ['boh:vampire', 75, 4], ['boh:jeff_the_killer', 65, 6], ['boh:martian_drone', 55, 5], ['boh:russian_sleep_experiment', 55, 3]],
  [['boh:michael_myers', 90, 7], ['boh:chucky', 75, 6], ['boh:werewolf', 90, 7], ['boh:rake', 70, 6], ['boh:demogorgon', 70, 8], ['boh:springtrap', 105, 6], ['boh:subject_3', 105, 5], ['boh:vita_mimic', 105, 5], ['boh:laughing_jack', 105, 6], ['boh:lifeform', 105, 7], ['boh:ink_demon', 105, 7], ['boh:wendigo', 100, 7]],
  [['boh:jason_voorhees', 115, 11], ['boh:leatherface', 100, 10], ['boh:ghostface', 105, 10], ['boh:figure', 115, 10], ['boh:baldi', 115, 9], ['boh:ao_oni', 115, 10], ['boh:pyramid_head', 115, 12], ['boh:rolling_giant', 115, 12], ['boh:mx', 155, 10], ['boh:nemesis', 155, 10], ['boh:predator', 125, 10], ['boh:grafton_monster', 155, 8]]
]
// the cast from the Roblox game: id, health, damage, first night, speed, reach, seconds between hits, sound
global.HCAST = [
  ['horror:faces', 60, 5, 1, 1, 2.4, 1.2, 'minecraft:entity.enderman.stare'],
  ['horror:gnome', 24, 3, 1, 1.45, 1.8, 0.7, 'minecraft:entity.vex.charge'],
  ['horror:bones', 70, 5, 2, 1.05, 2.4, 1.1, 'minecraft:entity.skeleton.ambient'],
  ['horror:grinner', 110, 7, 3, 1.15, 2.6, 1.4, 'minecraft:entity.ravager.ambient'],
  ['horror:horned', 340, 11, 5, 1, 3.6, 1.5, 'minecraft:entity.warden.listening'],
  ['horror:longlegs', 400, 12, 5, 0.9, 4.2, 1.8, 'minecraft:entity.spider.ambient']
]
global.HCAST.push(['horror:clown', 80, 4, 99, 1.4, 2.2, 0.8, 'minecraft:entity.witch.celebrate'])  // only comes with a balloon
global.HGIANTS = [['horror:horned', 340, 11], ['horror:longlegs', 400, 12], ['horror:horned', 340, 11], ['horror:longlegs', 400, 12], ['boh:siren_head', 340, 12], ['boh:light_head', 340, 12], ['boh:rexy', 300, 12], ['mutantmonsters:mutant_zombie', 280, 10], ['mutantmonsters:mutant_skeleton', 280, 4], ['boh:goji', 420, 14]]

// zones: name, blocks to clear it, gun tier, colour, weighted block pool
global.HZONES = [
  ['THE CLEARING', 50, 0, { grass_block: 14, dirt: 32, oak_log: 42, oak_leaves: 5, melon: 4, pumpkin: 3 }],
  ['THE QUARRY', 60, 1, { stone: 30, cobblestone: 10, andesite: 6, coal_ore: 14, iron_ore: 18, oak_log: 8, dirt: 5 }],
  ['THE OLD MINE', 125, 1, { stone: 24, iron_ore: 16, gold_ore: 7, lapis_ore: 8, coal_ore: 12, mossy_cobblestone: 6, spruce_log: 8 }],
  ['BONE DESERT', 180, 2, { sandstone: 24, cut_sandstone: 8, terracotta: 8, bone_block: 18, acacia_log: 10, iron_ore: 12, gold_ore: 7, lapis_ore: 4, emerald_ore: 3, coal_ore: 6 }],
  ['THE GOLD MINE', 240, 3, { gold_ore: 34, stone: 14, tuff: 8, iron_ore: 12, raw_gold_block: 1, lapis_ore: 4, emerald_ore: 4, dark_oak_log: 10 }],
  ['DIAMOND DEPTHS', 320, 3, { stone: 18, diamond_ore: 13, emerald_ore: 8, lapis_ore: 8, amethyst_block: 7, obsidian: 6, iron_ore: 10, dark_oak_log: 8 }],
  // the last one never ends
  ['THE HOLLOW', 0, 4, { sculk: 10, blackstone: 12, crying_obsidian: 6, warped_stem: 12, crimson_stem: 4, nether_quartz_ore: 6, 'boh:bloodstone_block': 5, diamond_ore: 8, emerald_ore: 8, iron_block: 3, gold_block: 2, diamond_block: 0.5, ancient_debris: 3, end_stone: 8 }]
]
// no diamonds, diamond gear or netherite from anywhere before this zone. Shared chests go by the furthest player
let H_GEMS = 5
function hGems(server, pl) { return (pl ? hZoneOf(server, pl.uuid) : server.persistentData.getInt('hob_top')) >= H_GEMS }
let $MobC = Java.loadClass('net.minecraft.world.entity.Mob')
let HR = { mobs: [], maw: null, mawT: 0, mawFrom: null, mawTo: null, build: [], swing: {}, home: {}, born: {}, falls: {}, safe: {}, hit: {}, bridge: null, wave: 0, warned: false }
let H_NS = ['boh', 'mutantmonsters']

function hRng(seed) { let s = Math.abs(seed * 48271 + 11) % 2147483646 + 1; for (let i = 0; i < 5; i++) s = (s * 48271) % 2147483647; return () => { s = (s * 48271) % 2147483647; return s / 2147483647 } }
// everything here is timed with hNow, which stands still while nobody is online
let H_OFF = 0
function hNow(server) { return server.tickCount - H_OFF }
function hEmpty(server) { return !server.players.length }
let $Rules = Java.loadClass('net.minecraft.world.level.GameRules')
function hPause(server) {
  let d = server.persistentData, empty = hEmpty(server)
  if (empty) {
    H_OFF++
    if (!global.HPAUSED && server.overworld().getGameRules().getBoolean($Rules.RULE_WEATHER_CYCLE)) { d.putBoolean('hob_rain', true); hCmd(server, 'gamerule doWeatherCycle false') }
  } else if (d.getBoolean('hob_rain')) { d.putBoolean('hob_rain', false); hCmd(server, 'gamerule doWeatherCycle true') }
  global.HPAUSED = empty
}
// closing a singleplayer world must not leave the pause on for the next one
ServerEvents.unloaded(event => { global.HPAUSED = false })
function hCmd(server, c) { server.runCommandSilent(c) }
function hSay(server, msg, color) { hCmd(server, 'tellraw @a ' + JSON.stringify([{ text: '\u2620 ', color: 'dark_red' }, { text: msg, color: color || 'gray' }])) }
function hTitle(server, a, ac, b, bc) {
  hCmd(server, 'title @a times 10 60 20')
  hCmd(server, 'title @a subtitle ' + JSON.stringify({ text: b, color: bc || 'gray' }))
  hCmd(server, 'title @a title ' + JSON.stringify({ text: a, color: ac || 'dark_red', bold: true }))
}
function hSound(server, snd, vol, pitch) { hCmd(server, 'execute as @a at @s run playsound ' + snd + ' hostile @s ~ ~ ~ ' + (vol || 1) + ' ' + (pitch || 1)) }
function hPlayers(server) {
  let out = []
  server.players.forEach(p => { if (String(p.level.dimension) == 'minecraft:overworld' && p.isAlive()) out.push(p) })
  return out
}
function hPrey(server) { return hPlayers(server).filter(p => !p.isCreative() && !p.isSpectator()) }
function hBar(pl, text, color) { hCmd(pl.server, 'title ' + pl.username + ' actionbar ' + JSON.stringify({ text: text, color: color || 'white' })) }
function hBadge(player, id) { hCmd(player.server, 'advancement grant ' + player.username + ' only horror:' + id) }
function hPut(server, k, arr) { server.persistentData.putString(k, arr.map(v => Math.round(v)).join(',')) }
function hGet(server, k) { let v = String(server.persistentData.getString(k)); return v ? v.split(',').map(x => parseInt(x)) : [] }
// custom mobs report 'entity.horror.name' instead of 'horror:name'
function hKind(e) { let t = String(e.type); return t.indexOf('entity.') == 0 ? t.slice(7).replace('.', ':') : t }
function hPretty(id) { return id.split(':')[1].split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ') }

// ---------- daily roster
// every 5th night: more and tougher monsters, double pay
function hBlood(n) { return n > 0 && n % 5 == 0 }
function hRoster(server, n) {
  let r = hRng(n * 7919 + (Number(server.worldData.worldGenOptions().seed()) % 100003))
  let tiers = n < 3 ? [0, 0, 0] : n < 6 ? [0, 1, 1] : n < 10 ? [1, 1, 2] : [1, 2, 2], out = []
  tiers.forEach(t => {
    let pool = global.HPOOL[t].filter(m => !out.some(o => o[0] == m[0]))
    out.push(pool[Math.floor(r() * pool.length)])
  })
  let cfg = global.HCFG
  let maw = n >= cfg.mawFirst && (n - cfg.mawFirst) % cfg.mawEvery == 0
  let giant = !maw && ((n >= 6 && n % (n < 12 ? cfg.giantEvery : 2) == 0) || hBlood(n)) ? global.HGIANTS[Math.floor(r() * global.HGIANTS.length)] : null
  return { mobs: out, giant: giant, maw: maw }
}

// ---------- guns
function hGun(id) {
  let g = global.HGUNS[id], mag = g.mag
  return Item.of('tacz:modern_kinetic_gun', '{GunId:"' + id + '",GunFireMode:"' + g.mode + '",GunCurrentAmmoCount:' + mag + ',HasBulletInBarrel:' + (mag > 0 ? '1b' : '0b') + ',DummyAmmo:' + hReserve(g) + '}')
}
function hReserve(g) { return g.ammo == 'tacz:rpg_rocket' ? 6 : Math.max(60, Math.min(240, (g.mag || 60) * 4)) }
function hAmmo(ammo, count) { return Item.of('tacz:ammo', count, '{AmmoId:"' + ammo + '"}') }
function hAmmoCount(g) { return g.ammo == 'tacz:rpg_rocket' ? 2 : Math.max(20, Math.min(60, Math.round((g.mag || 60) * 1.5))) }
let $Pos = Java.loadClass('net.minecraft.core.BlockPos'), $Block = Java.loadClass('net.minecraft.world.level.block.Block')
// every player owns a one block. Positions, zones and progress are kept per owner in the world save
function hAnchor(server, uuid) { let d = server.persistentData; return d.getInt('island_' + uuid) ? [d.getInt('ax_' + uuid), global.HCFG.anchor[1], d.getInt('az_' + uuid)] : null }
function hOwnerAt(server, x, y, z) { return y == global.HCFG.anchor[1] ? String(server.persistentData.getString('own_' + x + '_' + z)) : '' }
function hNum(pl, k) { return pl.server.persistentData.getInt(k + '_' + pl.uuid) }
function hSetNum(pl, k, v) { pl.server.persistentData.putInt(k + '_' + pl.uuid, v) }
// everyone shares one island around the first block: [centre, players]
function hIslands(server) { let who = hPlayers(server); return who.length ? [[[20, global.HCFG.anchor[1], 0], who]] : [] }
function hZoneOf(server, uuid) { return Math.min(global.HZONES.length - 1, server.persistentData.getInt('zone_' + uuid)) }
// after a rebirth loot goes by the zone alone, or a late night would hand out top guns in the first one
function hTierOf(pl) { if (hReb(pl)) return Math.min(4, global.HZONES[hZoneOf(pl.server, pl.uuid)][2]); return Math.min(4, Math.max(global.HZONES[hZoneOf(pl.server, pl.uuid)][2], Math.floor(pl.server.persistentData.getInt('hob_night') / 3))) }
// a won gun is never one you carry or got lately, as long as there is another choice. Two players can still get the same one
function hFreshGuns(ids, pl) {
  if (!pl) return ids
  let had = String(pl.server.persistentData.getString('guns_' + pl.uuid)).split(','), inv = pl.inventory
  for (let i = 0; i < 41; i++) { let st = inv.getItem(i); if (String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt) had.push(String(st.nbt.getString('GunId'))) }
  let left = ids.filter(k => had.indexOf(k) < 0); return left.length ? left : ids
}
function hPickGun(tier, pl) {
  let t = Math.random() < 0.65 ? tier : Math.max(0, tier - 1)
  if (tier >= 2 && Math.random() < global.HCFG.sciFiChance) t = 5
  let ids = hFreshGuns(Object.keys(global.HGUNS).filter(k => global.HGUNS[k].tier == t), pl)
  return ids[Math.floor(Math.random() * ids.length)]
}
function hHeldAmmo(player) {
  let found = [], inv = player.inventory
  for (let i = 0; i < inv.getContainerSize(); i++) {
    let st = inv.getItem(i)
    if (st.id == 'tacz:modern_kinetic_gun' && st.nbt) { let g = global.HGUNS[String(st.nbt.getString('GunId'))]; if (g) found.push(g) }
  }
  return found.length ? found[Math.floor(Math.random() * found.length)] : null
}
function hGiveGun(player, id) {
  let g = global.HGUNS[id], d = player.server.persistentData, key = 'guns_' + player.uuid
  d.putString(key, String(d.getString(key)).split(',').filter(k => k && k != id).concat(id).slice(-12).join(','))
  player.give(hGun(id))
  hBadge(player, 'r1')
  hBar(player, H_RARE[g.tier][0].toUpperCase() + ' ' + g.name.toUpperCase(), H_RARE[g.tier][1])
  hCmd(player.server, 'execute as ' + player.username + ' at @s run playsound minecraft:entity.player.levelup player @s ~ ~ ~ 0.7 0.6')
}
function hGiveAmmo(player) { let g = hHeldAmmo(player); if (g) player.give(hAmmo(g.ammo, hAmmoCount(g))); return g }

function hAmmoBox(g, level) { return Item.of('tacz:ammo_box', '{Level:' + level + ',AmmoId:"' + g.ammo + '",AmmoCount:' + (g.ammo == 'tacz:rpg_rocket' ? 4 : [90, 180, 360][level]) + '}') }
function hWeighted(pool) {
  let keys = Object.keys(pool), sum = 0; keys.forEach(k => { sum += pool[k] })
  let r = Math.random() * sum
  for (let i = 0; i < keys.length; i++) { r -= pool[keys[i]]; if (r <= 0) return keys[i].indexOf(':') > 0 ? keys[i] : 'minecraft:' + keys[i] }
  return 'minecraft:stone'
}

// ---------- attachments: from Bone Desert on, in chests, lucky blocks and at the trader. Always one that fits a gun you carry
let H_PARTS = 3
let $IGun = Java.loadClass('com.tacz.guns.api.item.IGun'), $Tac = Java.loadClass('com.tacz.guns.api.TimelessAPI')
function hAttach(pl, rnd) {
  let guns = [], inv = pl.inventory, fit = []
  for (let i = 0; i < 36; i++) { let st = inv.getItem(i); if (String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt) guns.push(st) }
  if (!guns.length) return null
  let gun = guns[Math.floor(rnd() * guns.length)], ig = $IGun.getIGunOrNull(gun); if (!ig) return null
  $Tac.getAllCommonAttachmentIndex().forEach(q => { let id = String(q.getKey()), st = Item.of('tacz:attachment', '{AttachmentId:"' + id + '"}'); if (id.indexOf(':oem_') < 0 && ig.allowAttachment(gun, st)) fit.push(id) })
  fit.sort(); return fit.length ? Item.of('tacz:attachment', '{AttachmentId:"' + fit[Math.floor(rnd() * fit.length)] + '"}') : null
}

// ---------- lucky block
// one possible result: what the spinner shows, and what happens when it stops on it
let H_ODDS = [42, 27, 16, 9, 4, 2]
// nothing more than one rarity below where you are
function hLuckyGun(tier, pl) {
  let w = {}; H_ODDS.forEach((o, i) => { w[i] = i < tier - 1 ? 0 : i >= 3 ? o * (1 + tier * 0.35) : o })
  let sum = 0, t = 0; Object.keys(w).forEach(k => { sum += w[k] }); let r = Math.random() * sum; for (let i = 0; i < 6; i++) { r -= w[i]; if (r <= 0) { t = i; break } }
  let ids = hFreshGuns(Object.keys(global.HGUNS).filter(k => global.HGUNS[k].tier == t), pl); return ids[Math.floor(Math.random() * ids.length)]
}
function hPrize(pl, tier) {
  let r = Math.random(), g = hHeldAmmo(pl), part = hZoneOf(pl.server, pl.uuid) >= H_PARTS && Math.random() < 0.1 ? hAttach(pl, Math.random) : null
  if (part) return { st: part, name: hItemName(part).toUpperCase(), tag: 'ATTACHMENT', c: 4, win: (s, p) => { p.give(part); hBar(p, 'Hold the gun and press Z to put it on', 'yellow') } }
  // later on fewer guns and more emeralds, nobody needs a fourth rifle
  let guns = tier < 3 ? 0.34 : 0.5
  if (r < guns) { let n = 4 + tier * 2 + Math.floor(Math.random() * 6), st = Item.of('minecraft:emerald', n); return { st: st, name: n + ' EMERALDS', c: 1, win: (s, p) => p.give(st) } }
  if (r < 0.68 || (r < 0.82 && !g)) { let id = hLuckyGun(tier, pl), q = global.HGUNS[id]; return { st: hGun(id), name: q.name.toUpperCase(), tag: H_RARE[q.tier][0].toUpperCase(), c: 1 + q.tier, win: (s, p) => { hGiveGun(p, id); if (q.tier >= 4) { hSay(s, p.username + ' pulled a ' + H_RARE[q.tier][0].toUpperCase() + ' ' + q.name.toUpperCase() + '!', H_RARE[q.tier][1]); hSound(s, 'minecraft:ui.toast.challenge_complete', 0.8, 1.1) } } } }
  if (r < 0.82) { let st = hAmmoBox(g, Math.min(2, Math.floor(tier / 2))); return { st: st, name: 'FULL AMMO BOX', c: 2, win: (s, p) => p.give(st) } }
  if (r < 0.86) { let key = tier > 1 && Math.random() < 0.4, st = Item.of(key ? 'horror:cage_key' : 'horror:ammo_crate'); return { st: st, name: key ? 'CAGE KEY' : 'AMMO BOX', c: key ? 5 : 2, win: (s, p) => p.give(st) } }
  if (r < 0.97) {
    let set = [['minecraft:iron_chestplate', 'minecraft:iron_helmet', 'horror:repair_kit', 'minecraft:iron_pickaxe'], ['minecraft:iron_chestplate', 'minecraft:iron_leggings', 'minecraft:golden_apple', 'sophisticatedbackpacks:backpack'], ['minecraft:diamond_pickaxe', 'minecraft:diamond_helmet', 'minecraft:golden_apple', 'minecraft:diamond_boots'], ['minecraft:diamond_chestplate', 'minecraft:diamond_leggings', 'minecraft:totem_of_undying'], ['minecraft:netherite_ingot', 'minecraft:totem_of_undying', 'minecraft:enchanted_golden_apple']][tier]
    if (!hGems(pl.server, pl)) { set = set.filter(q => !/diamond|netherite/.test(q)); if (tier > 1) set.push('minecraft:iron_chestplate', 'minecraft:iron_leggings', 'minecraft:golden_apple') }
    let st = Item.of(set[Math.floor(Math.random() * set.length)]); return { st: st, name: hPretty(String(st.id)).toUpperCase(), c: 3, win: (s, p) => p.give(st) }
  }
  return { st: Item.of('minecraft:carved_pumpkin'), name: 'UNLUCKY', c: 0, win: (s, p, at) => {
    // a fright, or one weak gnome that breaks nothing
    if (Math.random() < 0.5) { HX.scared[String(p.uuid)] = -9999; hScare(p, ['clown', 'faces', 'grinner'][Math.floor(Math.random() * 3)]); return }
    let q = at.split(' ').map(v => Number(v)), e = s.overworld().createEntity('horror:gnome'); hSoundTo(p, 'minecraft:entity.vex.charge', 0.6)
    e.setPosition(q[0], q[1], q[2]); e.addTag('hob_night'); hSetAttr(e, $Attr.MAX_HEALTH, 10); hSetAttr(e, $Attr.ATTACK_DAMAGE, 2); e.setHealth(10); e.spawn()
    HR.mobs.push(e); HR.swing[String(e.uuid)] = hNow(s) + 40; HR.home[String(e.uuid)] = q; HR.falls[String(e.uuid)] = 1
  } }
}
// the result is picked up front, the client spins to it (startup_scripts/horror.js draws it), and the reward lands when it stops
let H_SPIN = { time: 80, hold: 36, count: 46, win: 40 }
let HSPINS = []
function hPay(server, spin, p) { if (spin.done) return; spin.done = true; HSPINS = HSPINS.filter(q => q != spin); spin.prize.win(server, p, spin.at) }
function hLucky(server, pl, x, y, z) {
  let tier = hTierOf(pl), at = x + ' ' + y + ' ' + z, id = String(pl.uuid), list = [], now = hNow(server)
  hCmd(server, 'particle minecraft:totem_of_undying ' + at + ' 0.5 0.5 0.5 0.4 60')
  hCmd(server, 'playsound minecraft:entity.firework_rocket.twinkle player @a ' + at + ' 1 1')
  for (let i = 0; i < H_SPIN.count; i++) list.push(hPrize(pl, tier))
  // a second lucky block waits for the first spin
  let start = now; HSPINS.forEach(q => { if (q.id == id) start = Math.max(start, q.end) })
  let spin = { id: id, at: at, prize: list[H_SPIN.win], done: false, end: start + H_SPIN.time + H_SPIN.hold }
  HSPINS.push(spin)
  let find = () => server.players.find(q => String(q.uuid) == id)
  server.scheduleInTicks(start - now + 1, () => {
    let p = find(); if (!p || spin.done) return
    p.sendData('hob_spin', { time: H_SPIN.time, hold: H_SPIN.hold, win: H_SPIN.win, list: list.map(q => ({ id: String(q.st.id), n: q.st.count, nbt: q.st.nbt ? String(q.st.nbt) : '', name: q.name, tag: q.tag || '', c: q.c })) })
  })
  server.scheduleInTicks(start - now + 1 + H_SPIN.time, () => { let p = find(); if (p) hPay(server, spin, p) })
}
// leaving or stopping the server mid spin still pays out
PlayerEvents.loggedOut(event => { let id = String(event.player.uuid); HSPINS.filter(q => q.id == id).forEach(q => hPay(event.server, q, event.player)) })
ServerEvents.unloaded(event => { HSPINS.slice().forEach(q => { let p = event.server.players.find(w => String(w.uuid) == q.id); if (p) hPay(event.server, q, p) }) })

// ---------- zones and the one block
// only offers blocks the player can actually mine with what they carry. Better pickaxe, better ores
function hMinable(pl, pool) {
  let tools = [], out = {}, inv = pl.inventory, wood = 0
  for (let i = 0; i < inv.getContainerSize(); i++) { let st = inv.getItem(i); if (!st.isEmpty() && st.isDamageableItem()) tools.push(st) }
  Object.keys(pool).forEach(k => {
    let state = Block.getBlock(k.indexOf(':') > 0 ? k : 'minecraft:' + k).defaultBlockState()
    if (!state.requiresCorrectToolForDrops() || tools.some(t => t.isCorrectToolForDrops(state))) out[k] = pool[k]
    if (k.indexOf('_log') > 0 || k.indexOf('_stem') > 0) wood++
  })
  // no pickaxe at all: wood to make one, never a dead end
  if (!wood) out.oak_log = 10
  if (Object.keys(out).length < 4) out.dirt = 8
  return out
}
// small extras that fall out next to the block
function hWeighted2(zone) {
  let pool = { apple: 8, oak_sapling: 5, string: 7, coal: 6, torch: 7, bread: 6, bone_meal: 4, wheat_seeds: 4, leather: 3, feather: 2, sugar_cane: 1, water_bucket: 1.2 }
  if (zone >= 1) { pool.lava_bucket = 1; pool.gunpowder = 10; pool.iron_ingot = 4; pool.arrow = 3; pool.cooked_beef = 5 }
  if (zone >= 3) { pool.gold_ingot = 4; pool.ender_pearl = 2; pool.golden_apple = 1; pool.blaze_powder = 2 }
  // no more saplings and string once you are past the start
  if (zone >= 3) ['apple', 'oak_sapling', 'string', 'coal', 'bread', 'bone_meal', 'wheat_seeds', 'leather', 'feather', 'sugar_cane', 'iron_ingot', 'arrow'].forEach(k => { delete pool[k] })
  let id = hWeighted(pool), many = { 'minecraft:torch': 4, 'minecraft:arrow': 6, 'minecraft:coal': 2, 'minecraft:bone_meal': 3, 'minecraft:gunpowder': 3 }
  return Item.of(id, many[id] || 1)
}
// chest that turns up as the one block: food, light and a few emeralds
function hBoxLoot(pl, zone) {
  let n = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), g = hHeldAmmo(pl), free = [], out = []
  for (let i = 0; i < 27; i++) free.push(i)
  let add = (id, c, tag) => out.push('{Slot:' + free.splice(Math.floor(Math.random() * free.length), 1)[0] + 'b,id:"' + id + '",Count:' + c + 'b' + (tag ? ',tag:' + tag : '') + '}')
  add('minecraft:emerald', n(2, 5) + zone * (zone < 3 ? 1 : 2)); if (zone < 3) { add('minecraft:bread', n(2, 4)); add('minecraft:torch', n(4, 8)) }
  if (g) add('tacz:ammo', hAmmoCount(g), '{AmmoId:"' + g.ammo + '"}')
  let more = [['iron_ingot', 2, 4], ['cobblestone', 8, 16], ['coal', 2, 5], ['string', 2, 4], ['oak_planks', 8, 16], ['leather', 2, 5], ['oak_sapling', 1, 2]]
  if (zone >= 3) more = []
  if (zone > 0) more.push(['golden_apple', 1, 1], ['gold_ingot', 2, 4], ['gunpowder', 3, 6])
  if (zone > 1) more.push(['lapis_lazuli', 4, 8])
  if (zone >= H_GEMS) more.push(['diamond', 1, 2])
  for (let i = 0; i < (zone < 3 ? 2 : 1); i++) { let m = more.splice(Math.floor(Math.random() * more.length), 1)[0]; add('minecraft:' + m[0], n(m[1], m[2])) }
  let part = zone >= H_PARTS && Math.random() < 0.35 ? hAttach(pl, Math.random) : null; if (part) add('tacz:attachment', 1, String(part.nbt))
  return '{Items:[' + out.join(',') + ']}'
}
// a bed can break and the void is everywhere, so never respawn into nothing
PlayerEvents.respawned(event => {
  let pl = event.player
  event.server.scheduleInTicks(2, () => {
    let a = hAnchor(event.server, pl.uuid); if (!a || String(pl.level.dimension) != 'minecraft:overworld') return
    let floor = false; for (let i = 1; i < 4; i++) if (pl.level.getBlock(Math.floor(pl.x), Math.floor(pl.y) - i, Math.floor(pl.z)).id != 'minecraft:air') floor = true
    if (!floor) hCmd(event.server, 'tp ' + pl.username + ' ' + (a[0] + 0.5) + ' ' + (a[1] + 1) + ' ' + (a[2] + 0.5))
  })
})
function hZoneBar(server) {
  server.players.forEach(p => {
    let i = hZoneOf(server, p.uuid), z = global.HZONES[i], next = global.HZONES[i + 1], at = hNum(p, 'prog'), id = 'horror:zone_' + String(p.uuid).slice(0, 8), before = 0
    // the count runs on from zone to zone, like the original
    for (let k = 0; k < i; k++) before += global.HZONES[k][1]
    hCmd(server, 'bossbar add ' + id + ' {"text":""}')
    hCmd(server, 'bossbar set ' + id + ' color green'); hCmd(server, 'bossbar set ' + id + ' style notched_10'); hCmd(server, 'bossbar set ' + id + ' max ' + (z[1] || 1))
    hCmd(server, 'bossbar set ' + id + ' value ' + (z[1] ? at : 1)); hCmd(server, 'bossbar set ' + id + ' players ' + p.username)
    hCmd(server, 'bossbar set ' + id + ' name ' + JSON.stringify([{ text: z[0], color: 'gold', bold: true }, { text: '   ' + (before + at) + (z[1] ? '/' + (before + z[1]) : ''), color: 'white', bold: false }, { text: next ? '   NEXT: ' + next[0] : '', color: 'gray', bold: false }]))
  })
}
function hTitleTo(pl, text, color, sub) {
  hCmd(pl.server, 'title ' + pl.username + ' times 10 60 20'); hCmd(pl.server, 'title ' + pl.username + ' subtitle ' + JSON.stringify({ text: sub, color: 'gray' }))
  hCmd(pl.server, 'title ' + pl.username + ' title ' + JSON.stringify({ text: text, color: color, bold: true }))
}
// a one block only breaks for the player it belongs to
function hNotYours(level, pl, b) {
  if (String(level.dimension) != 'minecraft:overworld' || pl.isCreative()) return false
  let own = hOwnerAt(pl.server, b.x, b.y, b.z); if (!own || own == String(pl.uuid)) return false
  hBar(pl, 'This is not your block', 'red'); return true
}
BlockEvents.leftClicked(event => { if (hNotYours(event.level, event.player, event.block)) event.cancel() })
BlockEvents.broken(event => {
  let b = event.block, pl = event.player, server = event.server, d = server.persistentData
  if (!pl) return
  if (hNotYours(event.level, pl, b)) { event.cancel(); return }
  // the altar belongs to everyone
  if (b.id == 'horror:blood_altar' && !pl.isCreative()) { hBar(pl, 'The altar cannot be broken', 'red'); event.cancel(); return }
  if (b.id == 'horror:lucky_block') hLucky(server, pl, b.x + 0.5, b.y + 1, b.z + 0.5)
  if (String(event.level.dimension) != 'minecraft:overworld') return
  let own = hOwnerAt(server, b.x, b.y, b.z)
  if (!own) return
  let zi = hZoneOf(server, own), zb = d.getInt('prog_' + own) + 1, up = global.HZONES[zi][1] > 0 && zb >= global.HZONES[zi][1], x = b.x, y = b.y, z = b.z
  d.putInt('hob_breaks', d.getInt('hob_breaks') + 1)
  if (up) {
    zb = 0; d.putInt('zone_' + own, Math.min(global.HZONES.length - 1, zi + 1))
    let name = global.HZONES[hZoneOf(server, own)][0], who = server.players.find(q => String(q.uuid) == own) || pl
    hTitleTo(who, name, 'gold', 'New blocks. Better guns.'); hSay(server, who.username + ' reached ' + name, 'gold'); hSound(server, 'minecraft:ui.toast.challenge_complete', 0.7, 0.8); server.scheduleInTicks(100, () => hShrines(server))
    if (zi == 0) {  if (!d.getBoolean('hob_active') && !hDealerNear(server, H_STALL)) { hDealer(server, 0, [x, y, z], [who]) } }
  }
  d.putInt('prog_' + own, zb)
  let mine = hNum(pl, 'mined') + 1
  hSetNum(pl, 'mined', mine)
  if (mine == 50) hBadge(pl, 'h')
  if (!hNum(pl, 'gun') && mine >= global.HCFG.firstGunAt) { hSetNum(pl, 'gun', 1); hGiveGun(pl, 'tacz:glock_17') }
  // the next block
  let since = d.getInt('since_' + own) + 1, luck = hLuckOf(server, own), lucky = up || since >= global.HCFG.luckyPity * (zi < 3 ? 1 : 1.6) / luck || Math.random() < (zi < 3 ? global.HCFG.luckyChance : global.HCFG.luckyLate) * luck
  d.putInt('since_' + own, lucky ? 0 : since)
  let chest = !lucky && mine > 4 && (mine == 7 || Math.random() < (zi < 3 ? 0.05 : 0.018))
  let id = lucky ? 'horror:lucky_block' : chest ? 'minecraft:chest' : mine == 1 ? 'minecraft:dirt' : mine < 5 ? 'minecraft:oak_log' : hWeighted(hMinable(pl, global.HZONES[hZoneOf(server, own)][3]))
  hZoneBar(server)
  if (Math.random() < (zi < 3 ? 0.12 : 0.05)) pl.give(hWeighted2(zi))
  // swap the block in place. It is never missing, so nobody drops through it
  let st = pl.mainHandItem, state = b.blockState, pos = new $Pos(x, y, z)
  if (!pl.isCreative()) {
    if (b.id != 'horror:lucky_block' && (!state.requiresCorrectToolForDrops() || st.isCorrectToolForDrops(state))) $Block.getDrops(state, event.level, pos, null, pl, st).forEach(q => pl.give(q))
    st.mineBlock(event.level, state, pos, pl)
  }
  // breaking a chest hands over whatever is still inside
  if (b.id == 'minecraft:chest' && b.entity) for (let i = 0; i < 27; i++) { let q = b.entity.getItem(i); if (!q.isEmpty()) { pl.give(q.copy()); b.entity.setItem(i, Item.of('minecraft:air')) } }
  b.set(id)
  if (chest) hCmd(server, 'execute in minecraft:overworld run data merge block ' + x + ' ' + y + ' ' + z + ' ' + hBoxLoot(pl, zi))
  for (let i = 1; i <= 12; i++) server.scheduleInTicks(i, () => {
    if (pl.y < y + 0.98 && pl.y > y - 3 && Math.abs(pl.x - x - 0.5) < 0.8 && Math.abs(pl.z - z - 0.5) < 0.8) { HR.caught = (HR.caught || 0) + 1; hCmd(server, 'tp ' + pl.username + ' ' + pl.x + ' ' + (y + 1) + ' ' + pl.z) }
  })
  event.cancel()
})

// ---------- blood altar: spend emeralds, get enchants
function hAltarPool(st) {
  let id = String(st.id)
  if (id == 'tacz:modern_kinetic_gun') { let o = {}; Object.keys(global.HUPS).forEach(k => { o['horror:' + k] = global.HUPS[k][0] }); return o }
  if (/_axe$/.test(id)) return { 'minecraft:efficiency': 5, 'minecraft:sharpness': 8, 'minecraft:fire_aspect': 2, 'minecraft:looting': 3, 'minecraft:unbreaking': 3 }
  if (/_sword$/.test(id)) return { 'minecraft:sharpness': 8, 'minecraft:fire_aspect': 2, 'minecraft:looting': 3, 'minecraft:unbreaking': 3, 'minecraft:knockback': 2 }
  if (/(_pickaxe|_shovel|_hoe)$/.test(id)) return { 'minecraft:efficiency': 5, 'minecraft:fortune': 3, 'minecraft:unbreaking': 3 }
  if (/(_helmet|_chestplate|_leggings|_boots)$/.test(id)) return { 'minecraft:protection': 5, 'minecraft:thorns': 3, 'minecraft:unbreaking': 3, 'minecraft:projectile_protection': 3 }
  if (/(bow|crossbow)$/.test(id)) return { 'minecraft:power': 6, 'minecraft:flame': 1, 'minecraft:punch': 2, 'minecraft:unbreaking': 3 }
  return null
}
// these cost a lot of emeralds on top of the usual price, per level
let H_DEAR = { 'horror:big_mag': [40, 90, 160] }
function hLevels(st) { let cur = {}, list = st.getOrCreateTag().getList('Enchantments', 10); for (let i = 0; i < list.size(); i++) { let c = list.getCompound(i); cur[String(c.getString('id'))] = Number(c.getShort('lvl')) } return cur }
function hGold(pl) { return pl.inventory.countItem('minecraft:emerald') }
function hSpend(pl, cost) { if (pl.isCreative()) return true; if (hGold(pl) < cost) { hSoundTo(pl, 'minecraft:entity.villager.no'); return false } hCmd(pl.server, 'clear ' + pl.username + ' minecraft:emerald ' + cost); return true }
function hSoundTo(pl, id, pitch) { hCmd(pl.server, 'execute as ' + pl.username + ' at @s run playsound ' + id + ' player @s ~ ~ ~ 0.8 ' + (pitch || 1)) }
function hItemName(st) { let g = String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt ? global.HGUNS[String(st.nbt.getString('GunId'))] : null; return g ? g.name : String(st.id) == 'tacz:attachment' && st.nbt ? hPretty(String(st.nbt.getString('AttachmentId'))) : String(st.id) == 'horror:ammo_crate' ? 'Ammo Box' : hPretty(String(st.id)) }
function hIcon(st, name, color, lines) { let c = st.copy(); c.setHoverName(Text.of(name).color(color).italic(false)); let lore = NBT.listTag(); lines.forEach(t => lore.add(NBT.stringTag(JSON.stringify({ text: t[0], color: t[1], italic: false })))); c.getOrCreateTagElement('display').put('Lore', lore); return c }
// KubeJS takes the whole inventory away while a menu is open. Hand it straight back, so a crash can never eat it
function hMenu(pl, title, fill, rows) {
  pl.openChestGUI(Text.of(title), rows || 3, gui => { gui.playerSlots = false; fill(gui) })
  let held = pl.server.restoreInventories().remove(pl.uuid)
  if (held) held.forEach((i, st) => pl.inventory.setItem(i, st))
}
// the table itself has levels, shared by everyone. Level 1 gives level 1 upgrades, level 2 gives level 2 and so on, level 4 has no limit
let H_TABLE = [null, null, { lapis: 8, em: 6 }, { lapis: 24, em: 20 }, { lapis: 56, em: 50 }]
function hTable(server) { return Math.max(1, server.persistentData.getInt('hob_table')) }
function hLapis(pl) { return pl.inventory.countItem('minecraft:lapis_lazuli') }
// both or neither
function hSpendTwo(pl, em, lapis) {
  if (pl.isCreative()) return true
  if (hLapis(pl) < lapis) { hSoundTo(pl, 'minecraft:entity.villager.no'); return false }
  if (!hSpend(pl, em)) return false
  if (lapis > 0) hCmd(pl.server, 'clear ' + pl.username + ' minecraft:lapis_lazuli ' + lapis)
  return true
}
function hTableSlot(pl, gui, row, back) {
  let lv = hTable(pl.server), c = H_TABLE[lv + 1]
  gui.slot(8, row, s => {
    s.item = hIcon(Item.of('minecraft:enchanting_table', lv), 'Enchanting table, level ' + lv, 'aqua', c ? [['Gives upgrades up to level ' + lv, 'gray'], ['Click: raise it to level ' + (lv + 1) + ' for everyone', 'white'], [c.lapis + ' lapis', hLapis(pl) >= c.lapis ? 'green' : 'red'], [c.em + ' emeralds', hGold(pl) >= c.em ? 'green' : 'red']] : [['Highest level, no limit on upgrades', 'gold']])
    s.leftClicked = e => {
      if (!c || hTable(pl.server) != lv || !hSpendTwo(pl, c.em, c.lapis)) { if (hTable(pl.server) != lv) back(); return }
      pl.server.persistentData.putInt('hob_table', lv + 1)
      hTitle(pl.server, 'TABLE LEVEL ' + (lv + 1), 'light_purple', lv + 1 > 3 ? 'No more limits' : 'Upgrades up to level ' + (lv + 1)); hSound(pl.server, 'minecraft:block.beacon.activate', 0.8, 1.2); back()
    }
  })
}
// enchanting island: pick what you want, see the price first
function hEnchantMenu(pl, slot) {
  let inv = pl.inventory
  if (slot == null) { slot = inv.selected; if (!hAltarPool(inv.getItem(slot))) slot = -1 }
  let have = hGold(pl)
  if (slot < 0) {
    let found = []; for (let i = 0; i < 41 && found.length < 27; i++) if (hAltarPool(inv.getItem(i))) found.push(i)
    if (!found.length && !hRebReady(pl)) { hBar(pl, 'Bring a gun, weapon, tool or armor', 'gray'); return }
    hMenu(pl, '§fEnchant what?   ' + have + ' emeralds', gui => {
      found.forEach((i, k) => gui.slot(k % 9, Math.floor(k / 9), s => { s.item = inv.getItem(i).copy(); s.leftClicked = e => hEnchantMenu(pl, i) }))
      hTableSlot(pl, gui, 3, () => hEnchantMenu(pl, -1)); hRebSlot(pl, gui, 4, 3)
    }, 4)
    return
  }
  let st = inv.getItem(slot), pool = hAltarPool(st), cur = hLevels(st), total = 0, was = String(st.id); Object.keys(cur).forEach(k => { total += cur[k] })
  let cost = 2 + Math.floor(total * 0.6 + total * total * 0.06), keys = Object.keys(pool), rows = 2 + Math.ceil(keys.length / 5), table = hTable(pl.server), stones = hLapis(pl), parts = hNum(pl, 'parts')
  // gun parts pay up to half
  let half = p => Math.min(hNum(pl, 'parts'), Math.floor(p / 2))
  hMenu(pl, '§f' + hItemName(st) + '   ' + have + ' emeralds' + (parts ? '   ' + parts + ' parts' : ''), gui => {
    gui.slot(4, 0, s => { s.item = st.copy() })
    gui.slot(0, rows - 1, s => { s.item = hIcon(Item.of('minecraft:paper'), 'Other item', 'gray', []); s.leftClicked = e => hEnchantMenu(pl, -1) })
    hTableSlot(pl, gui, rows - 1, () => hEnchantMenu(pl, slot)); hRebSlot(pl, gui, 4, rows - 1)
    keys.forEach((k, i) => gui.slot(2 + i % 5, 1 + Math.floor(i / 5), s => {
      let lv = cur[k] || 0, full = lv >= pool[k], low = !full && table < 4 && lv + 1 > table, lapis = lv ? lv + 1 : 0, price = cost + (H_DEAR[k] && !full ? H_DEAR[k][lv] : 0), w = H_WHAT[k] || global.HUPS[k.split(':')[1]].slice(1), lines = []
      if (lv) lines.push(['Now: ' + w[2](lv), 'gray'])
      if (!full) lines.push([(lv ? 'Next: ' : '') + w[2](lv + 1), 'aqua'])
      lines.push(['Level ' + lv + ' of ' + pool[k], 'dark_gray']); if (full) lines.push(['Maxed out', 'gold']); else if (low) lines.push(['Needs enchanting table level ' + Math.min(4, lv + 1), 'red'])
      else { let use = half(price); lines.push([(price - use) + ' emeralds', have >= price - use ? 'green' : 'red']); if (use) lines.push([use + ' gun parts', 'aqua']); if (lapis) lines.push([lapis + ' lapis', stones >= lapis ? 'green' : 'red']) }
      s.item = hIcon(Item.of(w[1], Math.max(1, lv)), w[0] + (full ? '' : ' ' + (lv + 1)), full ? 'gold' : low ? 'gray' : 'light_purple', lines)
      s.leftClicked = e => {
        let now = inv.getItem(slot); if (full || low || String(now.id) != was) { if (low) hSoundTo(pl, 'minecraft:entity.villager.no'); return }
        let use = half(price); if (!hSpendTwo(pl, price - use, lapis)) return
        if (use) hSetNum(pl, 'parts', hNum(pl, 'parts') - use)
        cur[k] = lv + 1
        now.getOrCreateTag().put('Enchantments', NBT.toTag(Object.keys(cur).map(q => ({ id: q, lvl: NBT.s(cur[q]) }))))
        hSoundTo(pl, 'minecraft:block.enchantment_table.use', 0.8); hEnchantMenu(pl, slot)
      }
    }))
  }, rows)
}
// name, icon, what it does at a level
let H_WHAT = {
  'minecraft:sharpness': ['Damage', 'minecraft:iron_sword', l => '+' + (0.5 + l * 0.5) + ' damage'], 'minecraft:fire_aspect': ['Burn', 'minecraft:blaze_powder', l => 'Sets them on fire, ' + l * 4 + ' seconds'],
  'minecraft:looting': ['Bounty', 'minecraft:emerald', l => '+' + l * 35 + '% emeralds per kill'], 'minecraft:knockback': ['Knockback', 'minecraft:piston', l => 'Pushes them back' + (l > 1 ? ' hard' : '')],
  'minecraft:unbreaking': ['Durability', 'minecraft:anvil', l => 'Lasts ' + (l + 1) + ' times as long'], 'minecraft:efficiency': ['Efficiency', 'minecraft:golden_pickaxe', l => 'Mines faster, +' + (l * l + 1) + ' speed'],
  'minecraft:fortune': ['Ore Luck', 'minecraft:diamond', l => 'More from coal, diamonds and ores'], 'minecraft:protection': ['Armor', 'minecraft:shield', l => '-' + l * 4 + '% damage taken'],
  'minecraft:thorns': ['Spikes', 'minecraft:cactus', l => l * 15 + '% chance to hurt whoever hits you'], 'minecraft:projectile_protection': ['Ranged Armor', 'minecraft:arrow', l => '-' + l * 8 + '% damage from shots'],
  'minecraft:power': ['Damage', 'minecraft:iron_sword', l => '+' + (25 + l * 25) + '% damage'], 'minecraft:flame': ['Burn', 'minecraft:blaze_powder', l => 'Sets them on fire'], 'minecraft:punch': ['Knockback', 'minecraft:piston', l => 'Pushes them back']
}
// anvil island: everything worn, click to make it new again
function hRepairMenu(pl) {
  let inv = pl.inventory, worn = []
  for (let i = 0; i < 41 && worn.length < 27; i++) { let st = inv.getItem(i), left = hWearLeft(st); if (left < 0 && st.isDamageableItem()) left = 1 - st.getDamageValue() / st.getMaxDamage(); if (left >= 0 && left < 0.995) worn.push([i, left]) }
  if (!worn.length) { hBar(pl, 'Nothing needs repairing', 'gray'); return }
  hMenu(pl, '§fRepair   ' + hGold(pl) + ' emeralds', gui => {
    worn.forEach((w, k) => gui.slot(k % 9, Math.floor(k / 9), s => {
      let st = inv.getItem(w[0]), cost = Math.max(1, Math.ceil((1 - w[1]) * 8)), was = String(st.id)
      s.item = hIcon(st, hItemName(st), 'white', [['Condition ' + Math.floor(w[1] * 100) + '%', w[1] < 0.25 ? 'red' : 'yellow'], ['Full repair: ' + cost + ' emeralds', hGold(pl) >= cost ? 'green' : 'red']])
      s.leftClicked = e => {
        let now = inv.getItem(w[0]); if (String(now.id) != was || !hSpend(pl, cost)) return
        if (hWearLeft(now) >= 0) now.nbt.putInt('HobWear', 0); else now.setDamageValue(0)
        hSoundTo(pl, 'minecraft:block.anvil.use', 1.2); pl.closeMenu(); hBar(pl, hItemName(now) + ' is like new', 'green')
      }
    }))
  })
}
function hStation(pl, b) {
  let id = String(b.id)
  if (id == 'tacz:gun_smith_table' && !pl.isCreative() && !hGems(pl.server, pl)) { hBar(pl, 'Locked until you reach ' + global.HZONES[H_GEMS][0], 'red'); hSoundTo(pl, 'minecraft:block.chest.locked'); return true }
  if (id == 'horror:blood_altar') { hEnchantMenu(pl, null); return true }
  if (id == 'horror:ammo_crate') { if (pl.isCrouching()) return false; hCrateUse(pl, b); return true }
  if (id == 'horror:cage_lock') { hCageOpen(pl); return true }
  if (id == 'minecraft:anvil' && b.x == H_ANVIL[0] && b.y == H_ANVIL[1] + 1 && b.z == H_ANVIL[2]) { hRepairMenu(pl); return true }
  if (hSellBin(b)) { hSellMenu(pl); return true }
  return false
}
BlockEvents.rightClicked(event => { if (String(event.hand) == 'MAIN_HAND' && hStation(event.player, event.block)) event.cancel() })
// guns swallow right click for aiming, so the client reports it separately while one is held
NetworkEvents.dataReceived('hob_use', event => {
  let p = event.player, d = event.data, x = Number(d.getInt('x')), y = Number(d.getInt('y')), z = Number(d.getInt('z'))
  if (Math.abs(p.x - x) < 7 && Math.abs(p.y - y) < 7 && Math.abs(p.z - z) < 7) hStation(p, p.level.getBlock(x, y, z))
})

// ---------- ammo lives inside the gun: anything picked up, bought or won goes into a gun that takes it
function hStoreAmmo(pl) {
  let inv = pl.inventory, guns = [], ammo = []
  for (let i = 0; i < 41; i++) {
    let st = inv.getItem(i), id = String(st.id); if (st.isEmpty() || id.indexOf('tacz:') != 0) continue
    if (id == 'tacz:modern_kinetic_gun' && st.nbt) { if (!st.nbt.contains('DummyAmmo')) st.nbt.putInt('DummyAmmo', 0); if (st.nbt.contains('Enchantments')) hOldGun(st); let g = global.HGUNS[String(st.nbt.getString('GunId'))]; if (g) { guns.push([st, g.ammo, i == inv.selected]); if (!st.nbt.contains('display')) st.setHoverName(Text.of(H_RARE[g.tier][0] + ' ' + g.name).color(H_RARE[g.tier][1]).italic(false)) } }
    else if (st.nbt && (id == 'tacz:ammo' || id == 'tacz:ammo_box')) ammo.push([st, id == 'tacz:ammo' ? st.count : Number(st.nbt.getInt('AmmoCount')), String(st.nbt.getString('AmmoId'))])
  }
  ammo.forEach(a => {
    let fit = guns.filter(g => g[1] == a[2]); if (!fit.length || !a[1]) return
    // the one in hand first, otherwise whichever is running lowest
    let to = fit.find(g => g[2]) || fit.sort((x, y) => x[0].nbt.getInt('DummyAmmo') - y[0].nbt.getInt('DummyAmmo'))[0]
    to[0].nbt.putInt('DummyAmmo', to[0].nbt.getInt('DummyAmmo') + a[1]); a[0].setCount(0)
    hBar(pl, '+' + a[1] + ' rounds   ' + hItemName(to[0]), 'yellow')
  })
}
ServerEvents.tick(event => { if (hNow(event.server) % 5 == 0) event.server.players.forEach(p => { if (p.isAlive()) { hStoreAmmo(p); global.hFresh(p, HFRESH, String(p.uuid)) } }) })
let HFRESH = {}
PlayerEvents.loggedOut(event => { delete HFRESH[String(event.player.uuid)] })
// guns enchanted before upgrades had their own names keep what they had
let H_OLDUP = { 'minecraft:power': 'horror:damage', 'minecraft:flame': 'horror:burn', 'minecraft:punch': 'horror:knockback', 'minecraft:looting': 'horror:bounty' }
function hOldGun(st) {
  if (String(st.nbt.get('Enchantments')).indexOf('minecraft:') < 0) return
  let cur = hLevels(st), out = []; Object.keys(cur).forEach(k => out.push({ id: H_OLDUP[k] || k, lvl: NBT.s(cur[k]) })); st.nbt.put('Enchantments', NBT.toTag(out))
}

// ---------- gun wear and repair kits
function hWearLeft(st) { let g = String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt ? global.HGUNS[String(st.nbt.getString('GunId'))] : null; return g ? Math.max(0, 1 - st.nbt.getInt('HobWear') / global.hGunLife(g)) : -1 }
ItemEvents.rightClicked('horror:repair_kit', event => {
  let pl = event.player, inv = pl.inventory, best = -1, worst = 0.985, isGun = false
  for (let i = 0; i < inv.getContainerSize(); i++) {
    let st = inv.getItem(i), left = hWearLeft(st)
    if (left < 0 && st.isDamageableItem()) left = 1 - st.getDamageValue() / st.getMaxDamage()
    if (left >= 0 && left < worst) { worst = left; best = i }
  }
  let say = (t, c) => hCmd(event.server, 'title ' + pl.username + ' actionbar ' + JSON.stringify({ text: t, color: c }))
  if (best < 0) { say('Nothing needs repairing', 'gray'); return }
  let it = inv.getItem(best), now = Math.min(1, worst + 0.6)
  if (hWearLeft(it) >= 0) it.nbt.putInt('HobWear', Math.round((1 - now) * global.hGunLife(global.HGUNS[String(it.nbt.getString('GunId'))])))
  else it.setDamageValue(Math.round((1 - now) * it.getMaxDamage()))
  if (!pl.isCreative()) event.item.shrink(1)
  say('Repaired ' + (hWearLeft(it) >= 0 ? global.HGUNS[String(it.nbt.getString('GunId'))].name : hPretty(String(it.id))) + ' to ' + Math.round(now * 100) + '%', 'green')
  hCmd(event.server, 'execute as ' + pl.username + ' at @s run playsound minecraft:block.anvil.use player @a ~ ~ ~ 0.6 1.3')
})

// ---------- block drops go straight to whoever broke the block
BlockEvents.broken(event => {
  let pl = event.player
  if (!pl || pl.isCreative()) return
  HR.drops = (HR.drops || []).filter(d => d.t > hNow(event.server))
  HR.drops.push({ x: event.block.x + 0.5, y: event.block.y + 0.5, z: event.block.z + 0.5, p: pl, t: hNow(event.server) + 4 })
})
EntityEvents.spawned('minecraft:item', event => {
  let e = event.entity
  if (!HR.drops || !HR.drops.length) return
  let now = hNow(event.server), hit = HR.drops.find(d => d.t > now && Math.abs(d.x - e.x) < 1.3 && Math.abs(d.y - e.y) < 1.8 && Math.abs(d.z - e.z) < 1.3)
  if (!hit || !hit.p.isAlive()) return
  let st = e.getItem()
  hit.p.getInventory().add(st)
  if (st.isEmpty()) { event.cancel(); return }
  e.setPosition(hit.p.x, hit.p.y, hit.p.z); e.setDeltaMovement(new Vec3d(0, 0, 0))
})

// ---------- bottom right HUD: NIGHT FALLS IN 3:52 / DAY 1
function hHud(server, tod, active) {
  let c = global.HCFG, d = server.persistentData, dayLen = 24000 - (c.nightEnd - c.nightStart), left, frac, sec
  let night = tod >= c.nightStart && tod < c.nightEnd
  if (night) { frac = (tod - c.nightStart) / (c.nightEnd - c.nightStart); sec = Math.ceil((1 - frac) * c.nightSeconds) }
  else { frac = ((tod - c.nightEnd + 24000) % 24000) / dayLen; sec = Math.ceil((1 - frac) * c.daySeconds) }
  let mm = Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2), n = d.getInt('hob_night'), alive = HR.mobs.filter(m => !hHiding(m)).length + (HR.maw ? 1 : 0), w = 150
  let line = (night ? '§cDAWN IN §f' : '§6NIGHT FALLS IN §f') + mm + '   §7' + (night ? (hBlood(n) ? '§4BLOOD MOON' : 'NIGHT ' + n) : 'DAY ' + (n + 1))
  // right/bottom aligned, so offsets are negative
  server.players.forEach(p => {
    let wear = hWearLeft(p.mainHandItem), top = night ? '§c' + alive + ' ALIVE   ' : ''
    if (wear >= 0) { let hg = global.HGUNS[String(p.mainHandItem.nbt.getString('GunId'))]; if (hg) top += ['§f', '§a', '§b', '§d', '§6', '§c'][hg.tier] + '§l' + H_RARE[hg.tier][0].toUpperCase() + '§r   ' }
    if (wear >= 0) top += (wear < 0.2 ? '§c' : '§7') + 'CONDITION ' + Math.round(wear * 100) + '%'
    p.paint({
      hob_blood: { type: 'rectangle', x: 0, y: 0, w: '$screenW', h: '$screenH', color: night && hBlood(n) ? '#30C00000' : '#00000000', draw: 'ingame' },
      hob_bg: { type: 'rectangle', x: -6, y: -4, w: w + 4, h: 8, alignX: 'right', alignY: 'bottom', color: '#D0120408', draw: 'ingame' },
      hob_bar: { type: 'rectangle', x: -8 - Math.round(w * (1 - frac)), y: -6, w: Math.max(1, Math.round(w * frac)), h: 4, alignX: 'right', alignY: 'bottom', color: night ? '#FFB3202C' : '#FFFFC22E', draw: 'ingame' },
      hob_t1: { type: 'text', text: line, x: -6, y: -14, alignX: 'right', alignY: 'bottom', shadow: true, draw: 'ingame' },
      hob_t2: { type: 'text', text: top || ' ', x: -6, y: -48, alignX: 'right', alignY: 'bottom', shadow: true, draw: 'ingame' }
    })
  })
}

// ---------- flesh bridges from older versions, only cleaned up now
function hRifts(server) { let f = hGet(server, 'hob_rift'), out = []; for (let i = 0; i + 7 < f.length; i += 8) out.push(f.slice(i, i + 8)); return out }
function hRiftClear(server) {
  HR.build = []
  hRifts(server).forEach(r => {
    let ax = r[6], az = r[7], i = r[3] + 6, x1 = ax - Math.abs(r[5]) * 6, x2 = ax + Math.abs(r[5]) * 6, z1 = az - Math.abs(r[4]) * 6, z2 = az + Math.abs(r[4]) * 6
    if (r[4] != 0) { x1 = Math.min(ax, ax + r[4] * i); x2 = Math.max(ax, ax + r[4] * i) }
    if (r[5] != 0) { z1 = Math.min(az, az + r[5] * i); z2 = Math.max(az, az + r[5] * i) }
    hCmd(server, 'execute in minecraft:overworld run forceload add ' + x1 + ' ' + z1 + ' ' + x2 + ' ' + z2)
    hCmd(server, 'execute in minecraft:overworld run fill ' + x1 + ' ' + r[1] + ' ' + z1 + ' ' + x2 + ' ' + r[1] + ' ' + z2 + ' minecraft:air replace horror:rift_flesh')
    hCmd(server, 'execute in minecraft:overworld run forceload remove ' + x1 + ' ' + z1 + ' ' + x2 + ' ' + z2)
  })
  hPut(server, 'hob_rift', [])
}

// ---------- where monsters may appear: dark ground on an island or on anything players built. Light stops them
let $Layer = Java.loadClass('net.minecraft.world.level.LightLayer')
let H_DARK = [20, 64, -24], H_STALL = [20, 64, 17], H_ENCH = [0, 64, 0], H_ANVIL = [40, 64, 0], H_CAGE = [-26, 64, 0]
function hSolid(l, x, y, z) { return l.getBlock(x, y, z).blockState.isSolid() }
function hStand(l, x, y, z) { return hSolid(l, x, y - 1, z) && !hSolid(l, x, y, z) && !hSolid(l, x, y + 1, z) }
function hDarkSpot(server, tall, lit) {
  let l = server.overworld(), c = global.HCFG, prey = hPrey(server), done = Math.min(H_SLOTS.length, server.persistentData.getInt('hob_isles')), far = null, tries = 0, feet = prey.map(p => hFloor(l, p)).filter(q => q), gap = lit ? 7 : c.spawnGap, spots = [[H_DARK[0], H_DARK[1], H_DARK[2], 7], [H_DARK[0], H_DARK[1], H_DARK[2], 7]]
  for (let k = 0; k < done; k++) spots.push([20 + H_SLOTS[k][0], 62 + (k * 5) % 7, H_SLOTS[k][1], 6])
  prey.forEach(p => spots.push([Math.floor(p.x), Math.floor(p.y) - 1, Math.floor(p.z), 24]))
  spots = spots.filter(q => prey.some(p => Math.abs(p.x - q[0]) < 75 && Math.abs(p.z - q[2]) < 75))
  for (let t = 0; t < 160 && spots.length; t++) {
    let q = spots[Math.floor(Math.random() * spots.length)], x = q[0] + Math.round((Math.random() * 2 - 1) * q[3]), z = q[2] + Math.round((Math.random() * 2 - 1) * q[3])
    if (Math.abs(x - 54) < 9 && Math.abs(z - 24) < 9) continue
    for (let y = q[1] + 4; y > q[1] - 4; y--) {
      if (!hStand(l, x, y, z)) continue
      if ((!lit && l.getBrightness($Layer.BLOCK, new $Pos(x, y, z)) > c.spawnLight) || l.getBlock(x, y - 1, z).id == 'horror:rift_flesh') break
      if (tall && (hSolid(l, x, y + 2, z) || hSolid(l, x, y + 4, z))) break
      if (prey.some(p => (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) + (p.z - z) * (p.z - z) < gap * gap)) break
      if (hBuilders(server) || feet.some(q => hReach(l, [x, y, z], q))) return [x + 0.5, y, z + 0.5]
      if (!far) far = [x + 0.5, y, z + 0.5]
      if (++tries > (lit ? 40 : 8)) return far
      break
    }
  }
  return far
}
// can something walk from a to b? Greedy search over real ground
function hReach(l, a, b) {
  let open = [a], seen = {}, left = 500, key = q => q[0] + ',' + q[1] + ',' + q[2], far = q => Math.abs(q[0] - b[0]) + Math.abs(q[2] - b[2])
  seen[key(a)] = 1
  while (open.length && left-- > 0) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (far(open[i]) < far(open[bi])) bi = i
    let q = open.splice(bi, 1)[0]
    if (far(q) <= 2 && Math.abs(q[1] - b[1]) < 4) return true
    ;[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(v => { for (let dy = 1; dy >= -3; dy--) { let w = [q[0] + v[0], q[1] + dy, q[2] + v[1]]; if (!hStand(l, w[0], w[1], w[2])) continue; if (!seen[key(w)]) { seen[key(w)] = 1; open.push(w) } break } })
  }
  return false
}
function hFloor(l, e) { let x = Math.floor(e.x), z = Math.floor(e.z); for (let y = Math.floor(e.y + 0.2); y > e.y - 5; y--) if (hSolid(l, x, y - 1, z)) return [x, y, z]; return null }
function hBuilders(server) { let n = server.persistentData.getInt('hob_night'), c = global.HCFG; return n >= c.bridgeFirst && hRng(n * 131 + 17)() < c.bridgeChance }
// stranded monsters lay their own path. A block only goes down while one of them stands at the end of it
function hBridge(server) {
  let l = server.overworld(), c = global.HCFG, B = HR.bridge, walkers = HR.mobs.filter(m => m.isAlive() && !hHiding(m) && m.y > c.anchor[1] - 10)
  if (!walkers.length) { HR.bridge = null; return }
  if (!B) {
    if (hNow(server) % 40 || !hBuilders(server)) return
    let m = walkers[Math.floor(Math.random() * walkers.length)], prey = hPrey(server)
    if (hNow(server) - (HR.born[String(m.uuid)] || 0) < c.bridgeWait * 20 || !prey.length) return
    prey.sort((p, q) => p.distanceToSqr(m) - q.distanceToSqr(m))
    let a = hFloor(l, m), b = hFloor(l, prey[0])
    if (!a || !b || hReach(l, a, b)) return
    let x = a[0], z = a[2], dx = b[0] - x, dz = b[2] - z, n = Math.abs(dx) + Math.abs(dz), cells = []
    for (let i = 1; i < n; i++) {
      if (Math.abs(b[0] - x) * Math.abs(dz) > Math.abs(b[2] - z) * Math.abs(dx) || z == b[2]) x += dx > 0 ? 1 : -1; else z += dz > 0 ? 1 : -1
      cells.push([x, Math.round(a[1] - 1 + (b[1] - a[1]) * i / n), z])
    }
    HR.bridge = { cells: cells, i: 0, at: a, idle: 0 }
    return
  }
  if (hNow(server) % 10) return
  while (B.i < B.cells.length && hSolid(l, B.cells[B.i][0], B.cells[B.i][1], B.cells[B.i][2])) { let q = B.cells[B.i]; B.at = [q[0], q[1] + 1, q[2]]; B.i++ }
  if (B.i >= B.cells.length) { HR.bridge = null; return }
  let best = null, bd = 1e9
  walkers.forEach(m => { let q = (m.x - B.at[0] - 0.5) * (m.x - B.at[0] - 0.5) + (m.z - B.at[2] - 0.5) * (m.z - B.at[2] - 0.5); if (q < bd) { bd = q; best = m } })
  if (bd > 14) { B.idle++; if (best instanceof $MobC) best.getNavigation().moveTo(B.at[0] + 0.5, B.at[1], B.at[2] + 0.5, 1); if (B.idle > 30) HR.bridge = null; return }
  B.idle = 0
  let q = B.cells[B.i]
  l.getBlock(q[0], q[1], q[2]).set('horror:rift_flesh'); let laid = q.slice()
  // giants need three blocks to walk on
  if (walkers.some(m => m.getBbWidth() > 1)) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(v => { let b = l.getBlock(q[0] + v[0], q[1], q[2] + v[1]); if (b.id == 'minecraft:air') { b.set('horror:rift_flesh'); laid.push(q[0] + v[0], q[1], q[2] + v[1]) } })
  hPut(server, 'hob_flesh', hGet(server, 'hob_flesh').concat(laid))
  hCmd(server, 'execute in minecraft:overworld run playsound minecraft:block.sculk.place hostile @a ' + q.join(' ') + ' 1.5 0.6')
}
// their own pathfinding walks them off ledges. Put them back unless a player knocked them off
function hLedge(server) {
  let l = server.overworld(), now = hNow(server)
  HR.mobs.forEach(m => {
    let id = String(m.uuid), safe = HR.safe[id]
    if (m.hurtTime > 0) HR.hit[id] = now
    if (m.onGround() && hSolid(l, Math.floor(m.x), Math.floor(m.y - 0.2), Math.floor(m.z))) HR.safe[id] = [m.x, m.y, m.z]
    else if (safe && m.y < safe[1] - 1.6 && now - (HR.hit[id] || -99) > 50 && !hFloor(l, m)) { m.setPosition(safe[0], safe[1], safe[2]); m.setDeltaMovement(new Vec3d(0, 0, 0)); m.fallDistance = 0; m.getNavigation().stop() }
  })
}
function hFleshClear(server) {
  let f = hGet(server, 'hob_flesh'), l = server.overworld(); HR.bridge = null
  for (let i = 0; i + 2 < f.length; i += 3) { let b = l.getBlock(f[i], f[i + 1], f[i + 2]); if (b.id == 'horror:rift_flesh') b.set('minecraft:air') }
  hPut(server, 'hob_flesh', [])
}

// ---------- spawning
function hSetAttr(ent, id, v) { if (ent.getAttributes().hasAttribute(id)) ent.getAttribute(id).setBaseValue(v) }
let $Attr = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
function hCount(server) { return Math.max(1, server.players.filter(p => !p.isSpectator()).length) }
// 1 for one player, 1.6 for two, 2.2 for three
function hCrowd(server) { return 1 + (hCount(server) - 1) * global.HCFG.perPlayer }
function hBossMul(server) { return 1 + (hCount(server) - 1) * global.HCFG.bossPerPlayer }
// health grows with the night, faster after night 10, and with the furthest zone anyone reached
function hGrow(server, n) { return (1 + (Math.min(n, 10) - 1) * 0.05 + Math.max(0, n - 10) * 0.09) * (1 + 0.08 * server.persistentData.getInt('hob_top')) * (hBlood(n) ? 1.25 : 1) }
function hHit(n) { return 1 + Math.min(1, Math.max(0, n - 6) * 0.04) }
// the game stops at 1024 health, anything above that becomes thicker skin (see hTank in startup_scripts/horror.js)
function hTough(ent, hp) { hp = Math.max(1, Math.round(hp)); hSetAttr(ent, $Attr.MAX_HEALTH, Math.min(1024, hp)); ent.setHealth(ent.getMaxHealth()); if (hp > 1024) ent.persistentData.putFloat('hob_tank', hp / 1024) }
function hSpawn(server, def, n, giant, at) {
  let l = server.overworld(), s = at || hDarkSpot(server, giant, Math.random() < global.HCFG.litShare), ent = s ? l.createEntity(def[0]) : null
  if (!ent) return false
  ent.setPosition(s[0], s[1], s[2])
  ent.addTag('hob_night'); if (giant) ent.addTag('hob_giant')
  hTough(ent, def[1] * hGrow(server, n) * (giant ? hBossMul(server) : 1))
  hSetAttr(ent, $Attr.ATTACK_DAMAGE, Math.min(def[2], 5 + n) * hHit(n))
  hSetAttr(ent, $Attr.FOLLOW_RANGE, 64)
  // the cast gets its speed in hCastTick
  if (!global.HCAST.some(q => q[0] == def[0])) hSetAttr(ent, $Attr.MOVEMENT_SPEED, Math.min(0.4, ent.getAttributeBaseValue($Attr.MOVEMENT_SPEED) * global.HCFG.speed))
  else if (!giant && Math.random() < global.HCFG.sneakShare) ent.addTag('hob_sneak')
  ent.setPersistenceRequired()
  ent.spawn()
  HR.mobs.push(ent)
  HR.home[String(ent.uuid)] = s; HR.born[String(ent.uuid)] = hNow(server); HR.falls[String(ent.uuid)] = giant ? 99 : 2
  return ent
}
// draws from a shuffled bag, so nothing comes back until everything else had its turn
function hNextMob(n) {
  if (!HR.bag || !HR.bag.length || HR.bagN != n) {
    let tiers = n < 3 ? [0] : n < 6 ? [0, 1] : n < 10 ? [1] : [1, 2], extra = [], cast = global.HCAST.filter(m => m[3] <= n && m[1] < 200)
    tiers.forEach(t => global.HPOOL[t].forEach(m => extra.push(m)))
    extra.sort(() => Math.random() - 0.5); HR.bag = cast.concat(cast, extra.slice(0, 2)).sort(() => Math.random() - 0.5); HR.bagN = n
    for (let k = 1; k < HR.bag.length; k++) if (HR.bag[k][0] == HR.bag[k - 1][0]) { let w = HR.bag.splice(k, 1)[0]; HR.bag.unshift(w) }
  }
  return HR.bag.pop()
}
// is it in view of this player?
function hSeen(p, e) {
  let eye = p.getEyePosition(), dx = e.x - eye.x(), dy = e.y + e.getBbHeight() * 0.6 - eye.y(), dz = e.z - eye.z(), len = Math.max(0.1, Math.sqrt(dx * dx + dy * dy + dz * dz)), v = p.getLookAngle()
  return (dx * v.x() + dy * v.y() + dz * v.z()) / len > 0.65 && p.hasLineOfSight(e)
}
// the cast has no brain of its own: walk to the nearest player and swing
function hCastTick(server) {
  if (hNow(server) % 4) return
  let prey = hPrey(server), now = hNow(server)
  HR.mobs.forEach(m => {
    let c = global.HCAST.find(q => q[0] == hKind(m)); if (!c || !prey.length || !m.isAlive()) return
    let p = prey[0], bd = 1e9; prey.forEach(q => { let d = q.distanceToSqr(m); if (d < bd) { bd = d; p = q } })
    let id = String(m.uuid), d = Math.sqrt((p.x - m.x) * (p.x - m.x) + (p.z - m.z) * (p.z - m.z)), low = p.y > m.y - 2.5 && p.y < m.y + m.getBbHeight() + 1, next = HR.swing[id] || 0
    // a stalker that got hurt stops pretending
    let sneak = m.getTags().contains('hob_sneak'); if (sneak && m.getHealth() < m.getMaxHealth()) { m.removeTag('hob_sneak'); sneak = false }
    let pace = global.HCFG.speed * (!sneak || d < 4 ? 1 : prey.some(q => hSeen(q, m)) ? 0.5 : 1.35)
    if (d > c[5] * 0.7) m.getNavigation().moveTo(p, pace * c[4] * (1 + Math.min(0.2, Math.max(0, server.persistentData.getInt('hob_night') - 8) * 0.02))); else m.getNavigation().stop()
    if (d < c[5] + 2) m.getLookControl().setLookAt(p.x, p.y + 1.5, p.z)
    m.setSprinting(d < c[5] + 0.8 && low)
    if (d < c[5] && low && now >= next && m.hasLineOfSight(p)) {
      HR.swing[id] = now + c[6] * 20
      p.attack(server.overworld().damageSources().mobAttack(m), Math.min(m.getAttributeBaseValue($Attr.ATTACK_DAMAGE), 20))
      if (c[0] == 'horror:grinner') { p.potionEffects.add('minecraft:slowness', 40, 2); if (Math.random() < 0.3) hScare(p, 'grinner') }
    }
    hSmash(server, m, p, c, d, low)
    if (!sneak && Math.random() < 0.004) hCmd(server, 'execute at ' + m.uuid + ' run playsound ' + c[7] + ' hostile @a ~ ~ ~ 1.6 0.6')
  })
}
// something in the distance every now and then, whether or not anything is there
let H_SPOOKS = [['minecraft:ambient.cave', 1, 0.8], ['minecraft:entity.warden.heartbeat', 1, 0.8], ['minecraft:block.wooden_door.open', 0.7, 0.5], ['minecraft:entity.ghast.ambient', 0.5, 0.5], ['minecraft:entity.phantom.ambient', 0.5, 0.5], ['minecraft:block.chain.step', 1, 0.6], ['minecraft:ambient.soul_sand_valley.mood', 1, 0.8], ['minecraft:entity.enderman.stare', 0.25, 0.5], ['minecraft:block.gravel.step', 1, 0.7]]
function hSpook(server, night) {
  let now = hNow(server)
  if (HR.spook === undefined || HR.spook > now + 12000) HR.spook = now + 1200
  if (now < HR.spook) return
  HR.spook = now + Math.floor((night ? 1200 : 4800) + Math.random() * (night ? 2400 : 6000))
  let q = H_SPOOKS[Math.floor(Math.random() * H_SPOOKS.length)], r = Math.random() * 6.28
  hCmd(server, 'execute as @a at @s run playsound ' + q[0] + ' ambient @s ~' + (Math.cos(r) * 9).toFixed(1) + ' ~1 ~' + (Math.sin(r) * 9).toFixed(1) + ' ' + q[1] + ' ' + q[2])
}
function hWave(server, n, i) {
  let c = global.HCFG, r = hRoster(server, n), blood = hBlood(n), blocked = 0, crowd = hCrowd(server)
  let count = Math.max(1, Math.round((blood ? 1.5 : 1) * crowd * Math.min(c.maxPerWave + Math.max(0, n - 18) * 0.25, 1 + (n - 1) * c.mobsPerNight))), cap = Math.min(c.maxAliveEver, Math.round(Math.min(c.aliveCap, c.maxAlive + (n - 1) * c.aliveGrowth) * crowd))
  // alone, the first two nights skip every other wave
  if (n < 3 && i % 2 && hCount(server) < 2) return
  for (let k = 0; k < count; k++) if (HR.mobs.length < cap && !hSpawn(server, hNextMob(n), n, false)) blocked++
  if (r.giant && (i == 2 || (i == 3 && blood && n >= 10))) hGiant(server, r.giant, n)
  if (i == 1 && r.maw) hBoss(server, 'THE MAW', 'Look up.', () => { hMawSpawn(server, n); return HR.maw })
  if (n > 1 && !HR.skin && Math.random() < 0.3) hSkinwalker(server, n)
  if (blocked == count) hCmd(server, 'title @a actionbar ' + JSON.stringify({ text: 'The light keeps them away', color: 'yellow' }))
}

// ---------- boss entrance: black bars, everything freezes, a heartbeat that speeds up, then it is there. Six seconds
// the client half is hBossDraw in startup_scripts/horror.js
let H_BOSS = { rise: 72, end: 122, beats: [1, 22, 38, 50, 59, 66] }
function hBoss(server, name, sub, spawn) {
  if (HR.intro) return false
  HR.intro = { t: 0, name: name, spawn: spawn }; global.HHOLD = true
  hCmd(server, 'stopsound @a ambient')
  server.players.forEach(p => p.sendData('hob_boss', { name: name, sub: sub, rise: H_BOSS.rise, end: H_BOSS.end }))
  return true
}
function hBossTick(server) {
  let q = HR.intro; if (!q) { global.HHOLD = false; return }
  q.t++; global.HHOLD = true
  if (H_BOSS.beats.indexOf(q.t) >= 0) hSound(server, 'minecraft:entity.warden.heartbeat', 2, 0.6 + q.t * 0.006)
  if (q.t == H_BOSS.rise) {
    let e = q.spawn()
    if (!e) { HR.intro = null; global.HHOLD = false; return }
    hSound(server, 'minecraft:entity.lightning_bolt.thunder', 1, 0.6); hSound(server, 'minecraft:entity.ender_dragon.growl', 1, 0.5)
    hCmd(server, 'execute at ' + e.uuid + ' run particle minecraft:large_smoke ~ ~2 ~ 1.5 2.5 1.5 0.06 160'); hCmd(server, 'execute at ' + e.uuid + ' run particle minecraft:sculk_soul ~ ~1 ~ 1.5 1.5 1.5 0.08 40')
  }
  if (q.t >= H_BOSS.end) { HR.intro = null; global.HHOLD = false }
}
function hGiant(server, def, n) {
  // look for a place first, so the entrance never ends with nothing
  let at = hDarkSpot(server, true); if (!at) return false
  return hBoss(server, hPretty(def[0]).toUpperCase(), n >= 15 ? 'And it did not come alone.' : 'It is bigger than your island.', () => { let e = hSpawn(server, def, n, true, at); if (n >= 15) hSpawn(server, global.HGIANTS[Math.floor(Math.random() * global.HGIANTS.length)], n, true); return e })
}
ServerEvents.unloaded(event => { global.HHOLD = false })

// ---------- skinwalker: looks exactly like you or a friend, name tag and all. Stands and stares, walks up, then drops the act
function hHiding(m) { return m.getTags().contains('hob_hiding') }
function hSkinwalker(server, n, at) {
  let all = server.players.filter(p => !p.isSpectator()); if (!all.length) return null
  let who = all[Math.floor(Math.random() * all.length)], e = hSpawn(server, ['horror:skinwalker', 45, 6], n, false, at)
  if (!e) return null
  e.setCustomName(Text.of(who.username)); e.setCustomNameVisible(true); e.addTag('hob_hiding'); e.addTag('hob_skin')
  HR.skin = e; HR.skinT = 0; hRebSkin(server, who, e)
  return e
}
function hReveal(server, e) {
  if (!hHiding(e)) return
  e.removeTag('hob_hiding'); e.setSprinting(true); e.setCustomNameVisible(false); HR.skinT = 0
  hPrey(server).forEach(p => { if (p.distanceToEntity(e) < 7) hScare(p, 'faces') })
  hCmd(server, 'execute at ' + e.uuid + ' run playsound minecraft:entity.warden.roar hostile @a ~ ~ ~ 1.5 1.7')
  hCmd(server, 'execute at ' + e.uuid + ' run particle minecraft:sculk_soul ~ ~1 ~ 0.3 0.6 0.3 0.05 25')
}
function hSkinTick(server) {
  let e = HR.skin; if (!e) return
  if (!e.isAlive() || e.isRemoved()) { HR.skin = null; return }
  if (hNow(server) % 4) return
  let prey = hPrey(server); if (!prey.length) return
  prey.sort((p, q) => p.distanceToSqr(e) - q.distanceToSqr(e))
  let p = prey[0], d = p.distanceToEntity(e), nav = e.getNavigation(), yaw = Math.atan2(-(p.x - e.x), p.z - e.z) * 180 / Math.PI
  HR.skinT += 4
  if (hHiding(e)) {
    // only moves while nobody has it in view
    let eye = p.getEyePosition(), dx = e.x - eye.x(), dy = e.y + 1 - eye.y(), dz = e.z - eye.z(), len = Math.max(0.1, Math.sqrt(dx * dx + dy * dy + dz * dz)), v = p.getLookAngle(), seen = (dx * v.x() + dy * v.y() + dz * v.z()) / len > 0.75
    if (seen || d < 6) { nav.stop(); e.setPositionAndRotation(e.x, e.y, e.z, yaw, 0); e.setYBodyRot(yaw); e.setYHeadRot(yaw) } else nav.moveTo(p, 1)
    if (d < 4.5 || e.getHealth() < e.getMaxHealth() || HR.skinT > 1200) hReveal(server, e)
    return
  }
  nav.moveTo(p, 1.55)
  if (d < 2 && HR.skinT >= 20) { HR.skinT = 0; e.swing('main_hand'); p.attack(server.overworld().damageSources().mobAttack(e), e.getAttributeBaseValue($Attr.ATTACK_DAMAGE)) }
}

// ---------- The Maw
function hMawSpawn(server, n) {
  let l = server.overworld(), isl = hIslands(server), a = isl.length ? isl[0][0] : global.HCFG.anchor, e = l.createEntity('horror:maw')
  e.setPosition(a[0] + 0.5, a[1] - 20, a[2] + 30)
  e.addTag('hob_night'); e.addTag('hob_maw')
  e.setNoGravity(true); e.setNoAi(true); e.setPersistenceRequired()
  hTough(e, 400 * hGrow(server, n) * hBossMul(server)); e.spawn()
  HR.maw = e; HR.mawT = 0
  hCmd(server, 'bossbar add horror:maw {"text":"THE MAW","color":"dark_red","bold":true}')
  hCmd(server, 'bossbar set horror:maw color red'); hCmd(server, 'bossbar set horror:maw style notched_10')
}
function hMawMove(e, x, y, z, look) {
  let yaw = Math.atan2(-(look[0] - x), look[2] - z) * 180 / Math.PI
  e.setPositionAndRotation(x, y, z, yaw, 0); e.setYBodyRot(yaw); e.setYHeadRot(yaw)
}
function hMawTick(server) {
  let e = HR.maw
  if (!e) return
  if (!e.isAlive()) { HR.maw = null; hCmd(server, 'bossbar remove horror:maw'); return }
  let prey = hPrey(server), a = global.HCFG.anchor, t = HR.mawT++ % 200, o = HR.mawT * 0.012
  let tp = prey.length ? prey[Math.floor(HR.mawT / 200) % prey.length] : null
  let look = tp ? [tp.x, tp.y, tp.z] : [a[0], a[1], a[2]]
  let hx = look[0] + Math.cos(o) * 22, hy = look[1] + 2 + Math.sin(HR.mawT * 0.04) * 2, hz = look[2] + Math.sin(o) * 22
  if (t < 130 || !tp) { e.setSprinting(false); hMawMove(e, e.x + (hx - e.x) * 0.06, e.y + (hy - e.y) * 0.06, e.z + (hz - e.z) * 0.06, look) }
  else if (t == 130) { HR.mawFrom = [e.x, e.y, e.z]; e.setSprinting(true); hSound(server, 'minecraft:entity.ravager.roar', 1, 0.5); hCmd(server, 'title ' + tp.username + ' actionbar {"text":"IT SEES YOU. MOVE!","color":"red","bold":true}') }
  else if (t < 155) { HR.mawTo = [tp.x, tp.y - 3, tp.z]; hMawMove(e, e.x, e.y, e.z, look) }
  else if (t <= 170) {
    let k = (t - 155) / 15, f = HR.mawFrom, g = HR.mawTo || look
    hMawMove(e, f[0] + (g[0] - f[0]) * k * 0.9, f[1] + (g[1] - f[1]) * k, f[2] + (g[2] - f[2]) * k * 0.9, g)
    if (t == 168) prey.forEach(p => {
      let dx = p.x - e.x, dy = p.y - (e.y + 3), dz = p.z - e.z
      if (dx * dx + dy * dy + dz * dz < 36) { p.attack(server.overworld().damageSources().mobAttack(e), 9 * hHit(server.persistentData.getInt('hob_night'))) }
    })
  } else if (t == 190) e.setSprinting(false)
  if (HR.mawT % 10 == 0) { hCmd(server, 'bossbar set horror:maw max ' + Math.round(e.getMaxHealth())); hCmd(server, 'bossbar set horror:maw value ' + Math.round(e.getHealth())); hCmd(server, 'bossbar set horror:maw players @a') }
}

// ---------- arms dealer
function hDealerNear(server, a) { let hit = false; server.overworld().getEntities().forEach(e => { if (e.getTags().contains('hob_dealer') && Math.abs(e.x - a[0]) < 12 && Math.abs(e.z - a[2]) < 12) hit = true }); return hit }
function hDealer(server, n, a, who) {
  hStall(server); hSellSign(server)
  let spot = [H_STALL[0], H_STALL[1] + 1, H_STALL[2] + 1]
  hCmd(server, 'execute in minecraft:overworld run summon minecraft:wandering_trader ' + (spot[0] + 0.5) + ' ' + spot[1] + ' ' + (spot[2] + 0.5) + ' {Tags:["hob_dealer"],NoAI:1b,Invulnerable:1b,PersistenceRequired:1b,DespawnDelay:0,Rotation:[180f,0f],CustomName:\'{"text":"The Trader","color":"gold"}\',CustomNameVisible:1b}')
}
function hDealerGone(server) {
  hShopClose(server)
  hCmd(server, 'execute as @e[type=minecraft:wandering_trader,tag=hob_dealer] at @s run particle minecraft:poof ~ ~1 ~ 0.3 0.6 0.3 0.02 20')
  server.overworld().getEntities().forEach(e => { if (e.getTags().contains('hob_dealer')) e.discard() })
  let p = hGet(server, 'hob_dealer')
  for (let i = 0; i + 2 < p.length; i += 3) { let b = server.overworld().getBlock(p[i], p[i + 1], p[i + 2]); if (b.id == 'horror:rift_flesh') b.set('minecraft:air') }
  hPut(server, 'hob_dealer', [])
}

// ---------- night cycle
function hStartNight(server) {
  let d = server.persistentData, n = d.getInt('hob_night') + 1
  d.putInt('hob_night', n); d.putBoolean('hob_active', true); d.putInt('hob_wave', 0)
  HR.mobs = HR.mobs.filter(m => m.isAlive() && !m.isRemoved()); HR.skin = null; HR.wave = 0
  HR.home = {}; HR.born = {}; HR.falls = {}; HR.safe = {}; HR.hit = {}; hDealerGone(server); hFleshClear(server)
  if (hBlood(n)) hTitle(server, 'BLOOD MOON', 'dark_red', 'More of them. Stronger. Double emeralds.'); else hTitle(server, 'NIGHT ' + n, 'dark_red', n < 3 ? 'Light keeps most of them away.' : 'They are coming.')
  hSound(server, 'minecraft:ambient.cave', 1, 0.5); hSound(server, 'minecraft:entity.wither.spawn', 0.4, 0.5)
}
function hEndNight(server, survived) {
  let d = server.persistentData, n = d.getInt('hob_night')
  d.putBoolean('hob_active', false)
  hCmd(server, 'execute as @e[tag=hob_night] at @s run particle minecraft:large_smoke ~ ~1 ~ 0.4 0.8 0.4 0.02 20')
  server.overworld().getEntities().forEach(e => { if (e.getTags().contains('hob_night')) e.discard() })
  HR.mobs = []; HR.skin = null; HR.maw = null; HR.bossBar = false; HR.intro = null; global.HHOLD = false
  hCmd(server, 'bossbar remove horror:boss')
  hCmd(server, 'bossbar remove horror:maw')
  hRiftClear(server); hFleshClear(server)
  if (!survived) return
  let pay = (3 + Math.min(12, n)) * (hBlood(n) ? 2 : 1)
  hPlayers(server).forEach(p => {
    let s = hNum(p, 'nights') + 1
    hSetNum(p, 'nights', s); p.give(Item.of('minecraft:emerald', pay))
    if (s >= 1) hBadge(p, 'o1')
    if (s >= 5) hBadge(p, 'o2')
  })
  hCageLock(server)
  hTitle(server, 'YOU SURVIVED', 'green', 'Night ' + n + ' is over. +' + pay + ' emeralds')
  hSound(server, 'minecraft:ui.toast.challenge_complete', 0.6, 1)
  hIslands(server).forEach(o => hDealer(server, n, o[0], o[1]))
  hSay(server, 'The Trader is at the stall until dusk.', 'gold')
  server.scheduleInTicks(90, () => hIsle(server, n))
}

// the vanilla clock runs 20 min a day. Push it to daySeconds/nightSeconds, and hold it still on an empty server
function hClock(server) {
  let c = global.HCFG, l = server.overworld(), now = Number(l.getDayTime()), tod = now % 24000, span = c.nightEnd - c.nightStart
  if (!server.players.length) { if (HR.held == null) HR.held = now; l.setDayTime(HR.held); return }
  HR.held = null
  let rate = tod >= c.nightStart && tod < c.nightEnd ? span / (c.nightSeconds * 20) : (24000 - span) / (c.daySeconds * 20)
  HR.frac = (HR.frac || 0) + rate - 1
  let add = Math.floor(HR.frac)
  if (add != 0) { HR.frac -= add; l.setDayTime(now + add) }
}

ServerEvents.tick(event => {
  let server = event.server, d = server.persistentData
  if (!d.getBoolean('hob_init')) {
    d.putBoolean('hob_init', true)
    hCmd(server, 'setworldspawn 20 65 0')
    hFarm(server)
    ;['keepInventory true', 'announceAdvancements false', 'doInsomnia false', 'doTraderSpawning false', 'doPatrolSpawning false', 'mobGriefing false', 'playersSleepingPercentage 101', 'spawnRadius 0'].forEach(g => hCmd(server, 'gamerule ' + g))
  }
  hPause(server); hClock(server)
  if (hEmpty(server)) return
  if (HR.mobs.length && hNow(server) % 10 == 0) HR.mobs = HR.mobs.filter(m => m.isAlive() && !m.isRemoved())
  hBossTick(server)
  if (!HR.intro) { if (HR.mobs.length) { hCastTick(server); hBridge(server); if (hNow(server) % 2 == 0) hLedge(server) } hSkinTick(server) }
  if (!HR.intro || HR.maw) hMawTick(server)
  if (hNow(server) % 20 != 0) return
  let c = global.HCFG, l = server.overworld(), tod = Number(l.getDayTime() % 24000), night = tod >= c.nightStart && tod < c.nightEnd, active = d.getBoolean('hob_active'), players = hPlayers(server)
  if (server.players.length) { hHud(server, tod, active); if (hNow(server) % 100 == 0) hZoneBar(server) }
  players.forEach(p => {
    // islands are tiny, so hits push half as far, and the void does not take ten seconds
    let kb = p.getAttribute($Attr.KNOCKBACK_RESISTANCE); if (kb.getBaseValue() < 0.5) kb.setBaseValue(0.5)
    if (p.y < 10 && !p.isCreative() && !p.isSpectator()) hCmd(server, 'damage ' + p.username + ' 1000 minecraft:out_of_world')
  })
  hSpook(server, active)
  if (!active) {
    if (night && players.length) hStartNight(server)
    else if (tod >= 11600 && tod < 12990 && !HR.warned && players.length) { HR.warned = true; hTitle(server, 'DUSK', 'gold', 'Thirty seconds. Load up.'); hSound(server, 'minecraft:block.bell.use', 1, 0.5) }
    else if (tod < 11000) HR.warned = false
    return
  }
  if (!players.length) return
  if (!night) { hEndNight(server, true); return }
  let n = d.getInt('hob_night'), w = d.getInt('hob_wave')
  if (!HR.mobs.length && !HR.maw) l.getEntities().forEach(e => { if (e.getTags().contains('hob_maw')) HR.maw = e; else if (e.getTags().contains('hob_night')) HR.mobs.push(e) })
  // only the latest due wave fires, so /time set never dumps five waves at once
  let due = 0; c.waveTimes.forEach(t => { if (tod >= t) due++ })
  if (due > w) { d.putInt('hob_wave', due); hWave(server, n, due - 1) }
  HR.mobs = HR.mobs.filter(m => m.isAlive() && !m.isRemoved())
  // boss bar for giants
  let bosses = HR.mobs.filter(m => m.getTags().contains('hob_giant')), hp = 0, mx = 0
  bosses.forEach(m => { hp += m.getHealth(); mx += m.getMaxHealth() })
  if (bosses.length) {
    hCmd(server, 'bossbar add horror:boss {"text":""}'); hCmd(server, 'bossbar set horror:boss name ' + JSON.stringify({ text: hPretty(hKind(bosses[0])).toUpperCase() + (bosses.length > 1 ? ' x' + bosses.length : ''), color: 'red', bold: true }))
    hCmd(server, 'bossbar set horror:boss color red'); hCmd(server, 'bossbar set horror:boss max ' + Math.ceil(mx)); hCmd(server, 'bossbar set horror:boss value ' + Math.ceil(hp)); hCmd(server, 'bossbar set horror:boss players @a'); HR.bossBar = true
  } else if (HR.bossBar) { HR.bossBar = false; hCmd(server, 'bossbar remove horror:boss') }
  let prey = hPrey(server)
  HR.mobs.forEach(m => {
    let low = m.y < c.anchor[1] - 12, s = low && HR.falls[String(m.uuid)]-- > 0 ? HR.home[String(m.uuid)] : null
    if (low && hCredit(m)) { hReward(server, m, hCredit(m)); m.discard(); return }
    if (low && !s) { m.discard(); return }
    if (s) { m.setPosition(s[0], s[1], s[2]); m.setDeltaMovement(new Vec3d(0, 0, 0)); m.fallDistance = 0 }
    if (prey.length && m instanceof $MobC && (!m.getTarget() || !m.getTarget().isAlive())) {
      let best = null, bd = 1e9; prey.forEach(p => { let q = p.distanceToSqr(m); if (q < bd) { bd = q; best = p } })
      m.setTarget(best)
    }
  })
})

// nights are paced by the waves above, so vanilla never adds its own monsters (or animals) to the void
EntityEvents.checkSpawn(event => { if (String(event.type) == 'NATURAL' && String(event.level.dimension) == 'minecraft:overworld') event.cancel() })
// no zombies, creepers and so on in the overworld, wherever they come from. Also clears out any an older save still has
let $Enemy = Java.loadClass('net.minecraft.world.entity.monster.Enemy')
EntityEvents.spawned(event => { let e = event.entity; if (e instanceof $Enemy && String(e.type).split(':')[0] == 'minecraft' && String(event.level.dimension) == 'minecraft:overworld') event.cancel() })
// the roster is the only source of horror mobs: block their own natural spawns
EntityEvents.spawned(event => {
  let e = event.entity
  if (!(e instanceof $MobC)) return
  if (H_NS.indexOf(hKind(e).split(':')[0]) >= 0 && !e.getTags().contains('hob_night')) event.cancel()
})

// whoever hit it last in the past five seconds, so knocking one into the void counts too
function hCredit(e) { let c = e.getKillCredit(); return c && c.isPlayer() ? c : null }
// emeralds burst out where it died. Over the void they would be lost, so they go straight to the killer
function hDropEm(e, k, n) {
  let l = e.level, x = Math.floor(e.x), z = Math.floor(e.z), ground = false
  for (let y = Math.floor(e.y); y > e.y - 40 && !ground; y--) if (hSolid(l, x, y, z)) ground = true
  if (!ground || String(l.dimension) != 'minecraft:overworld') { k.give(Item.of('minecraft:emerald', n)); return }
  let piles = Math.min(n, 5)
  for (let i = 0; i < piles; i++) {
    let c = Math.floor(n / piles) + (i < n % piles ? 1 : 0), it = l.createEntity('minecraft:item'), a = Math.random() * Math.PI * 2
    it.setItem(Item.of('minecraft:emerald', c)); it.setPosition(e.x, e.y + 0.6, e.z); it.setMotion(Math.cos(a) * 0.12, 0.28, Math.sin(a) * 0.12); it.setPickUpDelay(8); it.spawn()
  }
}
function hReward(server, e, k) {
  if (!k || e.getTags().contains('hob_paid')) return
  e.addTag('hob_paid')
  let n = server.persistentData.getInt('hob_night'), kills = hNum(k, 'kills') + 1, got = []
  hSetNum(k, 'kills', kills)
  if (kills == 50) hBadge(k, 'r2')
  if (e.getTags().contains('hob_giant')) { hDropEm(e, k, 15); hGiveGun(k, hPickGun(Math.min(4, hTierOf(k) + 1), k)); if (Math.random() < 0.5) k.give('horror:cage_key'); return }
  let em = (2 + Math.floor(Math.random() * 3) + Math.min(4, Math.floor(n / 3))) * (hBlood(n) ? 2 : 1), held = k.mainHandItem, luck = Math.max(held.getEnchantmentLevel('horror:bounty'), held.getEnchantmentLevel('minecraft:looting'))
  if (luck > 0) { let x = em * (1 + 0.35 * luck); em = Math.floor(x) + (Math.random() < x % 1 ? 1 : 0) }
  if (hReb(k)) { let x = em * (1 + H_REB.em * hReb(k)); em = Math.floor(x) + (Math.random() < x % 1 ? 1 : 0) }
  hDropEm(e, k, em); got.push('+' + em + (em == 1 ? ' emerald' : ' emeralds'))
  hBar(k, got.join('  +'), 'green')
}
// some horror mobs throw their knife or mask on the ground by script when they die, and the mutants fall apart into items
EntityEvents.spawned('minecraft:item', event => {
  let e = event.entity, st = e.getItem(), now = hNow(event.server); if (H_NS.indexOf(String(st.id).split(':')[0]) < 0 || e.getOwner()) return
  if ((HR.graves || []).some(g => g[3] > now && Math.abs(g[0] - e.x) < 5 && Math.abs(g[1] - e.y) < 6 && Math.abs(g[2] - e.z) < 5)) event.cancel()
})
EntityEvents.spawned(event => { if (hKind(event.entity) == 'mutantmonsters:body_part') event.cancel() })
EntityEvents.death(event => {
  let e = event.entity
  if (!e.getTags().contains('hob_night')) return
  let hn = hNow(event.server); HR.graves = (HR.graves || []).filter(g => g[3] > hn); HR.graves.push([e.x, e.y, e.z, hn + 200])
  let server = event.server, k = event.source.player, maw = e.getTags().contains('hob_maw')
  if (maw) {
    HR.maw = null; hCmd(server, 'bossbar remove horror:maw'); hTitle(server, 'THE MAW IS DEAD', 'gold', 'For now.')
    server.players.forEach(p => hSetNum(p, 'mawok', 1))
    hPlayers(server).forEach(p => { hBadge(p, 'r3'); p.give(Item.of('minecraft:emerald', 20)); p.give('horror:cage_key'); hGiveGun(p, hPickGun(Math.min(4, hTierOf(p) + 1), p)) })
    return
  }
  hReward(server, e, k || hCredit(e))
})

// a stall for the dealer and a dead island for the monsters, both there from the start
function hStall(server) {
  let d = server.persistentData, l = server.overworld(), a = H_STALL, set = (x, y, z, id) => l.getBlock(a[0] + x, a[1] + y, a[2] + z).set('minecraft:' + id)
  if (d.getBoolean('hob_stall')) return
  d.putBoolean('hob_stall', true)
  for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) { let r = Math.sqrt(x * x + z * z); if (r < 4.6) set(x, 0, z, 'grass_block'); if (r < 3.6) set(x, -1, z, 'dirt'); if (r < 2.2) set(x, -2, z, 'stone') }
  for (let x = -2; x <= 2; x++) { if (x > -2 && x < 2) set(x, 1, 0, 'barrel'); for (let z = 0; z <= 2; z++) set(x, 4, z, x % 2 ? 'white_wool' : 'red_wool') }
  ;[[-2, 0], [2, 0], [-2, 2], [2, 2]].forEach(q => { for (let y = 1; y < 4; y++) set(q[0], y, q[1], 'oak_fence') })
  set(-3, 1, -1, 'lantern'); set(3, 1, -1, 'lantern'); set(0, 5, 1, 'lantern')
}
// islands are earned: each one rises when the first player reaches its zone
function hShrines(server) { hShrinesUp(server); hSellSign(server); server.scheduleInTicks(20, () => hScenery(server)) }
function hShrinesUp(server) {
  let d = server.persistentData, l = server.overworld(), top = d.getInt('hob_top'), fresh = []
  server.players.forEach(p => { top = Math.max(top, hZoneOf(server, p.uuid)) }); d.putInt('hob_top', top)
  // worlds from before this rule already have both
  if (d.getBoolean('hob_shrines')) { d.putBoolean('hob_anvil', true); d.putBoolean('hob_ench', true) }
  // the lamps these islands used to have are gone, so they can be haunted
  if (d.getBoolean('hob_shrines') && !d.getBoolean('hob_unlit')) {
    d.putBoolean('hob_unlit', true); let off = (a, list, id) => list.forEach(q => { let b = l.getBlock(a[0] + q[0], a[1] + q[1], a[2] + q[2]); if (b.id == id) b.set('minecraft:air') })
    off(H_ENCH, [[3, 1, -2], [3, 1, 2], [-3, 3, -2], [-3, 3, 2], [-2, 2, -3], [-2, 2, 3]], 'minecraft:soul_lantern'); off(H_ANVIL, [[-3, 1, -2], [-3, 1, 2], [0, 1, 4], [0, 1, -4], [3, 2, -2]], 'minecraft:lantern')
    // put the altar down again, its old glow is stored in the chunk
    let altar = l.getBlock(H_ENCH[0], H_ENCH[1] + 1, H_ENCH[2]); if (altar.id == 'horror:blood_altar') { altar.set('minecraft:air'); altar.set('horror:blood_altar') }
    for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) for (let y = -4; y <= 0; y++) { let b = l.getBlock(H_ENCH[0] + x, H_ENCH[1] + y, H_ENCH[2] + z); if (b.id == 'minecraft:crying_obsidian') b.set('minecraft:obsidian') }
  }
  let due = (k, zone, name) => { if (top < zone || d.getBoolean(k)) return false; d.putBoolean(k, true); fresh.push(name); return true }
  let free = (x, y, z, id) => { let b = l.getBlock(x, y, z); if (b.id == 'minecraft:air') b.set(id) }
  let base = (a, top, alt, mid) => { for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) { let r = Math.sqrt(x * x + z * z); if (r < 4.6) free(a[0] + x, a[1], a[2] + z, (x * 5 + z * 3) % 4 == 0 ? alt : top); if (r < 3.6) free(a[0] + x, a[1] - 1, a[2] + z, mid); if (r < 2.2) free(a[0] + x, a[1] - 2, a[2] + z, mid) } }
  let put = (a, x, y, z, id) => free(a[0] + x, a[1] + y, a[2] + z, id)
  let sign = (a, t, c) => hCmd(server, 'execute in minecraft:overworld run summon minecraft:text_display ' + (a[0] + 0.5) + ' ' + (a[1] + 4.6) + ' ' + (a[2] + 0.5) + ' {billboard:"center",see_through:1b,shadow:1b,view_range:2f,brightness:{sky:15,block:15},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[1.6f,1.6f,1.6f]},text:' + JSON.stringify(JSON.stringify({ text: t, color: c, bold: true })) + '}')
  if (due('hob_anvil', 1, 'Anvil, east')) {
    base(H_ANVIL, 'minecraft:polished_andesite', 'minecraft:smooth_stone', 'minecraft:stone')
    put(H_ANVIL, 0, 1, 0, 'minecraft:anvil')
    ;[[3, -2, 'blast_furnace'], [3, 2, 'smithing_table'], [2, -3, 'cauldron'], [2, 3, 'grindstone']].forEach(q => put(H_ANVIL, q[0], 1, q[1], 'minecraft:' + q[2]))
    sign(H_ANVIL, 'ANVIL', 'gray')
  }
  if (due('hob_ench', 2, 'Enchanting, west')) {
    base(H_ENCH, 'minecraft:deepslate_tiles', 'minecraft:amethyst_block', 'minecraft:obsidian')
    put(H_ENCH, 0, 1, 0, 'horror:blood_altar')
    ;[[-3, -2], [-3, 2], [-2, -3], [-2, 3]].forEach(q => { put(H_ENCH, q[0], 1, q[1], 'minecraft:bookshelf'); put(H_ENCH, q[0], 2, q[1], 'minecraft:bookshelf') })
    sign(H_ENCH, 'ENCHANTING', 'light_purple')
  }
  if (due('hob_cage', 3, 'Locked Cage, far west')) { hCageBuild(server); sign([H_CAGE[0], H_CAGE[1] + 5, H_CAGE[2]], 'LOCKED CAGE', 'dark_purple') }
  if (fresh.length) { hTitle(server, 'NEW ISLAND', 'aqua', fresh.join(' and ')); hSound(server, 'minecraft:block.end_portal.spawn', 0.4, 1.4) }
}
function hDead(server) {
  let d = server.persistentData, l = server.overworld(), a = H_DARK, set = (x, y, z, id) => l.getBlock(a[0] + x, a[1] + y, a[2] + z).set('minecraft:' + id)
  if (d.getBoolean('hob_dead')) return
  d.putBoolean('hob_dead', true)
  for (let y = 0; y < 5; y++) for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) if (Math.sqrt(x * x + z * z) < 6.8 - y * 1.3 + ((x * 31 + z * 17) % 4) * 0.15) set(x, -y, z, y ? 'blackstone' : (x * 7 + z * 13) % 4 == 0 ? 'soul_soil' : 'podzol')
  ;[[-4, -2, 5], [3, -3, 6], [1, 4, 4]].forEach(q => { for (let y = 1; y <= q[2]; y++) set(q[0], y, q[1], 'dark_oak_log'); set(q[0] + 1, q[2] - 1, q[1], 'dark_oak_log'); set(q[0] - 1, q[2], q[1], 'dark_oak_log') })
  hCmd(server, 'execute in minecraft:overworld run setblock ' + a[0] + ' ' + (a[1] + 1) + ' ' + a[2] + ' minecraft:chest' + hLoot({ guns: 1, emeralds: 8 }, 2))
}
// the only animals in the world live on a small fenced island you have to bridge to
function hFarm(server) {
  let cx = 54, cy = global.HCFG.anchor[1], cz = 24, ow = c => hCmd(server, 'execute in minecraft:overworld run ' + c), l = server.overworld()
  ow('forceload add ' + (cx - 8) + ' ' + (cz - 8) + ' ' + (cx + 8) + ' ' + (cz + 8))
  server.scheduleInTicks(20, () => {
    for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) {
      let r = Math.sqrt(x * x + z * z)
      if (r > 7.3) continue
      let set = (y, id) => l.getBlock(cx + x, cy + y, cz + z).set(id)
      set(0, 'minecraft:grass_block'); if (r < 6.4) set(-1, 'minecraft:dirt'); if (r < 4.5) set(-2, 'minecraft:stone'); if (r < 2.2) set(-3, 'minecraft:stone')
      if (r > 6.2) set(1, 'minecraft:oak_fence')
      else if ((x * 7 + z * 13) % 5 == 0) set(1, 'minecraft:grass')
    }
    l.getBlock(cx - 3, cy, cz + 3).set('minecraft:water')
    ow('fill ' + (cx - 8) + ' ' + (cy + 1) + ' ' + (cz - 8) + ' ' + (cx + 8) + ' ' + (cy + 1) + ' ' + (cz + 8) + ' oak_fence replace oak_fence')
    ow('setblock ' + (cx - 7) + ' ' + (cy + 1) + ' ' + cz + ' oak_fence_gate[facing=west]')
    ;[['cow', 2], ['pig', 2], ['sheep', 3], ['chicken', 3]].forEach(q => { for (let k = 0; k < q[1]; k++) ow('summon minecraft:' + q[0] + ' ' + (cx + Math.random() * 6 - 3) + ' ' + (cy + 1) + ' ' + (cz + Math.random() * 6 - 3) + ' {PersistenceRequired:1b}') })
    ow('forceload remove ' + (cx - 8) + ' ' + (cz - 8) + ' ' + (cx + 8) + ' ' + (cz + 8))
  })
}
// ---------- what is in an island chest. The islands themselves are in 30_islands.js
function hLoot(type, n, gems) {
  let tier = Math.min(4, Math.floor(n / 3) + 1), slots = [], add = (id, count, tag) => slots.push('{Slot:' + (slots.length * 2) + 'b,id:"' + id + '",Count:' + count + 'b' + (tag ? ',tag:' + tag : '') + '}'), first = null
  for (let i = 0; i < (type.guns || 0); i++) { let id = hPickGun(tier); first = first || global.HGUNS[id]; add('tacz:modern_kinetic_gun', 1, String(hGun(id).nbt)) }
  let g = first || global.HGUNS[hPickGun(tier)]
  add('tacz:ammo', hAmmoCount(g), '{AmmoId:"' + g.ammo + '"}'); add('minecraft:emerald', Math.min(64, (type.emeralds || 4) + n)); add('horror:repair_kit', 1 + (n > 5 ? 1 : 0))
  let more = [['minecraft:golden_apple', 2], ['minecraft:iron_ingot', 8], ['minecraft:bread', 6], ['minecraft:torch', 16], gems ? ['minecraft:diamond', 2] : ['minecraft:lapis_lazuli', 8], ['minecraft:bucket', 1], ['minecraft:string', 5], ['minecraft:ender_pearl', 2]]
  for (let i = 0; i < 3; i++) { let m = more.splice(Math.floor(Math.random() * more.length), 1)[0]; add(m[0], m[1]) }
  return '{Items:[' + slots.join(',') + ']}'
}
// gold frame and a floating name on the owner's block. Plain display entities, so clients need nothing extra
function hMark(server, pl) {
  let a = hAnchor(server, pl.uuid); if (!a) return
  let tag = 'hob_mark_' + hNum(pl, 'island'), ow = c => hCmd(server, 'execute in minecraft:overworld run ' + c), lo = -0.03, t = 0.07, len = 1.06, far = 1.03 - t, f = v => v.toFixed(3) + 'f'
  ow('kill @e[tag=' + tag + ']')
  let beam = (tr, sc) => ow('summon minecraft:block_display ' + a.map(v => v.toFixed(1)).join(' ') + ' {Tags:["hob_mark","' + tag + '"],block_state:{Name:"minecraft:gold_block"},brightness:{sky:15,block:15},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[' + tr.map(f).join(',') + '],scale:[' + sc.map(f).join(',') + ']}}')
  ;[lo, far].forEach(p => [lo, far].forEach(q => { beam([lo, p, q], [len, t, t]); beam([p, lo, q], [t, len, t]); beam([p, q, lo], [t, t, len]) }))
  let label = JSON.stringify({ text: pl.username + "'s block", color: 'gold', bold: true })
  ow('summon minecraft:text_display ' + (a[0] + 0.5) + ' ' + (a[1] + 1.12) + ' ' + (a[2] + 0.5) + ' {Tags:["hob_mark","' + tag + '"],billboard:"vertical",see_through:1b,shadow:1b,brightness:{sky:15,block:15},text:' + JSON.stringify(label) + '}')
}
// first join: give the player their own block. Players line up as 1 . 1 . 1, nine to a row, first player in the middle
function hAssign(server, pl) {
  if (hNum(pl, 'island')) return
  let d = server.persistentData, i = d.getInt('hob_slots'), row = Math.floor(i / 9), col = i % 9, step = v => Math.ceil(v / 2) * (v % 2 ? 1 : -1)
  let x = 20 + step(col) * 2, z = step(row) * 4, y = global.HCFG.anchor[1], l = server.overworld()
  d.putInt('hob_slots', i + 1); hSetNum(pl, 'island', i + 1)
  hSetNum(pl, 'ax', x); hSetNum(pl, 'az', z); d.putString('own_' + x + '_' + z, String(pl.uuid))
  hCmd(server, 'execute in minecraft:overworld run forceload add ' + x + ' ' + z)
  l.getBlock(x, y, z).set('minecraft:grass_block')
  hCmd(server, 'execute in minecraft:overworld run spawnpoint ' + pl.username + ' ' + x + ' ' + (y + 1) + ' ' + z)
  hCmd(server, 'execute in minecraft:overworld run tp ' + pl.username + ' ' + (x + 0.5) + ' ' + (y + 1) + ' ' + (z + 0.5))
  hCmd(server, 'execute in minecraft:overworld run forceload remove ' + x + ' ' + z)
}
PlayerEvents.loggedIn(event => {
  let who = event.player
  event.server.scheduleInTicks(5, () => { hAssign(event.server, who); hZoneBar(event.server) })
  event.server.scheduleInTicks(40, () => { hDead(event.server); hStall(event.server); hShrines(event.server); hMark(event.server, who) })
  let s = event.server, n = s.persistentData.getInt('hob_night')
})

ServerEvents.commandRegistry(event => {
  let C = event.commands
  event.register(C.literal('horror').executes(ctx => {
    let s = ctx.source.server, d = s.persistentData, n = d.getInt('hob_night'), act = d.getBoolean('hob_active'), out = ['Night ' + n + (act ? ' (now)' : ' survived') + ', ' + d.getInt('hob_breaks') + ' blocks mined']
    let p = ctx.source.player
    if (p) out.push(global.HZONES[hZoneOf(s, p.uuid)][0] + ', gun tier ' + (hTierOf(p) + 1) + '/5'); if (p) out.push('You: ' + hNum(p, 'mined') + ' mined, ' + hNum(p, 'kills') + ' kills, ' + hNum(p, 'nights') + ' nights')
    out.forEach(t => ctx.source.sendSystemMessage(Text.of(t).gray())); return 1
  }).then(C.literal('scares').executes(ctx => { let p = ctx.source.player; if (!p) return 0; let off = hNum(p, 'noscare') ? 0 : 1; hSetNum(p, 'noscare', off); hBar(p, 'Jump scares ' + (off ? 'off' : 'on'), 'yellow'); return 1 }))
    .then(C.literal('night').requires(x => x.hasPermission(2)).executes(ctx => { hCmd(ctx.source.server, 'time set 12990'); return 1 }))
    .then(C.literal('day').requires(x => x.hasPermission(2)).executes(ctx => { hCmd(ctx.source.server, 'time set 23000'); return 1 }))
    .then(C.literal('maw').requires(x => x.hasPermission(2)).executes(ctx => { let s = ctx.source.server; hBoss(s, 'THE MAW', 'Look up.', () => { hMawSpawn(s, Math.max(1, s.persistentData.getInt('hob_night'))); return HR.maw }); return 1 }))
    .then(C.literal('arm').requires(x => x.hasPermission(2)).executes(ctx => { let p = ctx.source.player || ctx.source.server.players[0]; if (p && hArm(ctx.source.server, p)) HX.arm.test = true; return 1 }))
    .then(C.literal('visit').requires(x => x.hasPermission(2)).executes(ctx => { hVisit(ctx.source.server, Math.max(1, ctx.source.server.persistentData.getInt('hob_night')), 'skin'); return 1 }))
    .then(C.literal('island').requires(x => x.hasPermission(2)).executes(ctx => { hIsle(ctx.source.server, Math.max(1, ctx.source.server.persistentData.getInt('hob_night'))); return 1 }))
    .then(C.literal('giant').requires(x => x.hasPermission(2)).executes(ctx => { let s = ctx.source.server; hGiant(s, global.HGIANTS[Math.floor(Math.random() * global.HGIANTS.length)], Math.max(1, s.persistentData.getInt('hob_night'))); return 1 })))
})

ServerEvents.recipes(event => {
  event.shaped('horror:repair_kit', ['SIS', 'ILI'], { S: 'minecraft:string', I: 'minecraft:iron_ingot', L: '#minecraft:logs' })
  // the gun table is a late game thing, and the best guns only come from loot
  event.remove({ id: 'tacz:gun_smith_table' })
  event.shaped(Item.of('tacz:gun_smith_table', '{BlockId:"tacz:gun_smith_table"}'), ['DND', 'IOI', 'I I'], { D: 'minecraft:diamond_block', N: 'minecraft:netherite_scrap', I: 'minecraft:iron_block', O: 'minecraft:obsidian' })
  // there is no redstone in this world, lapis takes its place
  event.remove({ id: 'tacz:attachment_workbench' })
  event.shaped(Item.of('tacz:workbench_c', '{BlockId:"tacz:attachment_workbench"}'), ['GLG', 'G G', 'IBI'], { G: '#forge:glass', L: 'minecraft:lapis_block', I: 'minecraft:gold_ingot', B: 'minecraft:chest' })
  event.shapeless('horror:ammo_pack', ['2x minecraft:gunpowder', 'minecraft:iron_ingot'])
  let redo = []
  event.forEachRecipe({ type: 'tacz:gun_smith_table_crafting' }, r => {
    let text = String(r.json.toString())
    if (text.indexOf('dusts/redstone') >= 0) { redo.push(text.split('forge:dusts/redstone').join('forge:gems/lapis')); r.remove(); return }
    let res = r.json.get('result'); if (!res || !res.has('type') || String(res.get('type').getAsString()) != 'gun') return
    let g = global.HGUNS[String(res.get('id').getAsString())]; if (!g || g.tier > 3) r.remove()
  })
  redo.forEach(t => event.custom(JSON.parse(t)))
})

// ---------- health bar over whatever mob a player looks at. The text rides the mob, and grows with distance so it stays readable
let HBAR = {}, H_LOOK = 160
function hBarSee(pl, e, eye, end) {
  let d = pl.distanceToEntity(e)
  if (d > H_LOOK || !e.getBoundingBox().inflate(0.25 + d * 0.012).clip(eye, end).isPresent()) return -1
  let hit = pl.level.clip(new $Clip(eye, e.getEyePosition(), 'visual', 'none', pl))
  return String(hit.getType()) == 'MISS' ? d : -1
}
function hBarText(m) {
  let hp = Math.max(0, m.getHealth()), mx = Math.max(1, m.getMaxHealth()), r = Math.min(1, hp / mx), on = r > 0 ? Math.max(1, Math.round(r * 20)) : 0
  return JSON.stringify([{ text: '|'.repeat(on), color: r > 0.6 ? 'green' : r > 0.3 ? 'gold' : 'red', bold: true }, { text: '|'.repeat(20 - on), color: 'dark_gray', bold: true }, { text: '\n' + Math.ceil(hp) + ' / ' + Math.ceil(mx), color: 'white', bold: false }])
}
let $Clip = Java.loadClass('net.minecraft.world.level.ClipContext')
ServerEvents.tick(event => {
  let server = event.server, now = hNow(server)
  if (now % 3) return
  let cache = {}, seen = {}
  server.players.forEach(pl => {
    let dim = String(pl.level.dimension), eye = pl.getEyePosition(), end = eye.add(pl.getLookAngle().scale(H_LOOK)), best = null, bd = 1e9
    if (!cache[dim]) { cache[dim] = []; pl.level.getEntities().forEach(e => { if (e.isLiving() && !e.isPlayer() && e.isAlive() && !e.isInvulnerable() && !hHiding(e) && !e.getTags().contains('hob_balloon') && String(e.type) != 'minecraft:armor_stand') cache[dim].push(e) }) }
    cache[dim].forEach(e => { let d = hBarSee(pl, e, eye, end); if (d >= 0 && d < bd) { bd = d; best = e } })
    if (best) { let id = String(best.uuid); if (!seen[id] || seen[id][1] < bd) seen[id] = [best, bd, dim] }
  })
  Object.keys(seen).forEach(id => {
    let s = seen[id], tag = 'hob_hp_' + id, b = HBAR[id], text = hBarText(s[0]), size = Math.max(0.35, Math.min(9, s[1] / 11)).toFixed(1), key = text + size
    if (!b) {
      b = HBAR[id] = { key: '', mob: s[0] }
      hCmd(server, 'execute in ' + s[2] + ' run summon minecraft:text_display ' + s[0].x.toFixed(2) + ' ' + (s[0].y + s[0].getBbHeight()).toFixed(2) + ' ' + s[0].z.toFixed(2) + ' {Tags:["hob_hp","' + tag + '"],billboard:"center",see_through:1b,shadow:1b,view_range:12f,brightness:{sky:15,block:15},text:\'{"text":""}\'}')
      hCmd(server, 'execute in ' + s[2] + ' run ride @e[tag=' + tag + ',limit=1] mount ' + id)
    }
    b.last = now
    if (b.key != key) { b.key = key; hCmd(server, 'data merge entity @e[tag=' + tag + ',limit=1] {text:' + JSON.stringify(text) + ',transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0.3f,0f],scale:[' + size + 'f,' + size + 'f,' + size + 'f]}}') }
  })
  Object.keys(HBAR).forEach(id => { let b = HBAR[id]; if (now - b.last > 14 || !b.mob.isAlive() || b.mob.isRemoved()) { delete HBAR[id]; hCmd(server, 'kill @e[tag=hob_hp_' + id + ']') } })
})
ServerEvents.loaded(event => { HBAR = {}; hCmd(event.server, 'kill @e[tag=hob_hp]') })
