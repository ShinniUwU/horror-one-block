// Registers the rift block and The Maw (the giant from the thumbnail)
// gun upgrades: max level, name, icon, what it does at a level
global.HUPS = {
  damage: [10, 'Damage', 'minecraft:iron_sword', l => '+' + l * 15 + '% damage'],
  fire_rate: [5, 'Fire Rate', 'minecraft:clock', l => '+' + l * 12 + '% fire rate'],
  stability: [3, 'Stability', 'minecraft:target', l => '-' + l * 25 + '% recoil and spread'],
  headshot: [3, 'Headshot', 'minecraft:skeleton_skull', l => '+' + l * 25 + '% headshot damage'],
  pierce: [3, 'Piercing', 'minecraft:arrow', l => 'Bullets go through ' + l + ' more'],
  burn: [2, 'Burn', 'minecraft:blaze_powder', l => 'Sets them on fire, ' + l * 4 + ' seconds'],
  knockback: [2, 'Knockback', 'minecraft:piston', l => 'Pushes them back' + (l > 1 ? ' hard' : '')],
  vampire: [3, 'Vampire', 'minecraft:ghast_tear', l => 'Heals you for ' + l * 4 + '% of the damage'],
  bounty: [3, 'Bounty', 'minecraft:emerald', l => '+' + l * 35 + '% emeralds per kill'],
  tough: [3, 'Durability', 'minecraft:anvil', l => l * 20 + '% less wear'],
  big_mag: [3, 'Big Magazine', 'minecraft:hopper', l => '+' + l * 25 + '% bullets per reload']
}
StartupEvents.registry('enchantment', event => {
  Object.keys(global.HUPS).forEach(k => event.create('horror:' + k).displayName(global.HUPS[k][1]).maxLevel(global.HUPS[k][0]).canEnchant(st => false).undiscoverable().untradeable().treasureOnly())
})

StartupEvents.registry('block', event => {
  event.create('horror:rift_flesh')
    .displayName('Rift Flesh')
    .unbreakable()
    .lightLevel(0.35)
    .soundType('slime_block')
  event.create('horror:arm_skin').displayName('Arm Skin').unbreakable().soundType('bone_block').textureAll('horror:block/arm_skin')
  event.create('horror:lucky_block').displayName('Lucky Block').hardness(0.6).resistance(1).lightLevel(0.7).noDrops().soundType('amethyst')
  // ammo box: put it down and everyone can fill up from it. The cage only opens with a key
  event.create('horror:ammo_crate').displayName('Ammo Box').hardness(0.8).resistance(1200).noDrops().notSolid().soundType('wood').box(0, 0, 0, 16, 9, 16).model('horror:block/ammo_crate')
  event.create('horror:cage_wall').displayName('Cage Wall').unbreakable().resistance(1200000).soundType('deepslate')
  event.create('horror:cage_bars').displayName('Cage Bars').unbreakable().resistance(1200000).notSolid().renderType('cutout').soundType('metal')
  event.create('horror:cage_lock').displayName('Cage Lock').unbreakable().resistance(1200000).notSolid().renderType('cutout').soundType('metal')
  event.create('horror:blood_altar').displayName('Blood Altar').hardness(-1).resistance(3600000).soundType('deepslate')
    .textureSide('up', 'horror:block/blood_altar_top').textureSide('down', 'minecraft:block/polished_blackstone')
    .textureSide('north', 'horror:block/blood_altar').textureSide('south', 'horror:block/blood_altar').textureSide('east', 'horror:block/blood_altar').textureSide('west', 'horror:block/blood_altar')
})

StartupEvents.registry('item', event => {
  event.create('horror:cage_key').displayName('Cage Key').maxStackSize(16).tooltip('Opens the Locked Cage once')
  event.create('horror:ammo_pack').displayName('Ammo Pack').maxStackSize(16).tooltip('Right click: one refill for your emptiest gun')
  event.create('horror:repair_kit').displayName('Repair Kit').maxStackSize(16).tooltip('Right click: fixes your most worn weapon or tool by 60%')
})

StartupEvents.registry('entity_type', event => {
  event.create('horror:maw', 'entityjs:mob')
    .sized(6, 9)
    .modelSize(1, 1)
    .mobCategory('misc')
    .fireImmune(true)
    .isPushable(false)
    .clientTrackingRange(12)
    .updateInterval(1)
    .canChangeDimensions(entity => false)
    .shouldRenderAtSqrDistance(ctx => true)
    .setDeathSound('minecraft:entity.ender_dragon.death')
    .setHurtSound(ctx => 'minecraft:entity.ravager.hurt')
    .modelResource(entity => 'horror:geo/maw.geo.json')
    .textureResource(entity => 'horror:textures/entity/maw.png')
    .animationResource(entity => 'horror:animations/maw.animation.json')
    .newGlowingGeoLayer(layer => {})
    .addAnimationController('main', 5, event => {
      event.thenLoop(event.entity.isSprinting() ? 'bite' : 'idle')
      return true
    })
    .attributes(a => {
      a.add('minecraft:generic.max_health', 400)
      a.add('minecraft:generic.knockback_resistance', 1)
      a.add('minecraft:generic.attack_damage', 8)
    })
  // wears the skin of whichever player it is named after
  event.create('horror:skinwalker', 'entityjs:mob')
    .sized(0.6, 1.8)
    .modelSize(0.9375, 0.9375)
    .mobCategory('misc')
    .clientTrackingRange(10)
    .updateInterval(2)
    .setDeathSound('minecraft:entity.enderman.death')
    .setHurtSound(ctx => 'minecraft:entity.player.hurt')
    .modelResource(entity => { let i = global.hSkinOf(entity); return i && String(i.getModelName()) == 'slim' ? 'horror:geo/skinwalker_slim.geo.json' : 'horror:geo/skinwalker.geo.json' })
    .textureResource(entity => { let i = global.hSkinOf(entity); return i ? i.getSkinLocation() : 'minecraft:textures/entity/player/wide/steve.png' })
    .animationResource(entity => 'horror:animations/skinwalker.animation.json')
    .addAnimationController('main', 3, event => {
      event.thenLoop(event.entity.isSprinting() ? 'chase' : event.isMoving() ? 'walk' : 'idle')
      return true
    })
    .attributes(a => {
      a.add('minecraft:generic.max_health', 50)
      a.add('minecraft:generic.attack_damage', 6)
      a.add('minecraft:generic.movement_speed', 0.23)
      a.add('minecraft:generic.follow_range', 64)
    })
  // the night cast, modelled after the Roblox game. name, hitbox width and height, scale, hurt sound, death sound
  ;[['clown', 0.7, 2.5, 1, 'minecraft:entity.witch.hurt', 'minecraft:entity.witch.death'], ['balloon', 0.9, 3.4, 1, 'minecraft:block.wool.break', 'minecraft:entity.firework_rocket.blast'], ['faces', 0.7, 3.1, 1, 'minecraft:entity.husk.hurt', 'minecraft:entity.husk.death'], ['grinner', 0.8, 2.6, 1, 'minecraft:entity.ravager.hurt', 'minecraft:entity.ravager.death'], ['bones', 0.7, 3.1, 1, 'minecraft:entity.skeleton.hurt', 'minecraft:entity.wither_skeleton.death'], ['gnome', 0.8, 1.9, 1, 'minecraft:entity.vex.hurt', 'minecraft:entity.vex.death'], ['horned', 0.8, 5.2, 1.2, 'minecraft:entity.warden.hurt', 'minecraft:entity.warden.death'], ['longlegs', 2.2, 5.8, 1, 'minecraft:entity.spider.hurt', 'minecraft:entity.warden.death'], ['arm', 1.1, 0.8, 1.5, 'minecraft:entity.husk.hurt', 'minecraft:entity.warden.death']].forEach(m => {
    event.create('horror:' + m[0], 'entityjs:mob')
      .sized(m[1], m[2])
      .modelSize(m[3], m[3])
      .mobCategory('misc')
      .clientTrackingRange(10)
      .updateInterval(2)
      .setHurtSound(ctx => m[4])
      .setDeathSound(m[5])
      .modelResource(entity => 'horror:geo/' + m[0] + '.geo.json')
      .textureResource(entity => 'horror:textures/entity/' + m[0] + '.png')
      .animationResource(entity => 'horror:animations/' + m[0] + '.animation.json')
      .newGlowingGeoLayer(layer => {})
      .addAnimationController('main', 4, event => {
        event.thenLoop(event.entity.isSprinting() ? 'attack' : event.isMoving() ? 'walk' : 'idle')
        return true
      })
      .attributes(a => {
        a.add('minecraft:generic.max_health', 40)
        a.add('minecraft:generic.attack_damage', 5)
        a.add('minecraft:generic.movement_speed', 0.25)
        a.add('minecraft:generic.follow_range', 64)
        a.add('minecraft:generic.knockback_resistance', m[2] > 5 ? 0.9 : 0.2)
      })
  })
})

// altar enchants on guns: vanilla enchants do nothing to bullets, so apply them here
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingHurtEvent', event => { global.hGunHurt(event) })
global.hGunHurt = event => {
  if (global.hRebHurt) global.hRebHurt(event)   // rebirth perks, 50_rebirth.js
  let tank = event.entity.persistentData.getFloat('hob_tank'); if (tank > 1) event.setAmount(event.amount / tank)
  let src = event.source.player
  if (!src) return
  let st = src.mainHandItem
  if (String(st.id) != 'tacz:modern_kinetic_gun' || !st.nbt) return
  let up = k => st.getEnchantmentLevel('horror:' + k), e = event.entity, dmg = up('damage'), burn = up('burn'), push = up('knockback'), vamp = up('vampire')
  if (dmg > 0) event.setAmount(event.amount * (1 + 0.15 * dmg))
  if (burn > 0) e.setSecondsOnFire(4 * burn)
  if (push > 0) e.knockback(0.3 * push, src.x - e.x, src.z - e.z)
  if (vamp > 0 && !e.isPlayer() && src.isAlive()) src.heal(Math.min(4, event.amount * 0.04 * vamp))
}

// nothing falls out of a monster, kills pay in emeralds (hReward in 10_horror.js)
global.hNoLoot = event => { let t = event.entity.getTags(); if (t.contains('hob_night') || t.contains('hob_arm')) event.setCanceled(true) }
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingDropsEvent', event => { global.hNoLoot(event) })

// players cannot hurt each other, whatever they use
global.hNoPvp = event => { let p = event.source.player, e = event.entity; if (p && e.isPlayer() && String(p.uuid) != String(e.uuid)) event.setCanceled(true)
  // the arm squeezes past blocks, only players can hurt it
  if (!p && e.getTags().contains('hob_arm')) event.setCanceled(true) }
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingAttackEvent', event => { global.hNoPvp(event) })

// down means down: no shooting, gun melee or reloading until someone gets you up
let $Revive = Java.loadClass('team.creative.playerrevive.server.PlayerReviveServer')
global.hDown = p => { try { return !!p && p.isPlayer() && $Revive.isBleeding(p) } catch (err) { return false } }
global.hDownStop = (event, who) => { if (!global.hDown(who)) return; event.setCanceled(true); if (event.getLogicalSide().isServer()) who.displayClientMessage(Text.of('You are down. A friend has to get you up').red(), true) }
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunShootEvent', event => { global.hDownStop(event, event.getShooter()) })
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunMeleeEvent', event => { global.hDownStop(event, event.getShooter()) })
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunReloadEvent', event => { global.hDownStop(event, event.getEntity()) })

// guns wear out with use. At 0% they are broken and do not shoot until a Repair Kit is used
global.hGunLife = g => g.ammo == 'tacz:rpg_rocket' ? 30 : !g.mag ? 1600 : Math.max(120, Math.min(1200, g.mag * 18))
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunFireEvent', event => { global.hGunFire(event) })
global.hGunFire = event => {
  let st = event.getGunItemStack(), who = event.getShooter()
  if (!st.nbt || !global.HGUNS) return
  if (global.hDown(who)) { event.setCanceled(true); return }
  let g = global.HGUNS[String(st.nbt.getString('GunId'))]
  if (!g) return
  let wear = st.nbt.getInt('HobWear'), life = global.hGunLife(g)
  if (wear >= life) { event.setCanceled(true); if (event.getLogicalSide().isServer() && who.isPlayer()) who.displayClientMessage(Text.of('BROKEN. Use a Repair Kit').red(), true); return }
  if (event.getLogicalSide().isServer() && !(who.isPlayer() && who.isCreative())) { if (Math.random() >= 0.2 * st.getEnchantmentLevel('horror:tough')) st.nbt.putInt('HobWear', wear + 1) }
}

// client only: the tab list entry (and so the skin) of the player a skinwalker copies
global.hSkinOf = entity => {
  try {
    let net = Java.loadClass('net.minecraft.client.Minecraft').getInstance().getConnection(), tag = entity.getCustomName(), hit = null
    if (net && tag) { let name = String(tag.getString()); net.getOnlinePlayers().forEach(i => { if (String(i.getProfile().getName()) == name) hit = i }) }
    return hit
  } catch (err) { return null }
}

// chests turn up as the one block, so they break about as fast as dirt (vanilla is 2.5)
BlockEvents.modification(event => { event.modify('minecraft:chest', b => { b.destroySpeed = 0.4 }) })

// lucky block spinner, drawn every frame so it stays smooth. Empty is false, a null in global crashes when read
global.HSPIN = false
// the vanilla text calls are ambiguous from a script, so this borrows the painter's. Width: the smallest one the whole name fits in
global.hSpinText = (g, mc, text, x, y, color) => {
  let PSE = Java.loadClass('dev.latvian.mods.kubejs.client.painter.screen.PaintScreenEventJS'), P = Java.loadClass('dev.latvian.mods.kubejs.client.painter.Painter'), ST = Java.loadClass('net.minecraft.network.chat.Style')
  let lo = 0, hi = 400, sp = mc.font.getSplitter()
  while (lo < hi) { let m = (lo + hi) >> 1; if (sp.plainIndexAtWidth(text, m, ST.EMPTY) >= text.length) hi = m; else lo = m + 1 }
  new PSE(mc, g, P.INSTANCE, 0).text(Text.of(text), Math.round(x - lo / 2), y, color, true)
}
global.hSpinDraw = event => {
  try {
    let s = global.HSPIN
    if (!s) return
    let mc = Client, g = event.getGuiGraphics(), w = event.getWindow().getGuiScaledWidth(), t = Date.now() - s.t0
    if (t > s.time + s.hold) { global.HSPIN = false; return }
    let cell = 22, half = 98, mid = Math.floor(w / 2), y = 46, k = Math.min(1, t / s.time), done = t >= s.time
    // fast at first, then crawls to a stop a little off centre and settles on the winner
    let pos = 4 + (s.win + s.off - 4) * (1 - Math.pow(1 - k, 4))
    if (done) pos = s.win + s.off * Math.max(0, 1 - (t - s.time) / 180)
    let at = Math.round(pos), colors = [0xFF5A1010 | 0, 0xFFC9CED6 | 0, 0xFF4CD964 | 0, 0xFF45B8FF | 0, 0xFFD468F0 | 0, 0xFFFFB020 | 0, 0xFFFF3B3B | 0]
    if (at != s.last) { s.last = at; if (!done) mc.player.playSound('minecraft:block.note_block.hat', 0.5, 0.9 + k * 0.5) }
    if (done && !s.rang) { s.rang = true; mc.player.playSound(s.list[s.win].c == 0 ? 'minecraft:block.anvil.land' : 'minecraft:entity.player.levelup', 0.6, s.list[s.win].c >= 4 ? 1.4 : 1) }
    g.fill(mid - half - 3, y - 3, mid + half + 3, y + 25, 0xFF0B0D10 | 0)
    g.fill(mid - half - 2, y - 2, mid + half + 2, y + 24, 0xFF3A3F47 | 0)
    g.fill(mid - half, y, mid + half, y + 22, 0xFF23272D | 0)
    g.enableScissor(mid - half, y, mid + half, y + 22)
    for (let i = Math.max(0, at - 5); i <= Math.min(s.list.length - 1, at + 5); i++) {
      let q = s.list[i], x = Math.round(mid + (i - pos) * cell - 10)
      g.fill(x, y + 1, x + 20, y + 21, done && i == s.win ? 0xFFFFD84A | 0 : 0xFF4A5059 | 0)
      g.fill(x + 1, y + 2, x + 19, y + 18, 0xFF3A3F47 | 0); g.fill(x + 1, y + 2, x + 19, y + 18, (colors[Math.min(6, q.c)] & 0x00FFFFFF) | (0x60 << 24))
      g.fill(x + 1, y + 18, x + 19, y + 20, colors[Math.min(6, q.c)])
      g.renderItem(q.st, x + 2, y + 2)
    }
    g.disableScissor()
    for (let i = 0; i < 4; i++) { g.fill(mid - 3 + i, y - 7 + i, mid + 4 - i, y - 6 + i, 0xFFFFC22E | 0); g.fill(mid - 3 + i, y + 28 - i, mid + 4 - i, y + 29 - i, 0xFFFFC22E | 0) }
    if (done) {
      let q = s.list[s.win], pose = g.pose(), grow = Math.min(1, (t - s.time) / 160)
      pose.pushPose(); pose.translate(mid, y + 52, 0); pose.scale(2.2 * grow, 2.2 * grow, 1); g.renderItem(q.st, -8, -8); pose.popPose()
      global.hSpinText(g, mc, q.name, mid, y + 74, colors[Math.min(6, q.c)]); if (q.tag) global.hSpinText(g, mc, q.tag, mid, y + 86, colors[Math.min(6, q.c)])
    } else global.hSpinText(g, mc, 'LUCKY BLOCK', mid, y - 17, 0xFFFFC22E | 0)
  } catch (err) { global.HSPIN = false; console.error('spinner: ' + err) }
}
if (Platform.isClientEnvironment()) ForgeEvents.onEvent('net.minecraftforge.client.event.RenderGuiEvent$Post', event => { global.hSpinDraw(event) })

// damage numbers: collected here, shown by the server script once a tick so a shotgun blast is one number
global.hDmgSeen = event => {
  let src = event.source.player, e = event.entity
  if (!global.hDmgAdd || !src || e.isPlayer() || event.amount <= 0) return
  global.hDmgAdd(e, event.amount, src)
}
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingDamageEvent', event => { global.hDmgSeen(event) })
global.hHeadSeen = event => { if (event.getLogicalSide().isServer() && event.isHeadShot() && event.getHurtEntity() && global.hHeadAdd) global.hHeadAdd(event.getHurtEntity()) }
ForgeEvents.onEvent('com.tacz.guns.api.event.common.EntityHurtByGunEvent$Post', event => { global.hHeadSeen(event) })

// jump scare: one face rushing at the screen, no flashing
global.HSCARE = false
global.hScareDraw = event => {
  try {
    let s = global.HSCARE; if (!s) return
    let t = (Date.now() - s.t0) / 750; if (t > 1) { global.HSCARE = false; return }
    let g = event.getGuiGraphics(), w = event.getWindow().getGuiScaledWidth(), h = event.getWindow().getGuiScaledHeight(), k = Math.min(1, t * 4), size = Math.round(h * (0.35 + 1.15 * k * k + t * 0.25))
    let x = Math.round(w / 2 - size / 2 + Math.sin(t * 40) * 5 * (1 - t)), y = Math.round(h / 2 - size / 2 + Math.cos(t * 33) * 5 * (1 - t))
    let pose = g.pose(); pose.pushPose(); pose.translate(0, 0, 400)
    g.fill(0, 0, w, h, 0xE6000000 | 0)
    g.blit(new ResourceLocation('horror:textures/gui/scare_' + s.face + '.png'), x, y, size, size, 0, 0, 64, 64, 64, 64)
    pose.popPose()
  } catch (err) { global.HSCARE = false; console.error('scare: ' + err) }
}
if (Platform.isClientEnvironment()) ForgeEvents.onEvent('net.minecraftforge.client.event.RenderGuiEvent$Post', event => { global.hScareDraw(event) })

// client only: a Sort button on chest screens. Shop and enchant menus use the same screen, they have emeralds in the title
global.hSortButton = event => {
  try {
    let sc = event.getScreen(), CS = Java.loadClass('net.minecraft.client.gui.screens.inventory.ContainerScreen'), IS = Java.loadClass('net.minecraft.client.gui.screens.inventory.InventoryScreen')
    let B = Java.loadClass('net.minecraft.client.gui.components.Button'), own = () => Client.player.sendData('hob_sort', { own: true })
    // your own inventory, from E or under a chest. The hotbar stays as it is
    if (sc instanceof IS) { event.addListener(B.builder(Text.of('Sort'), b => own()).bounds(sc.getGuiLeft() + sc.getXSize() - 38, sc.getGuiTop() - 15, 36, 14).build()); return }
    if (!(sc instanceof CS) || String(sc.getTitle().getString()).indexOf('emeralds') >= 0) return
    event.addListener(B.builder(Text.of('Sort'), b => own()).bounds(sc.getGuiLeft() + sc.getXSize() - 38, sc.getGuiTop() + sc.getYSize() - 95, 36, 12).build())
    event.addListener(B.builder(Text.of('Sort'), b => Client.player.sendData('hob_sort', {})).bounds(sc.getGuiLeft() + sc.getXSize() - 38, sc.getGuiTop() - 15, 36, 14).build())
    let SC = Java.loadClass('net.minecraft.client.gui.screens.Screen'), TT = Java.loadClass('net.minecraft.client.gui.components.Tooltip')
    event.addListener(B.builder(Text.of('Fill'), b => Client.player.sendData('hob_fill', { all: SC.hasShiftDown() })).bounds(sc.getGuiLeft() + sc.getXSize() - 76, sc.getGuiTop() - 15, 36, 14).tooltip(TT.create(Text.of('Moves everything this chest already has some of. Hold Shift to move your whole inventory except the hotbar'))).build())
  } catch (err) { console.error('sort: ' + err) }
}
if (Platform.isClientEnvironment()) ForgeEvents.onEvent('net.minecraftforge.client.event.ScreenEvent$Init$Post', event => { global.hSortButton(event) })

// nobody online: mobs and animals stop where they are
global.HPAUSED = false
// and monsters hold still while a boss makes its entrance
global.HHOLD = false
global.hFreeze = event => { if (global.HPAUSED || (global.HHOLD && event.entity.getTags().contains('hob_night'))) event.setCanceled(true) }
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingEvent$LivingTickEvent', event => { global.hFreeze(event) })

// client only: guns get a frame in their rarity colour, in every slot and on the hotbar
global.HRARE = [0xFF8C929C | 0, 0xFF4CD964 | 0, 0xFF45B8FF | 0, 0xFFB45CFF | 0, 0xFFFFB020 | 0, 0xFFFF3B3B | 0]
global.hFrame = (g, st, x, y) => {
  if (st.isEmpty() || String(st.id) != 'tacz:modern_kinetic_gun' || !st.nbt) return
  let q = global.HGUNS[String(st.nbt.getString('GunId'))]; if (!q) return
  let c = global.HRARE[q.tier]
  g.fill(x - 1, y - 1, x + 17, y, c); g.fill(x - 1, y + 16, x + 17, y + 17, c); g.fill(x - 1, y, x, y + 16, c); g.fill(x + 16, y, x + 17, y + 16, c)
}
global.hFrameBar = event => {
  try {
    let p = Client.player; if (!p || p.isSpectator() || Client.options.hideGui) return
    let w = event.getWindow(), x = Math.floor(w.getGuiScaledWidth() / 2) - 88, y = w.getGuiScaledHeight() - 19
    for (let i = 0; i < 9; i++) global.hFrame(event.getGuiGraphics(), p.inventory.getItem(i), x + i * 20, y)
  } catch (err) { if (!global.HFERR) console.error('frame: ' + err); global.HFERR = true }
}
global.hFrameMenu = event => {
  try { event.getContainerScreen().getMenu().slots.forEach(q => { if (q.isActive()) global.hFrame(event.getGuiGraphics(), q.getItem(), q.x, q.y) }) }
  catch (err) { if (!global.HFERR) console.error('frame: ' + err); global.HFERR = true }
}
if (Platform.isClientEnvironment()) {
  ForgeEvents.onEvent('net.minecraftforge.client.event.RenderGuiEvent$Post', event => { global.hFrameBar(event) })
  ForgeEvents.onEvent('net.minecraftforge.client.event.ContainerScreenEvent$Render$Foreground', event => { global.hFrameMenu(event) })
}

// fire rate, stability, headshot and piercing change the gun itself. Runs on both sides whenever a gun is drawn or upgraded
let $GP = Java.loadClass('com.tacz.guns.api.GunProperties'), $Int = Java.loadClass('java.lang.Integer'), $Float = Java.loadClass('java.lang.Float'), $Mod = Java.loadClass('com.tacz.guns.resource.pojo.data.attachment.Modifier')
let $Pair = Java.loadClass('com.tacz.guns.api.modifier.ParameterizedCachePair'), $List = Java.loadClass('java.util.ArrayList'), $Map = Java.loadClass('java.util.HashMap')
let hPropId = n => String(Java.loadClass('com.tacz.guns.resource.modifier.custom.' + n).ID)
global.hGunProps = event => {
  try {
    let st = event.getGunItem(), c = event.getCacheProperty(), up = k => st.getEnchantmentLevel('horror:' + k), rate = up('fire_rate'), calm = up('stability'), head = up('headshot'), pierce = up('pierce')
    if (rate > 0) c.setCache($GP.ROUNDS_PER_MINUTE, $Int.valueOf(String(Math.round(Number(c.getCache(hPropId('RpmModifier'))) * (1 + 0.12 * rate)))))
    if (head > 0) c.setCache($GP.HEADSHOT_MULTIPLIER, $Float.valueOf(String(Number(c.getCache(hPropId('HeadShotModifier'))) * (1 + 0.25 * head))))
    if (pierce > 0) c.setCache($GP.PIERCE, $Int.valueOf(String(Math.round(Number(c.getCache(hPropId('PierceModifier')))) + pierce)))
    if (calm > 0) {
      let k = 1 - 0.25 * calm, list = () => { let m = new $Mod(); m.setPercent(-0.25 * calm); let l = new $List(); l.add(m); return l }
      c.setCache($GP.RECOIL, $Pair.of(list(), list(), $Float.valueOf('0'), $Float.valueOf('0')))
      let was = c.getCache(hPropId('InaccuracyModifier')), now = new $Map(); was.keySet().forEach(t => { now.put(t, $Float.valueOf(String(Number(was.get(t)) * k))) }); c.setCache($GP.INACCURACY, now)
    }
  } catch (err) { if (!global.HPERR) console.error('gun upgrades: ' + err); global.HPERR = true }
}
ForgeEvents.onEvent('com.tacz.guns.api.event.common.AttachmentPropertyEvent', event => { global.hGunProps(event) })
// big magazine: a full reload takes more out of the gun's own reserve. Guns with tiny magazines get one round a level
let $ADU = Java.loadClass('com.tacz.guns.util.AttachmentDataUtils'), $TacApi = Java.loadClass('com.tacz.guns.api.TimelessAPI'), $ResLoc = Java.loadClass('net.minecraft.resources.ResourceLocation')
global.hMagMore = (base, l) => l > 0 ? Math.max(l, Math.round(base * 0.25 * l)) : 0
global.hBigMag = event => {
  try {
    let p = event.getEntity(), st = event.getGunItemStack(); if (!event.getLogicalSide().isServer() || !p.isPlayer() || !st.nbt) return
    let l = st.getEnchantmentLevel('horror:big_mag'); if (l < 1) return
    let base = Number($ADU.getAmmoCountWithAttachment(st, $TacApi.getCommonGunIndex(new $ResLoc(String(st.nbt.getString('GunId')))).get().getGunData())), now = st.nbt.getInt('GunCurrentAmmoCount'), left = st.nbt.getInt('DummyAmmo')
    // an interrupted reload gets nothing extra
    if (now < base) return
    let add = Math.min(base + global.hMagMore(base, l) - now, p.isCreative() ? 9999 : left); if (add < 1) return
    st.nbt.putInt('GunCurrentAmmoCount', now + add); if (!p.isCreative()) st.nbt.putInt('DummyAmmo', left - add)
  } catch (err) { if (!global.HMERR) console.error('big magazine: ' + err); global.HMERR = true }
}
ForgeEvents.onEvent('com.tacz.guns.api.event.common.GunFinishReloadEvent', event => { global.hBigMag(event) })
// an upgrade on the gun in hand counts right away
let $APM = Java.loadClass('com.tacz.guns.resource.modifier.AttachmentPropertyManager')
global.hFresh = (p, seen, key) => {
  let st = p.mainHandItem; if (String(st.id) != 'tacz:modern_kinetic_gun' || !st.nbt) return
  let now = String(st.nbt.getString('GunId')) + String(st.nbt.get('Enchantments')); if (seen[key] === now) return
  seen[key] = now; $APM.postChangeEvent(p, st)
}

// client only: the boss entrance. Black bars close in, the view darkens with every heartbeat, then the name slams in and the camera shakes
global.HBOSS = false
global.hBossDraw = event => {
  try {
    let s = global.HBOSS; if (!s) return
    let t = (Date.now() - s.t0) / 50; if (t > s.end) { global.HBOSS = false; return }
    let mc = Client, g = event.getGuiGraphics(), w = event.getWindow().getGuiScaledWidth(), h = event.getWindow().getGuiScaledHeight(), pose = g.pose()
    let ease = v => { v = Math.max(0, Math.min(1, v)); return 1 - (1 - v) * (1 - v) * (1 - v) }, open = Math.min(ease(t / 14), ease((s.end - t) / 14)), bar = Math.round(h * 0.13 * open)
    // dark before it arrives, clears quickly after
    let dark = t < s.rise ? 0.25 + 0.6 * (t / s.rise) * (t / s.rise) : 0.85 * Math.max(0, 1 - (t - s.rise) / 9)
    if (t < 10) dark *= t / 10
    pose.pushPose(); pose.translate(0, 0, 300)
    g.fill(0, 0, w, h, (Math.round(dark * 255) << 24) | 0x0A0003)
    g.fill(0, 0, w, bar, 0xFF000000 | 0); g.fill(0, h - bar, w, h, 0xFF000000 | 0)
    if (t >= s.rise) {
      let k = t - s.rise, grow = 3 + 2.5 * Math.max(0, 1 - k / 5), shake = Math.max(0, 1 - k / 20) * 3
      if (t < s.end - 8) {
        pose.pushPose(); pose.translate(w / 2 + (Math.random() - 0.5) * shake, h * 0.3 + (Math.random() - 0.5) * shake, 0); pose.scale(grow, grow, 1); global.hSpinText(g, mc, s.name, 0, -4, 0xFFE0202C | 0); pose.popPose()
        if (k > 12) global.hSpinText(g, mc, s.sub, w / 2, Math.round(h * 0.3 + 20), 0xFFE8E8E8 | 0)
      }
    }
    pose.popPose()
  } catch (err) { global.HBOSS = false; console.error('boss: ' + err) }
}
global.hBossShake = event => {
  let s = global.HBOSS; if (!s) return
  let k = (Date.now() - s.t0) / 50 - s.rise; if (k < 0 || k > 30) return
  let a = (1 - k / 30) * 1.6, v = Date.now() / 1000
  event.setRoll(event.getRoll() + Math.sin(v * 47) * a); event.setPitch(event.getPitch() + Math.sin(v * 61) * a * 0.6)
}
if (Platform.isClientEnvironment()) {
  ForgeEvents.onEvent('net.minecraftforge.client.event.RenderGuiEvent$Post', event => { global.hBossDraw(event) })
  ForgeEvents.onEvent('net.minecraftforge.client.event.ViewportEvent$ComputeCameraAngles', event => { global.hBossShake(event) })
}
