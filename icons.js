/* Ícones pixel-art originais (12x12) do Fallen Lineage Index.
   Cada mapa usa caracteres -> cor da paleta. "." = transparente. */
const PIXEL_ICONS = {
  sword: {
    pal: { w: "#f4f6fa", a: "#a9b6c8", g: "#e0a33a", r: "#c0392b" },
    map: [
      ".........oo.",
      "........owwo",
      ".......owao.",
      "......owao..",
      ".....owao...",
      "..o.owao....",
      "..oowao.....",
      "...ogo......",
      "..ogoo......",
      ".ogo.oo.....",
      "oro.........",
      "oo.........."
    ]
  },
  dagger: {
    pal: { w: "#f4f6fa", a: "#a9b6c8", g: "#e0a33a", r: "#7b4bd6" },
    map: [
      "............",
      ".........oo.",
      "........owo.",
      ".......owao.",
      "......owao..",
      ".....owao...",
      "..o.owao....",
      "...owao.....",
      "...ogo......",
      "..ogo.......",
      ".oro........",
      ".oo........."
    ]
  },
  staff: {
    pal: { b: "#4fd1f5", w: "#e9fbff", c: "#9a6532" },
    map: [
      ".......ooo..",
      "......obbbo.",
      "......obwbo.",
      "......obbbo.",
      ".......ooo..",
      "......oco...",
      ".....oco....",
      "....oco.....",
      "...oco......",
      "..oco.......",
      ".oco........",
      ".oo........."
    ]
  },
  spear: {
    pal: { w: "#f4f6fa", a: "#a9b6c8", g: "#e0a33a", c: "#9a6532" },
    map: [
      ".........ooo",
      "........owwo",
      "........owao",
      ".......owao.",
      "......ogo...",
      ".....oco....",
      "....oco.....",
      "...oco......",
      "..oco.......",
      ".oco........",
      "oco.........",
      "oo.........."
    ]
  },
  lute: {
    pal: { c: "#b5773a", g: "#e0a33a" },
    map: [
      ".........oo.",
      "........ogo.",
      ".......oco..",
      "......oco...",
      ".....oco....",
      "..oooco.....",
      ".occcoo.....",
      "occocco.....",
      "occoocco....",
      ".occccco....",
      "..occco.....",
      "...ooo......"
    ]
  },
  bow: {
    pal: { c: "#a66a32", w: "#e8e2d0" },
    map: [
      "...oooo.....",
      "..occco.....",
      ".occoo.w....",
      ".oco...w....",
      "oco....w....",
      "oco....w....",
      "oco....w....",
      "oco....w....",
      ".oco...w....",
      ".occoo.w....",
      "..occco.....",
      "...oooo....."
    ]
  },
  quiver: {
    pal: { r: "#e25555", w: "#e8e2d0", c: "#7a4a24", g: "#e0a33a" },
    map: [
      ".r..r..r....",
      ".w..w..w....",
      ".w..w..w....",
      "oooooooooo..",
      "occcccccco..",
      "ocggggggco..",
      "occcccccco..",
      "occcccccco..",
      "ocggggggco..",
      "occcccccco..",
      ".oooooooo...",
      "............"
    ]
  },
  helm: {
    pal: { a: "#a9b6c8", w: "#f4f6fa", c: "#3a4558" },
    map: [
      "............",
      "....oooo....",
      "..ooaaaaoo..",
      ".oawaaaaaao.",
      ".oaaaaaaaao.",
      ".oaaaaaaaao.",
      ".ooooaaoooo.",
      ".oc.oaao.co.",
      ".oc.oaao.co.",
      ".oaaaaaaaao.",
      "..oooooooo..",
      "............"
    ]
  },
  armor: {
    pal: { a: "#a9b6c8", w: "#f4f6fa", g: "#e0a33a", c: "#5d6a80" },
    map: [
      ".ooo....ooo.",
      "oaaaooooaaao",
      "oaaaaaaaaaao",
      ".oawaaaaaao.",
      "..oaaaaaao..",
      "..oaaggaao..",
      "..oaaggaao..",
      "..oaaaaaao..",
      "..occcccco..",
      "..oaaaaaao..",
      "...oooooo...",
      "............"
    ]
  },
  boots: {
    pal: { a: "#9a6532", w: "#d9a46a", c: "#4a2d16" },
    map: [
      "............",
      "..oooo......",
      "..oaao......",
      "..oaao......",
      "..oaao......",
      "..oaao......",
      "..occo......",
      "..oaaoooo...",
      "..oaawaaao..",
      "..oaaaaaaao.",
      "..occccccco.",
      "..ooooooooo."
    ]
  },
  amulet: {
    pal: { g: "#e0a33a", r: "#e2445c", w: "#ffd6de" },
    map: [
      ".g........g.",
      "..g......g..",
      "...g....g...",
      "....g..g....",
      ".....oo.....",
      "....orro....",
      "...orwrro...",
      "...orrrro...",
      "...orrrro...",
      "....orro....",
      ".....oo.....",
      "............"
    ]
  },
  ring: {
    pal: { g: "#e0a33a", b: "#4fd1f5", w: "#e9fbff" },
    map: [
      "............",
      ".....oo.....",
      "....obbo....",
      "....owbo....",
      ".....oo.....",
      "...oggggo...",
      "..og....go..",
      "..og....go..",
      "..og....go..",
      "...oggggo...",
      "....oooo....",
      "............"
    ]
  },
  gem: {
    pal: { b: "#b06cf0", w: "#f3e6ff" },
    map: [
      "............",
      "...oooooo...",
      "..obbwbbbo..",
      ".obbwbbbbbo.",
      "oooooooooooo",
      ".obbbbbbbbo.",
      "..obbbbbbo..",
      "...obbbbo...",
      "....obbo....",
      ".....oo.....",
      "............",
      "............"
    ]
  },
  star: {
    pal: { g: "#f0b43c", w: "#fff4cf" },
    map: [
      ".....oo.....",
      "....oggo....",
      "....oggo....",
      "ooooggggoooo",
      ".oggggwgggo.",
      "..oggggggo..",
      "...oggggo...",
      "..oggooggo..",
      "..ogo..ogo..",
      ".oo......oo.",
      "............",
      "............"
    ]
  },
  skull: {
    pal: { a: "#eadfc4" },
    map: [
      "............",
      "...oooooo...",
      "..oaaaaaao..",
      ".oaaaaaaaao.",
      ".oaooaaooao.",
      ".oaooaaooao.",
      ".oaaaaaaaao.",
      "..oaaooaao..",
      "...oaaaao...",
      "...oaoaao...",
      "....oooo....",
      "............"
    ]
  },
  flame: {
    pal: { r: "#e8452c", y: "#ffc93c", w: "#fff6d6" },
    map: [
      ".....o......",
      "....oro.....",
      "....orro....",
      "...orrro.o..",
      "..orryrroro.",
      "..oryyyrrro.",
      ".oryyyyyrro.",
      ".orywwyyyro.",
      ".oryywyyyro.",
      "..oryyyyro..",
      "...oooooo...",
      "............"
    ]
  },
  potion: {
    pal: { c: "#9a6532", a: "#8c9bb0", v: "#5fd068", w: "#e8ffe9" },
    map: [
      "....oooo....",
      "....occo....",
      "....oaao....",
      "....oaao....",
      "...oaaaao...",
      "..oaaaaaao..",
      ".ovvvvvvvvo.",
      ".ovwvvvvvvo.",
      ".ovvvvvvvvo.",
      ".ovvvvvvvvo.",
      "..ovvvvvvo..",
      "...oooooo..."
    ]
  },
  hammer: {
    pal: { a: "#a9b6c8", w: "#f4f6fa", c: "#9a6532" },
    map: [
      "............",
      "..oooooooo..",
      "..oaawaaao..",
      "..oaaaaaao..",
      "..oooccooo..",
      ".....oco....",
      ".....oco....",
      ".....oco....",
      ".....oco....",
      ".....oco....",
      ".....ooo....",
      "............"
    ]
  },
  crown: {
    pal: { g: "#f0b43c", r: "#e2445c", b: "#4fd1f5" },
    map: [
      "............",
      "............",
      ".o...oo...o.",
      ".go.oggo.og.",
      ".ggoggggogg.",
      ".gggggggggg.",
      ".ggrggbggrg.",
      ".gggggggggg.",
      ".oooooooooo.",
      "............",
      "............",
      "............"
    ]
  },
  flag: {
    pal: { g: "#9a6532", r: "#c0392b", y: "#f0b43c" },
    map: [
      ".oo.........",
      ".ogoooooooo.",
      ".ogrrrrrrro.",
      ".ogrryyrrro.",
      ".ogrrrrrrro.",
      ".ogoooooooo.",
      ".og.........",
      ".og.........",
      ".og.........",
      ".og.........",
      "oooo........",
      "............"
    ]
  },
  shield: {
    pal: { a: "#d9a441", w: "#fff1c9", b: "#7a2b2b" },
    map: [
      "............",
      "oooooooooooo",
      "oaaaaaobbbbo",
      "oawaaaobbbbo",
      "oaaaaaobbbbo",
      "oooooooooooo",
      "obbbbboaaaao",
      ".obbbboaaao.",
      "..obbboaao..",
      "...obboao...",
      "....oooo....",
      "............"
    ]
  },
  heart: {
    pal: { r: "#e2445c", w: "#ffd6de" },
    map: [
      "............",
      ".ooo...ooo..",
      "orrro.orrro.",
      "orwrrorrrrro",
      "orrrrrrrrrro",
      ".orrrrrrrro.",
      "..orrrrrro..",
      "...orrrro...",
      "....orro....",
      ".....oo.....",
      "............",
      "............"
    ]
  },
  bolt: {
    pal: { y: "#ffd23c" },
    map: [
      "......ooooo.",
      ".....oyyyo..",
      "....oyyyo...",
      "...oyyyo....",
      "..oyyyyyyo..",
      "..ooooyyo...",
      ".....oyo....",
      "....oyo.....",
      "...oyo......",
      "...oo.......",
      "............",
      "............"
    ]
  }
};

const PIXEL_OUTLINE = "#140d08";

/* Gera o SVG de um ícone. opts.size (px), opts.pal (sobrescreve cores). */
function pixelIcon(name, opts) {
  opts = opts || {};
  const icon = PIXEL_ICONS[name] || PIXEL_ICONS.star;
  const pal = Object.assign({ o: PIXEL_OUTLINE }, icon.pal, opts.pal || {});
  const size = opts.size || 32;
  let rects = "";
  icon.map.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === ".") { x++; continue; }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${pal[ch] || "#ff00ff"}"/>`;
      x += w;
    }
  });
  return `<svg class="px-icon" width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

/* Mapeamentos usados pela interface */
const ICON_BY_SUBTYPE = {
  "One-Handed Sword": "sword",
  "Two-Handed Greatsword": "sword",
  Daggers: "dagger",
  Staff: "staff",
  Spear: "spear",
  Lute: "lute",
  Bow: "bow",
  Quiver: "quiver",
  Head: "helm",
  Torso: "armor",
  Feet: "boots",
  Amulet: "amulet",
  Ring: "ring"
};
const ICON_BY_SLOT = {
  Weapon: "sword", Quiver: "quiver", Head: "helm", Torso: "armor",
  Feet: "boots", Amulet: "amulet", Ring1: "ring", Ring2: "ring"
};
const ICON_BY_CLASS = {
  Warrior: "sword", Rogue: "dagger", Mage: "staff",
  Lancer: "spear", Bard: "lute", Archer: "bow"
};

/* Cores de destaque por área da árvore de passivas */
const AREA_COLOR = {
  Arcane: "#b06cf0", Blood: "#d63447", Chorus: "#ff9ad5", Constitution: "#e8a06a",
  Dream: "#f08ad0", Ember: "#ff6a2c", Evasion: "#6fe0b5", Focus: "#7fb4ff",
  Frost: "#6fd8ff", Gale: "#5fe0c8", Grace: "#fff09a", Hex: "#9b59d0",
  Holy: "#ffe07a", Life: "#5fd068", Pierce: "#c9ced8", Shadow: "#8a63d2",
  Shieldwork: "#a9b6c8", Storm: "#ffd23c", Sun: "#ffb03c", Venom: "#86d63c"
};
const GEM_COLOR = {
  Shape: "#4fd1f5", Timing: "#ffd23c", Cost: "#5fd068",
  Payoff: "#ff6a2c", Scaling: "#b06cf0", Ultra: "#ff4d6d"
};
const STATUS_COLOR = {
  DoT: "#86d63c", Stacking: "#b06cf0", Control: "#4fd1f5", Debuff: "#e2445c", Buff: "#f0b43c"
};
