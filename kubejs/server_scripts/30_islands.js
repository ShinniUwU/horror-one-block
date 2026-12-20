// Loot islands: ten different ones, one rises per dawn, each only once. Plus the scenery around the trader, anvil and enchanting islands.
// Uses the helpers from 10_horror.js. Coordinates in a design are relative to the middle of the island, y 0 is the ground, the chest stands at 0 1 0

// every design gets S: set(x, y, z, id), ground checks and a few building bricks
function hSketch(seed) {
  let S = { b: {}, r: hRng(seed) }
  S.key = (x, y, z) => x + ',' + y + ',' + z
  S.set = (x, y, z, id) => { S.b[S.key(x, y, z)] = [x, y, z, id] }
  S.has = (x, y, z) => !!S.b[S.key(x, y, z)]
  S.any = list => list[Math.floor(S.r() * list.length)]
  S.box = (x1, y1, z1, x2, y2, z2, id) => { for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) S.set(x, y, z, id) }
  // on the ground only, so nothing floats over the edge. The chest keeps its space
  S.on = (x, z, id, y) => { if (S.has(x, 0, z) && !S.has(x, y || 1, z) && Math.abs(x) + Math.abs(z) > 1) S.set(x, y || 1, z, id) }
  S.pillar = (x, z, h, id, top) => { if (!S.has(x, 0, z)) return; for (let y = 1; y <= h; y++) S.set(x, y, z, id); if (top) S.set(x, h + 1, z, top) }
  S.scatter = (n, ids) => { for (let i = 0; i < n; i++) { let x = Math.floor(S.r() * 15) - 7, z = Math.floor(S.r() * 15) - 7; S.on(x, z, S.any(ids)) } }
  S.rock = (cx, cz, size, ids) => { for (let x = -size; x <= size; x++) for (let z = -size; z <= size; z++) for (let y = 0; y <= size; y++) if (x * x + z * z + y * y * 1.3 <= size * size + S.r() * 1.5 && S.has(cx + x, 0, cz + z)) S.set(cx + x, 1 + y, cz + z, S.any(ids)) }
  S.ball = (cx, cy, cz, size, ids, part) => { for (let x = -size; x <= size; x++) for (let y = -size; y <= size; y++) for (let z = -size; z <= size; z++) if (x * x + y * y + z * z <= size * size + 0.8 && S.r() < (part || 1) && !S.has(cx + x, cy + y, cz + z)) S.set(cx + x, cy + y, cz + z, S.any(ids)) }
  // dead tree: crooked trunk, a few bare arms
  S.dead = (x, z, h, log) => {
    let cx = x, cz = z; if (!S.has(x, 0, z)) return
    for (let y = 1; y <= h; y++) { S.set(cx, y, cz, log); if (y == Math.floor(h * 0.6)) { cx += S.any([-1, 0, 1]); S.set(cx, y, cz, log) } }
    ;[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(v => { if (S.r() < 0.7) { let y = Math.floor(h * (0.55 + S.r() * 0.4)), len = 1 + Math.floor(S.r() * 2); for (let k = 1; k <= len; k++) S.set(cx + v[0] * k, y + (k > 1 ? 1 : 0), cz + v[1] * k, log) } })
  }
  // the body: wavy outline, a worn edge, and roots of rock hanging into the void
  S.land = (size, tops, mids, bits, share) => {
    let a = S.r() * 6, b = S.r() * 6, c = S.r() * 6
    for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) {
      let d = Math.sqrt(x * x + z * z), w = Math.atan2(z, x), edge = size + 0.75 * Math.sin(3 * w + a) + 0.5 * Math.sin(5 * w + b); if (d > edge) continue
      let near = 1 - d / edge, deep = 1 + Math.round(near * 6 + 1.3 * Math.sin(x * 0.9 + c) * Math.cos(z * 0.8 + a) + S.r()), low = near < 0.14 && S.r() < 0.55 ? -1 : 0
      for (let y = low; y >= -Math.max(1, deep); y--) S.set(x, y, z, y == low ? S.any(tops) : S.r() < share ? S.any(bits) : S.any(mids))
      if (near > 0.15 && S.r() < 0.07) { let y0 = -Math.max(1, deep) - 1; for (let k = 0; k < 2 + S.r() * 3; k++) S.set(x, y0 - k, z, S.any(mids)) }
    }
  }
  return S
}

// the order matters: worlds that already have some islands go on from where they are
let H_ISLES = [
  { name: 'Ore Rock', build: S => {
    S.land(7.2, ['stone', 'stone', 'andesite', 'cobblestone', 'coarse_dirt'], ['stone', 'stone', 'andesite', 'tuff'], ['iron_ore', 'coal_ore', 'gold_ore', 'iron_ore', 'lapis_ore'], 0.14)
    S.rock(4, -4, 3, ['stone', 'andesite', 'stone', 'iron_ore', 'coal_ore']); S.rock(-5, 3, 2, ['cobblestone', 'stone', 'gold_ore', 'mossy_cobblestone']); S.rock(4, 5, 1, ['stone', 'coal_ore'])
    // an old mine gallery
    for (let x = -5; x <= -3; x += 2) { S.pillar(x, -5, 3, 'oak_log'); S.pillar(x, -2, 3, 'oak_log'); for (let z = -5; z <= -2; z++) S.set(x, 4, z, 'oak_planks') }
    for (let z = -5; z <= -2; z++) S.set(-4, 4, z, 'oak_planks')
    for (let z = -6; z <= 3; z++) S.on(-4, z, 'rail')
    S.set(-5, 3, -4, 'cobweb'); S.set(-3, 3, -3, 'cobweb'); S.on(-2, -5, 'barrel'); S.on(-2, -4, 'cobblestone_wall'); S.scatter(9, ['cobblestone_wall', 'stone', 'raw_iron_block', 'cobblestone'])
  } },
  { name: 'Lost Armory', guns: 2, build: S => {
    S.land(7.3, ['stone_bricks', 'cracked_stone_bricks', 'mossy_stone_bricks', 'grass_block', 'cobblestone'], ['stone', 'cobblestone', 'stone_bricks'], ['mossy_stone_bricks', 'iron_ore', 'coal_ore'], 0.12)
    // broken walls around a courtyard, open to the south
    let B = ['stone_bricks', 'stone_bricks', 'cracked_stone_bricks', 'mossy_stone_bricks']
    for (let i = -5; i <= 5; i++) [[i, -5], [-5, i], [5, i]].forEach(q => { if (!S.has(q[0], 0, q[1])) return; let h = 1 + Math.floor(S.r() * 4); for (let y = 1; y <= h; y++) S.set(q[0], y, q[1], y == 2 && i % 3 == 0 ? 'iron_bars' : S.any(B)) })
    ;[[-5, -5], [5, -5], [-5, 4], [5, 4]].forEach(q => { let x = q[0] > 0 ? 4 : -4, z = q[1] > 0 ? 4 : -4, h = 4 + Math.floor(S.r() * 4); for (let y = 1; y <= h; y++) S.set(x, y, z, S.any(B)); S.set(x, h + 1, z, 'stone_brick_wall') })
    S.on(-3, -4, 'anvil'); S.on(-2, -4, 'smithing_table'); S.on(2, -4, 'barrel'); S.on(3, -4, 'barrel'); S.on(3, -4, 'barrel', 2); S.on(-4, -2, 'grindstone'); S.on(4, -1, 'target'); S.on(4, 1, 'target'); S.on(-4, 1, 'hay_block'); S.on(-4, 2, 'hay_block'); S.on(-3, 2, 'hay_block')
    S.on(1, -4, 'iron_block'); S.scatter(8, ['cobblestone', 'cobweb', 'stone_brick_slab', 'iron_bars', 'grass'])
  } },
  { name: 'Emerald Shrine', emeralds: 14, build: S => {
    S.land(7.3, ['moss_block', 'moss_block', 'grass_block', 'mossy_cobblestone'], ['mossy_cobblestone', 'stone', 'dirt'], ['emerald_ore', 'moss_block'], 0.08)
    ;[[-3, -3], [3, -3], [-3, 3], [3, 3]].forEach((q, i) => { let h = [5, 5, 3, 4][i]; S.pillar(q[0], q[1], h, 'mossy_stone_bricks', i < 2 ? 'chiseled_stone_bricks' : 'mossy_stone_brick_wall') })
    for (let x = -2; x <= 2; x++) S.set(x, 6, -3, 'mossy_stone_bricks')
    S.set(0, 7, -3, 'emerald_block'); S.set(-1, 5, -3, 'stone_brick_wall'); S.set(1, 5, -3, 'stone_brick_wall')
    for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) S.set(x, 0, z, (x + z) % 2 ? 'emerald_ore' : 'chiseled_stone_bricks')
    // pond, walled in by the ground around it
    for (let x = 4; x <= 5; x++) for (let z = -1; z <= 1; z++) { S.set(x, 0, z, 'water'); S.set(x, -1, z, 'clay') }
    for (let z = -2; z <= 2; z++) { S.set(6, 0, z, 'moss_block'); S.set(3, 0, z, 'moss_block') } S.set(4, 0, -2, 'moss_block'); S.set(5, 0, -2, 'moss_block'); S.set(4, 0, 2, 'moss_block'); S.set(5, 0, 2, 'moss_block')
    S.set(4, 1, 0, 'lily_pad')
    S.pillar(-5, 0, 4, 'oak_log'); S.ball(-5, 6, 0, 2, ['flowering_azalea_leaves', 'azalea_leaves', 'azalea_leaves'])
    S.scatter(26, ['grass', 'fern', 'moss_carpet', 'azalea', 'flowering_azalea', 'oxeye_daisy', 'lily_of_the_valley'])
  } },
  { name: 'Bone Yard', guns: 1, build: S => {
    S.land(7.3, ['soul_soil', 'soul_soil', 'coarse_dirt', 'podzol'], ['soul_soil', 'blackstone', 'stone'], ['bone_block', 'gold_ore', 'sculk'], 0.14)
    // ribs of something that did not fit in a grave
    ;[-5, -3, 3, 5].forEach((z, i) => { let h = [3, 5, 5, 4][i]; [-4, 4].forEach(x => { for (let y = 1; y <= h; y++) S.set(x, y, z, 'bone_block') }); [-3, 3].forEach(x => S.set(x, h + 1, z, 'bone_block')); [-2, 2].forEach(x => S.set(x, h + 1, z, 'bone_block')); if (i != 2) [-1, 1].forEach(x => S.set(x, h + 2, z, 'bone_block')) })
    for (let z = -6; z <= 5; z++) if (z % 4 != 1) S.set(0, 7 - Math.floor(Math.abs(z) / 3), z, 'bone_block')
    // graves
    ;[[-2, -2], [2, -2], [-2, 2], [2, 2], [6, 0], [-6, 0]].forEach(q => { if (!S.has(q[0], 0, q[1])) return; S.set(q[0], 0, q[1], 'podzol'); S.on(q[0], q[1], S.any(['mossy_cobblestone_wall', 'cobblestone_wall', 'stone_brick_wall'])) })
    S.on(-2, -3, 'skeleton_skull'); S.on(3, 1, 'skeleton_skull'); S.dead(6, -2, 5, 'dark_oak_log'); S.scatter(10, ['cobweb', 'bone_block', 'dead_bush', 'wither_rose'])
  } },
  { name: 'Nether Shard', build: S => {
    S.land(7.2, ['netherrack', 'netherrack', 'crimson_nylium', 'blackstone'], ['netherrack', 'blackstone', 'basalt'], ['nether_quartz_ore', 'nether_gold_ore', 'glowstone', 'magma_block', 'gilded_blackstone'], 0.14)
    ;[[-5, -3, 6], [-4, -4, 4], [-5, -4, 5], [5, 3, 5], [5, 4, 3], [4, 4, 4], [-3, 5, 3]].forEach(q => S.pillar(q[0], q[1], q[2], 'polished_basalt'))
    ;[[4, -3, 5], [-4, 2, 4]].forEach(q => { S.pillar(q[0], q[1], q[2], 'crimson_stem'); for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) { let far = Math.abs(x) + Math.abs(z); if (far < 4) S.set(q[0] + x, q[2] + 1, q[1] + z, far == 1 && x == 1 ? 'shroomlight' : 'nether_wart_block'); if (far == 3 && S.r() < 0.6) S.set(q[0] + x, q[2], q[1] + z, 'nether_wart_block') } })
    // a gate that is long dead
    ;[-1, 0, 1, 2].forEach(x => { if (x != 1) S.set(x, 1, -5, 'crying_obsidian') }); for (let y = 1; y <= 4; y++) { S.set(-2, y, -5, 'crying_obsidian'); if (y < 3) S.set(2, y, -5, 'crying_obsidian') } S.set(-1, 5, -5, 'crying_obsidian'); S.set(-2, 5, -5, 'gilded_blackstone')
    S.scatter(16, ['crimson_roots', 'crimson_fungus', 'blackstone_wall', 'magma_block', 'crimson_roots'])
  } },
  { name: 'Frozen Wreck', guns: 1, build: S => {
    S.land(7.3, ['snow_block', 'snow_block', 'packed_ice'], ['packed_ice', 'packed_ice', 'blue_ice', 'stone'], ['diamond_ore', 'iron_ore', 'blue_ice'], 0.09)
    ;[[5, 4, 6], [6, 2, 4], [4, 5, 3], [-6, -2, 5], [-5, -4, 3], [6, -3, 3]].forEach(q => { S.pillar(q[0], q[1], q[2], 'packed_ice', 'ice'); S.on(q[0] - 1, q[1], 'packed_ice') })
    // half a ship stuck in the snow, bow up
    for (let z = -6; z <= -2; z++) { let up = z < -4 ? 1 : 0, w = z < -5 ? 1 : 2; for (let x = -w; x <= w; x++) S.set(x, 1 + up, z, 'spruce_planks'); [-w - 1, w + 1].forEach(x => { for (let y = 1 + up; y <= 3 + up; y++) if (S.r() < 0.85) S.set(x, y, z, y == 3 + up ? 'spruce_fence' : 'spruce_planks') }) }
    for (let y = 2; y <= 9; y++) S.set(0, y, -4, 'stripped_spruce_log')
    for (let x = -2; x <= 2; x++) { S.set(x, 8, -4, 'spruce_fence'); for (let y = 5; y <= 7; y++) if (x && S.r() < 0.75) S.set(x, y, -4, 'white_wool') } S.set(0, 8, -4, 'stripped_spruce_log')
    S.set(-1, 2, -3, 'barrel'); S.set(1, 2, -2, 'barrel'); S.set(2, 3, -5, 'cobweb'); S.on(-3, 3, 'spruce_log'); S.on(-4, 3, 'spruce_log'); S.scatter(22, ['snow', 'snow', 'snow', 'spruce_slab', 'ice'])
  } },
  { name: 'Rotten Orchard', emeralds: 8, build: S => {
    S.land(7.4, ['podzol', 'podzol', 'coarse_dirt', 'grass_block', 'rooted_dirt'], ['dirt', 'dirt', 'stone'], ['coal_ore', 'iron_ore', 'mud'], 0.1)
    ;[[-4, -4, 6], [4, -4, 7], [-5, 3, 5], [5, 2, 6]].forEach(q => S.dead(q[0], q[1], q[2], 'dark_oak_log'))
    // a field and the one who watches it
    for (let x = -2; x <= 2; x++) for (let z = 3; z <= 5; z++) if (S.has(x, 0, z) && x) S.on(x, z, S.any(['pumpkin', 'dead_bush', 'pumpkin', 'cobweb', 'sweet_berry_bush']))
    S.pillar(0, 4, 2, 'oak_fence', 'carved_pumpkin'); S.set(-1, 2, 4, 'oak_fence'); S.set(1, 2, 4, 'oak_fence'); S.set(0, 2, 4, 'hay_block')
    // shed
    for (let x = -2; x <= 2; x++) for (let z = -6; z <= -3; z++) { let wall = Math.abs(x) == 2 || z == -6; for (let y = 1; y <= 3; y++) if (wall && S.r() < 0.88) S.set(x, y, z, y == 2 && !x ? 'air' : Math.abs(x) == 2 && (z == -6 || z == -3) ? 'dark_oak_log' : 'oak_planks'); if (S.r() < 0.8) S.set(x, 4, z, 'dark_oak_planks') }
    S.on(1, -5, 'barrel'); S.on(-1, -5, 'hay_block'); S.on(-1, -4, 'composter'); S.scatter(20, ['dead_bush', 'fern', 'grass', 'brown_mushroom', 'oak_fence'])
  } },
  { name: 'Sunken Temple', guns: 1, emeralds: 8, build: S => {
    S.land(7.4, ['prismarine', 'prismarine_bricks', 'prismarine', 'mossy_cobblestone'], ['prismarine', 'stone', 'dark_prismarine'], ['gold_ore', 'lapis_ore', 'lapis_ore'], 0.12)
    for (let x = -3; x <= 3; x++) for (let z = -5; z <= 3; z++) if (Math.abs(x) < 3 || z % 2) S.set(x, 0, z, (x + z) % 2 ? 'prismarine_bricks' : 'dark_prismarine')
    ;[-5, -3, -1, 1, 3].forEach((z, i) => [-3, 3].forEach((x, j) => { let h = (i + j) % 4 == 3 ? 2 : 5; S.pillar(x, z, h, 'prismarine_bricks', h > 4 ? 'dark_prismarine' : 'prismarine_wall') }))
    for (let x = -2; x <= 2; x++) for (let z = -5; z <= -3; z++) S.set(x, 6, z, 'dark_prismarine'); for (let x = -1; x <= 1; x++) S.set(x, 7, -4, 'dark_prismarine'); S.set(0, 8, -4, 'sea_lantern')
    for (let x = -1; x <= 1; x++) for (let y = 1; y <= 3; y++) S.set(x, y, -5, y == 2 && !x ? 'gold_block' : 'prismarine_bricks')
    // two basins inside the rim
    ;[-5, 5].forEach(x => { for (let z = -1; z <= 1; z++) { S.set(x, 0, z, 'water'); S.set(x, -1, z, 'prismarine'); S.set(x > 0 ? 6 : -6, 0, z, 'prismarine_bricks'); S.set(x > 0 ? 4 : -4, 0, z, 'prismarine_bricks') } S.set(x, 0, -2, 'prismarine_bricks'); S.set(x, 0, 2, 'prismarine_bricks') })
    S.scatter(12, ['moss_carpet', 'prismarine_wall', 'moss_carpet', 'prismarine_slab', 'cobweb'])
  } },
  { name: 'Mushroom Hollow', emeralds: 6, build: S => {
    S.land(7.4, ['mycelium', 'mycelium', 'podzol', 'mycelium'], ['dirt', 'dirt', 'stone'], ['coal_ore', 'iron_ore', 'lapis_ore'], 0.1)
    let cap = (x, z, h, w, id) => { S.pillar(x, z, h, 'mushroom_stem'); for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) { let c = Math.abs(a) == w && Math.abs(b) == w; if (!c) S.set(x + a, h + 1, z + b, id); if (id == 'red_mushroom_block' && !c && (Math.abs(a) == w || Math.abs(b) == w)) S.set(x + a, h, z + b, id) } }
    cap(-4, -3, 7, 3, 'red_mushroom_block'); cap(4, -4, 5, 2, 'brown_mushroom_block'); cap(4, 4, 8, 3, 'brown_mushroom_block'); cap(-4, 4, 4, 2, 'red_mushroom_block'); cap(0, -6, 3, 1, 'red_mushroom_block')
    // somebody lived in the red one
    S.set(-4, 1, -2, 'spruce_trapdoor'); S.on(-2, -3, 'barrel'); S.on(-2, -4, 'crafting_table'); S.scatter(30, ['red_mushroom', 'brown_mushroom', 'brown_mushroom', 'moss_carpet', 'fern'])
  } },
  { name: 'Crystal Rock', guns: 1, emeralds: 10, build: S => {
    S.land(7.3, ['calcite', 'calcite', 'smooth_basalt', 'tuff'], ['smooth_basalt', 'calcite', 'tuff'], ['amethyst_block', 'amethyst_block', 'lapis_ore', 'emerald_ore'], 0.16)
    // leaning crystals
    ;[[-4, -4, 8, 0.25, 0.2], [4, -5, 6, -0.2, 0.1], [5, 3, 9, -0.3, -0.1], [-5, 3, 5, 0.1, -0.3], [0, 6, 4, 0, -0.2], [-6, -1, 4, 0.2, 0]].forEach(q => { for (let y = 0; y <= q[2]; y++) { let x = Math.round(q[0] + y * q[3]), z = Math.round(q[1] + y * q[4]), wide = y < q[2] * 0.6; S.set(x, y, z, 'amethyst_block'); if (wide) { S.set(x + 1, y, z, S.any(['amethyst_block', 'purple_stained_glass'])); S.set(x, y, z + 1, S.any(['amethyst_block', 'magenta_stained_glass'])) } if (y == q[2]) S.set(x, y + 1, z, 'amethyst_cluster') } })
    S.scatter(22, ['amethyst_cluster', 'large_amethyst_bud', 'medium_amethyst_bud', 'small_amethyst_bud', 'calcite'])
  } }
]
let H_SLOTS = [[26, -26], [-26, 26], [-26, -26], [44, -30], [-44, 30], [-44, -30], [30, -48], [-30, 48], [-30, -48], [30, 50]]
function hIslePos(k) { let s = H_SLOTS[k]; return [20 + s[0], 62 + (k * 5) % 7, s[1]] }
// bottom to top over about three seconds. onlyAir keeps everything that is already there
function hRaise(server, at, S, onlyAir, done) {
  let l = server.overworld(), list = Object.keys(S.b).map(k => S.b[k]).sort((p, q) => p[1] - q[1] + (p[3] == 'water' ? 0.5 : 0) - (q[3] == 'water' ? 0.5 : 0)), per = Math.ceil(list.length / 30), gems = hGems(server)
  for (let i = 0; i < 30; i++) {
    let part = list.slice(i * per, (i + 1) * per)
    server.scheduleInTicks(1 + i * 2, () => {
      part.forEach(q => {
        let b = l.getBlock(at[0] + q[0], at[1] + q[1], at[2] + q[2]), id = q[3] == 'diamond_ore' && !gems ? 'lapis_ore' : q[3]
        if (id == 'air' || (onlyAir && b.id != 'minecraft:air')) return
        b.set('minecraft:' + id)
      })
      if (!onlyAir && part.length) hCmd(server, 'execute in minecraft:overworld run particle minecraft:cloud ' + at[0] + ' ' + (at[1] + part[0][1]) + ' ' + at[2] + ' 5 0.5 5 0.02 30')
    })
  }
  server.scheduleInTicks(64, () => {
    // grass, buds and rails let go when a neighbour changes, so nothing is left lying around
    if (!onlyAir) hCmd(server, 'execute in minecraft:overworld positioned ' + at.join(' ') + ' run kill @e[type=minecraft:item,distance=..14]')
    if (done) done()
  })
}
function hIsle(server, n) {
  let d = server.persistentData, k = d.getInt('hob_isles')
  // all ten are out: nothing rises twice
  if (k >= H_SLOTS.length) return false
  let type = H_ISLES[k], at = hIslePos(k), s = H_SLOTS[k], S = hSketch(k * 977 + 5), ow = c => hCmd(server, 'execute in minecraft:overworld run ' + c), dir = (s[1] < 0 ? 'north' : 'south') + (s[0] < 0 ? 'west' : 'east')
  d.putInt('hob_isles', k + 1); d.putBoolean('hob_isle2_' + k, true); type.build(S)
  for (let y = 1; y < 4; y++) delete S.b[S.key(0, y, 0)]
  hRaise(server, at, S, false, () => {
    ow('setblock ' + at[0] + ' ' + (at[1] + 1) + ' ' + at[2] + ' minecraft:chest' + hLoot(type, n, hGems(server)) + ' replace')
    ow('summon minecraft:text_display ' + (at[0] + 0.5) + ' ' + (at[1] + 11) + ' ' + (at[2] + 0.5) + ' {billboard:"center",see_through:1b,shadow:1b,view_range:2f,brightness:{sky:15,block:15},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[2f,2f,2f]},text:' + JSON.stringify(JSON.stringify({ text: type.name, color: 'aqua', bold: true })) + '}')
  })
  hTitle(server, 'NEW ISLAND', 'aqua', type.name + ', ' + dir + '. Bridge to it.'); hSound(server, 'minecraft:block.end_portal.spawn', 0.4, 1.4)
  return true
}

// ---------- scenery for the islands that are always there
let H_SCENES = {
  hob_ench: [H_ENCH, S => {
    S.land(6.3, ['deepslate_tiles', 'cracked_deepslate_tiles', 'polished_blackstone'], ['obsidian', 'blackstone', 'smooth_basalt'], ['amethyst_block'], 0.15)
    ;[[5, -3, 5], [5, 3, 5], [-5, -3, 6], [-5, 3, 6]].forEach(q => S.pillar(q[0], q[1], q[2], 'polished_blackstone_bricks', 'amethyst_cluster'))
    for (let z = -2; z <= 2; z++) { S.set(-5, 6, z, 'polished_blackstone_bricks'); if (Math.abs(z) == 1) S.set(-5, 5, z, 'chain') }
    ;[[-3, -3], [-3, 3], [-4, 0]].forEach(q => { S.on(q[0], q[1], 'bookshelf'); S.on(q[0], q[1], 'bookshelf', 2); S.on(q[0], q[1], S.any(['bookshelf', 'amethyst_cluster']), 3) })
    S.on(0, -5, 'amethyst_block'); S.on(0, -5, 'amethyst_cluster', 2); S.on(0, 5, 'amethyst_block'); S.on(0, 5, 'amethyst_cluster', 2); S.on(3, -4, 'lectern'); S.on(3, 4, 'cobweb')
  }],
  hob_anvil: [H_ANVIL, S => {
    S.land(6.3, ['polished_andesite', 'cobblestone', 'smooth_stone', 'gravel'].slice(0, 3), ['stone', 'andesite', 'tuff'], ['iron_ore', 'coal_ore'], 0.12)
    // open smithy: posts, a worn roof, a brick chimney
    ;[[-4, -4], [4, -4], [-4, 4], [4, 4]].forEach(q => S.pillar(q[0], q[1], 5, 'spruce_log'))
    for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) if ((Math.abs(z) > 2 || x > 3) && S.r() < 0.9) S.set(x, Math.abs(z) > 4 ? 5 : 6, z, (x + z) % 5 == 0 ? 'spruce_planks' : 'dark_oak_planks')
    for (let y = 1; y <= 9; y++) { S.set(5, y, 0, 'bricks'); if (y < 4) { S.set(5, y, -1, 'bricks'); S.set(5, y, 1, 'bricks') } } S.set(5, 10, 0, 'brick_wall')
    S.on(-4, -2, 'barrel'); S.on(-4, 2, 'coal_block'); S.on(-3, 4, 'coal_block'); S.on(0, -5, 'iron_bars'); S.on(1, -5, 'iron_bars'); S.on(4, -3, 'coal_block'); S.set(-3, 5, -3, 'chain'); S.set(3, 5, 3, 'chain')
  }],
  hob_stall: [H_STALL, S => {
    S.land(6.4, ['grass_block', 'grass_block', 'podzol', 'coarse_dirt'], ['dirt', 'dirt', 'stone'], ['coal_ore'], 0.06)
    S.pillar(-5, 3, 5, 'oak_log'); S.ball(-5, 7, 3, 2, ['oak_leaves'], 0.95)
    S.on(4, 2, 'hay_block'); S.on(4, 3, 'hay_block'); S.on(4, 3, 'hay_block', 2); S.on(5, 2, 'barrel'); S.on(5, 0, 'pumpkin'); S.on(-3, 4, 'barrel'); S.on(3, 4, 'composter')
    for (let x = -5; x <= 5; x++) S.on(x, 5, 'oak_fence')
    S.scatter(26, ['grass', 'grass', 'fern', 'dandelion', 'poppy', 'cornflower'])
    // keep the counter reachable
    for (let x = -2; x <= 2; x++) for (let z = -4; z <= 3; z++) for (let y = 1; y <= 4; y++) delete S.b[S.key(x, y, z)]
  }]
}
// everything that exists but still has the old plain look gets the new one, around whatever players built there
function hScenery(server) {
  let d = server.persistentData, wait = 0
  Object.keys(H_SCENES).forEach((k, i) => { if (!d.getBoolean(k) || d.getBoolean(k + '_2')) return; d.putBoolean(k + '_2', true); let S = hSketch(i * 331 + 77); H_SCENES[k][1](S); server.scheduleInTicks(1 + 70 * wait++, () => hRaise(server, H_SCENES[k][0], S, true)) })
  for (let k = 0; k < Math.min(H_SLOTS.length, d.getInt('hob_isles')); k++) {
    if (d.getBoolean('hob_isle2_' + k)) continue
    d.putBoolean('hob_isle2_' + k, true); let S = hSketch(k * 977 + 5), at = hIslePos(k); H_ISLES[k % 6].build(S)  // the old ones repeated after six
   
    for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) for (let y = 1; y < 4; y++) delete S.b[S.key(x, y, z)]
    server.scheduleInTicks(1 + 70 * wait++, () => hRaise(server, at, S, true))
  }
}
