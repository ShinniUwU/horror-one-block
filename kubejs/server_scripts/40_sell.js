// Sell bin on the trader's counter: junk for emeralds, guns for emeralds or gun parts. Parts pay up to half of an upgrade.
// Uses the helpers from 10_horror.js and 20_extras.js. Values are in 64ths of an emerald, what is left over is kept per player
let H_SELL = {
  'minecraft:iron_ingot': 8, 'minecraft:gold_ingot': 16, 'minecraft:raw_iron': 8, 'minecraft:raw_gold': 16, 'minecraft:diamond': 64, 'minecraft:lapis_lazuli': 2,
  'minecraft:ender_pearl': 32, 'minecraft:blaze_powder': 8, 'minecraft:golden_apple': 64, 'minecraft:enchanted_golden_apple': 640, 'minecraft:totem_of_undying': 512,
  'minecraft:netherite_ingot': 640, 'minecraft:ancient_debris': 128, 'minecraft:iron_block': 48, 'minecraft:gold_block': 96, 'minecraft:raw_gold_block': 64,
  'minecraft:diamond_block': 576, 'minecraft:diamond_ore': 32, 'minecraft:emerald_ore': 32, 'minecraft:gold_ore': 6, 'minecraft:iron_ore': 4,
  'tacz:ammo': 2, 'tacz:ammo_box': 64, 'tacz:attachment': 192, 'horror:ammo_crate': 128, 'horror:repair_kit': 64
}
let $BlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')
// never: money, and things that hold other things
let H_KEEP = /^minecraft:emerald(_block)?$|backpack|shulker_box|bundle/
let H_GUN_SELL = [2, 4, 6, 10, 15, 16], H_GUN_PARTS = [3, 6, 10, 15, 22, 30]
function hOneBlock() { let ids = {}; global.HZONES.forEach(z => Object.keys(z[3]).forEach(k => { ids[k.indexOf(':') > 0 ? k : 'minecraft:' + k] = 1 })); return ids }
function hGunOf(st) { return String(st.id) == 'tacz:modern_kinetic_gun' && st.nbt ? global.HGUNS[String(st.nbt.getString('GunId'))] : null }
function hUps(st) { let n = 0, c = hLevels(st); Object.keys(c).forEach(k => { n += c[k] }); return n }
// what one stack is worth, in 64ths
function hWorth(st) {
  let id = String(st.id); if (st.isEmpty() || H_KEEP.test(id) || (st.nbt && st.nbt.contains('BlockEntityTag'))) return 0
  let g = hGunOf(st); if (g) return H_GUN_SELL[g.tier] * 64
  let each = H_SELL[id] || (st.getItem() instanceof $BlockItem ? 2 : 4)
  return each * st.count
}
function hParts(st) { let g = hGunOf(st); return g ? H_GUN_PARTS[g.tier] + hUps(st) * 2 : 0 }
function hEm(v) { let e = v / 64; return (e >= 10 || e == Math.floor(e) ? Math.floor(e) : e.toFixed(1)) + ' emerald' + (e == 1 ? '' : 's') }
// pay out whole emeralds, keep the crumbs for next time
function hPayOut(pl, v) {
  let all = hNum(pl, 'sellbits') + v, em = Math.floor(all / 64); hSetNum(pl, 'sellbits', all % 64)
  for (let left = em; left > 0; left -= 64) pl.give(Item.of('minecraft:emerald', Math.min(64, left)))
  return em
}
function hSellMenu(pl) {
  let inv = pl.inventory, list = [], one = hOneBlock(), bulk = 0, bulkN = 0
  for (let i = 0; i < 36; i++) { let st = inv.getItem(i), v = hWorth(st); if (v > 0) list.push([i, v, st.copy()]); if (v > 0 && one[String(st.id)] && !hGunOf(st)) { bulk += v; bulkN += st.count } }
  let parts = hNum(pl, 'parts')
  hMenu(pl, '§fSell bin   ' + hGold(pl) + ' emeralds   ' + parts + ' gun parts', gui => {
    list.forEach((q, k) => gui.slot(k % 9, Math.floor(k / 9), s => {
      // the menu borrows the inventory while it opens, so the picture is taken before
      let st = q[2], was = String(st.id), n = st.count, g = hGunOf(st), lines = [['Left click: sell for ' + hEm(q[1]), 'green']]
      if (g) { lines.push(['Right click: scrap for ' + hParts(st) + ' gun parts', 'aqua']); if (hUps(st)) lines.push(['This gun has upgrades!', 'red']) }
      s.item = hIcon(st, (n > 1 ? n + ' ' : '') + (g ? H_RARE[g.tier][0] + ' ' : '') + hItemName(st), g ? H_RARE[g.tier][1] : 'white', lines)
      let same = () => { let now = inv.getItem(q[0]); return String(now.id) == was && now.count == n }
      s.leftClicked = e => {
        if (!same()) { hSellMenu(pl); return }
        inv.setItem(q[0], Item.empty); let em = hPayOut(pl, q[1])
        hSoundTo(pl, 'minecraft:entity.villager.yes'); hBar(pl, 'Sold for ' + em + ' emeralds', 'green'); hSellMenu(pl)
      }
      if (g) s.rightClicked = e => {
        if (!same()) { hSellMenu(pl); return }
        let p = hParts(inv.getItem(q[0])); inv.setItem(q[0], Item.empty); hSetNum(pl, 'parts', hNum(pl, 'parts') + p)
        hSoundTo(pl, 'minecraft:block.anvil.destroy', 1.3); hBar(pl, '+' + p + ' gun parts, they make upgrades cheaper', 'aqua'); hSellMenu(pl)
      }
    }))
    gui.slot(0, 5, s => { s.item = hIcon(Item.of('minecraft:iron_nugget', Math.max(1, Math.min(64, parts))), parts + ' gun parts', 'aqua', [['Scrap guns here to get them', 'gray'], ['At the enchanting island they pay', 'gray'], ['up to half of every upgrade', 'gray']]) })
    gui.slot(4, 5, s => {
      s.item = hIcon(Item.of('minecraft:hopper'), 'Sell all one block blocks', 'gold', bulkN ? [[bulkN + ' blocks for ' + hEm(bulk), 'green']] : [['You have none', 'gray']])
      s.leftClicked = e => {
        let v = 0; for (let i = 0; i < 36; i++) { let st = inv.getItem(i); if (one[String(st.id)] && !hGunOf(st) && hWorth(st) > 0) { v += hWorth(st); inv.setItem(i, Item.empty) } }
        if (!v) return; let em = hPayOut(pl, v); hSoundTo(pl, 'minecraft:entity.villager.yes'); hBar(pl, 'Sold for ' + em + ' emeralds', 'green'); hSellMenu(pl)
      }
    })
    if (!list.length) gui.slot(4, 2, s => { s.item = hPane('gray', 'Nothing to sell', 'gray', [['Emeralds and backpacks stay with you', 'dark_gray']]) })
  }, 6)
}
// the three barrels on the counter
function hSellBin(b) { return String(b.id) == 'minecraft:barrel' && b.y == H_STALL[1] + 1 && b.z == H_STALL[2] && Math.abs(b.x - H_STALL[0]) <= 1 }
function hSellSign(server) {
  let d = server.persistentData; if (!d.getBoolean('hob_stall') || d.getBoolean('hob_sellsign')) return
  d.putBoolean('hob_sellsign', true)
  hCmd(server, 'execute in minecraft:overworld run summon minecraft:text_display ' + (H_STALL[0] + 0.5) + ' ' + (H_STALL[1] + 2.15) + ' ' + (H_STALL[2] - 0.6) + ' {billboard:"center",see_through:1b,shadow:1b,view_range:1f,brightness:{sky:15,block:15},' + hShape(0.9) + ',text:' + JSON.stringify(JSON.stringify({ text: 'SELL BIN', color: 'gold', bold: true })) + '}')
}
