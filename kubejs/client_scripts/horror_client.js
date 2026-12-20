// Your client deletes a broken block before the server's next one arrives. Standing on your one block, that gap is enough
// to fall through it, so stay put for up to half a second until it is back. Blocks sit on a fixed grid (see hAssign).
let hHold = { x: 0, z: 0, left: 0 }
ClientEvents.tick(event => {
  let p = event.player
  if (!p || !p.level || String(p.level.dimension) != 'minecraft:overworld' || p.abilities.flying) return
  let bx = Math.round((p.x - 20.5) / 2) * 2 + 20, bz = Math.round((p.z - 0.5) / 4) * 4
  if (Math.abs(bx - 20) > 8 || Math.abs(bz) > 12) return
  if (Math.abs(p.x - bx - 0.5) > 0.8 || Math.abs(p.z - bz - 0.5) > 0.8) { hHold.left = 0; return }
  let gone = p.level.getBlock(bx, 64, bz).id == 'minecraft:air'
  if (!gone) {
    if (hHold.left > 0 && p.y < 65 && p.y > 63.5) { p.setPos(p.x, 65, p.z); p.setDeltaMovement(new Vec3d(p.deltaMovement.x(), 0, p.deltaMovement.z())) }
    hHold.left = p.y >= 64.99 && p.y < 66.5 ? 12 : 0
    return
  }
  if (hHold.left <= 0) return
  hHold.left--
  if (p.y < 65 && p.y > 63.5) { p.setPos(p.x, 65, p.z); p.setDeltaMovement(new Vec3d(p.deltaMovement.x(), 0, p.deltaMovement.z())); p.setOnGround(true) }
})

// keys that fight with the gun keys: R reloaded shaders, O opened shader packs, G and H are fire mode and inspect, V is melee
let $IC = Java.loadClass('com.mojang.blaze3d.platform.InputConstants'), $KM = Java.loadClass('net.minecraft.client.KeyMapping'), hKeysDone = false
let H_KEYS = { 'iris.keybind.reload': ['key.keyboard.r', 'key.keyboard.unknown'], 'iris.keybind.shaderPackSelection': ['key.keyboard.o', 'key.keyboard.unknown'], 'key.hide_icons': ['key.keyboard.h', 'key.keyboard.unknown'], 'key.voice_chat_group': ['key.keyboard.g', 'key.keyboard.unknown'], 'key.voice_chat': ['key.keyboard.v', 'key.keyboard.j'] }
ClientEvents.tick(event => {
  if (hKeysDone) return
  hKeysDone = true
  let changed = 0
  Client.options.keyMappings.forEach(k => {
    let fix = H_KEYS[String(k.getName())]
    if (fix && String(k.saveString()) == fix[0]) { k.setKey($IC.getKey(fix[1])); changed++ }
  })
  if (changed) { $KM.resetMapping(); Client.options.save(); console.log('Horror One Block: freed ' + changed + ' keys') }
})

// lucky block spinner: the server sends the strip and where it stops, startup_scripts/horror.js draws it
NetworkEvents.dataReceived('hob_spin', event => {
  let d = event.data, list = [], src = d.getList('list', 10)
  for (let i = 0; i < src.size(); i++) { let q = src.getCompound(i), nbt = String(q.getString('nbt')), n = Number(q.getInt('n')); list.push({ st: nbt ? Item.of(String(q.getString('id')), n, nbt) : Item.of(String(q.getString('id')), n), n: n, name: String(q.getString('name')), tag: String(q.getString('tag')), c: Number(q.getInt('c')) }) }
  global.HSPIN = { list: list, win: Number(d.getInt('win')), time: Number(d.getInt('time')) * 50, hold: Number(d.getInt('hold')) * 50, t0: Date.now(), off: Math.random() * 0.7 - 0.35, last: -1, rang: false }
})
ClientEvents.loggedOut(event => { global.HSPIN = false; global.HSCARE = false; global.HBOSS = false })
NetworkEvents.dataReceived('hob_boss', event => { let d = event.data; global.HBOSS = { name: String(d.getString('name')), sub: String(d.getString('sub')), rise: Number(d.getInt('rise')), end: Number(d.getInt('end')), t0: Date.now() } })
NetworkEvents.dataReceived('hob_scare', event => {
  global.HSCARE = { face: String(event.data.getString('face')), t0: Date.now() }
  event.player.playSound('minecraft:entity.ghast.scream', 1, 0.7); event.player.playSound('minecraft:entity.enderman.scream', 1, 0.6)
})

// auto tool: mining pulls the best tool from the hotbar, and goes back to what you held shortly after. Never while holding a gun
let hTool = { back: -1, mine: -1, idle: 0 }
function hToolScore(st, state) { return (st.isEmpty() ? 1 : st.getDestroySpeed(state)) + (state.requiresCorrectToolForDrops() && !st.isEmpty() && st.isCorrectToolForDrops(state) ? 100 : 0) }
ClientEvents.tick(event => {
  let p = event.player; if (!p || Client.screen || p.isCreative() || p.isSpectator()) return
  let inv = p.inventory, hit = Client.hitResult, now = inv.selected
  if (hTool.back >= 0 && now != hTool.mine) hTool.back = -1
  if (Client.options.keyAttack.isDown() && hit && String(hit.getType()) == 'BLOCK' && String(p.mainHandItem.id).indexOf('tacz:') != 0) {
    hTool.idle = 0
    let state = p.level.getBlockState(hit.getBlockPos()); if (state.isAir()) return
    let best = now, top = hToolScore(inv.getItem(now), state)
    for (let i = 0; i < 9; i++) { let st = inv.getItem(i); if (st.isEmpty() || !st.isDamageableItem() || String(st.id).indexOf('tacz:') == 0) continue; let v = hToolScore(st, state); if (v > top + 0.01) { top = v; best = i } }
    if (best != now) { if (hTool.back < 0) hTool.back = now; hTool.mine = best; inv.selected = best }
  } else if (hTool.back >= 0 && ++hTool.idle > 14) { inv.selected = hTool.back; hTool.back = -1 }
})

// right click on the altar or anvil with a gun in hand: TaCZ turns it into aiming, so tell the server ourselves
let hUseWas = false
ClientEvents.tick(event => {
  let p = event.player, down = Client.options.keyUse.isDown(); if (!p) return
  if (down && !hUseWas && !Client.screen && String(p.mainHandItem.id) == 'tacz:modern_kinetic_gun') {
    let hit = Client.hitResult
    if (hit && String(hit.getType()) == 'ENTITY') p.sendData('hob_talk', { id: hit.getEntity().getId() })
    if (hit && String(hit.getType()) == 'BLOCK') { let q = hit.getBlockPos(), id = String(p.level.getBlock(q).id); if (id == 'horror:blood_altar' || id == 'minecraft:anvil' || id == 'horror:ammo_crate' || id == 'horror:cage_lock' || id == 'tacz:gun_smith_table') p.sendData('hob_use', { x: q.getX(), y: q.getY(), z: q.getZ() }) }
  }
  hUseWas = down
})

let hSeenGun = {}
ClientEvents.tick(event => { if (event.player && event.player.age % 5 == 0) global.hFresh(event.player, hSeenGun, 'me') })
