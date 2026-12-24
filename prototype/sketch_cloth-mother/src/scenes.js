// =====================================================================
//  SCENES — The Cloth Mother (Harlow, 1958), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a baby monkey, terracotta tummy) · the wire mother · the cloth mother · Harry Harlow (lab coat) · experts.
// =====================================================================

const GY = 1235;
const HITS = [when('cloth', 1), when('clinging'), when('scary'), when('cruel')];
const FUR = '#a0785a', FACE = '#f0d2b4', TERRY = '#ecc9a2';

// a baby monkey: (x, y) = centre of the body, s = scale (about 150 s tall); mood happy|scared|calm; look -1..1
function baby(x, y, s, key, o = {}) {
  const mood = o.mood ?? 'calm', lk = o.look ?? 0, hy = y - 62 * s;
  // arms (reach = hug: arms out to one side)
  for (const k of [-1, 1]) { const hx = o.hug ? x + o.hug * 46 * s : x + k * 46 * s, hyy = o.hug ? y - 20 * s + k * 18 * s : y + 30 * s;
    gline([[x + k * 22 * s, y - 18 * s], [hx, hyy]], { w: 9 * s, col: FUR, key: key + 'a' + k, second: false }); }
  for (const k of [-1, 1]) gline([[x + k * 16 * s, y + 30 * s], [x + k * 26 * s, y + 66 * s]], { w: 9 * s, col: FUR, key: key + 'l' + k, second: false });
  gfill(loopPts(x, y + 4 * s, 30 * s, 40 * s, 0, 0, 24), FUR, { key: key + 'b', off: [0, 0] });
  gfill(loopPts(x, y + 10 * s, 17 * s, 24 * s, 0, 0, 20), SK.terra, { key: key + 'tm', off: [0, 0], a: 0.8 });
  for (const k of [-1, 1]) { gfill(loopPts(x + k * 38 * s, hy, 13 * s, 13 * s, 0), FUR, { key: key + 'e' + k, off: [0, 0] }); gfill(loopPts(x + k * 38 * s, hy, 7 * s, 7 * s, 0), FACE, { key: key + 'ei' + k, off: [0, 0] }); }
  gfill(loopPts(x, hy, 34 * s, 32 * s, 0, 0, 24), FUR, { key: key + 'h', off: [0, 0] });
  gline(loopPts(x, hy, 34 * s, 32 * s, 0.05), { w: 3, key: key + 'ho' });
  gfill(loopPts(x + lk * 4 * s, hy + 6 * s, 24 * s, 21 * s, 0, 0, 20), FACE, { key: key + 'f', off: [0, 0] });
  for (const k of [-1, 1]) gfill(loopPts(x + lk * 6 * s + k * 9 * s, hy + (mood === 'scared' ? -1 : 2) * s, (mood === 'scared' ? 5 : 4) * s, (mood === 'scared' ? 6 : 4) * s, 0), SK.ink, { key: key + 'y' + k, off: [0, 0] });
  if (mood === 'happy') gline(arcPts(x + lk * 4 * s, hy + 12 * s, 8 * s, 0.2 * Math.PI, 0.8 * Math.PI, 8), { w: 3, key: key + 'm', second: false });
  else if (mood === 'scared') gline(loopPts(x + lk * 4 * s, hy + 17 * s, 5 * s, 6 * s, 0), { w: 3, key: key + 'm', second: false });
  else gline([[x + lk * 4 * s - 6 * s, hy + 16 * s], [x + lk * 4 * s + 6 * s, hy + 16 * s]], { w: 3, key: key + 'm', second: false });
}
// the wire mother: a mesh cylinder on a base, block head, a bottle on the side facing `side` (+1 = right)
function wireMom(cx, gy, s, key, o = {}) {
  const part = o.part ?? 1, w = 80 * s, top = gy - 470 * s, bot = gy - 40 * s, side = o.side ?? 1;
  if (part <= 0) return;
  gline([[cx - w * 1.3, gy], [cx + w * 1.3, gy]], { key: key + 'base', w: 6, part });
  gline([[cx, bot], [cx, gy]], { key: key + 'post', w: 6, second: false, part });
  gline(sketchBox(cx - w, top, 2 * w, bot - top, 10 * s, 0.02), { closed: true, key: key + 'bd', w: 5, part });
  if (part > 0.5) { for (let x = cx - w + 26 * s; x < cx + w; x += 26 * s) gline([[x, top], [x, bot]], { key: key + 'v' + Math.round(x), w: 2, col: SK.graph, second: false });
    for (let y = top + 34 * s; y < bot; y += 34 * s) gline([[cx - w, y], [cx + w, y]], { key: key + 'hz' + Math.round(y), w: 2, col: SK.graph, second: false }); }
  const H = sketchBox(cx - 50 * s, top - 100 * s, 100 * s, 90 * s, 8 * s, 0.03);
  gfill(H, '#d9d4c7', { key: key + 'hf', off: [3, 3], a: clamp(part * 2) }); gline(H, { closed: true, key: key + 'h', w: 5, part });
  for (const k of [-1, 1]) gfill(loopPts(cx + k * 20 * s, top - 62 * s, 7 * s, 7 * s, 0), SK.ink, { key: key + 'y' + k, off: [0, 0], a: clamp(part * 2) });
  gline([[cx - 14 * s, top - 32 * s], [cx + 14 * s, top - 32 * s]], { key: key + 'm', w: 3, second: false, part });
  if (o.bottle ?? true) { const bx = cx + side * w, by = top + 150 * s, B = [[bx, by], [bx + side * 70 * s, by], [bx + side * 70 * s, by + 36 * s], [bx, by + 36 * s]];
    gfill(B, '#fffdf6', { key: key + 'bf', off: [2, 2], a: clamp(part * 2) }); gline(B, { closed: true, key: key + 'bo', w: 4, part });
    gfill(loopPts(bx + side * 84 * s, by + 18 * s, 14 * s, 9 * s, 0), SK.tape, { key: key + 'nf', off: [0, 0], a: clamp(part * 2) }); }
}
// the cloth mother: a soft padded body, a round friendly face
function clothMom(cx, gy, s, key, o = {}) {
  const part = o.part ?? 1, top = gy - 470 * s, bot = gy - 40 * s;
  if (part <= 0) return;
  gline([[cx - 104 * s, gy], [cx + 104 * s, gy]], { key: key + 'base', w: 6, part });
  gline([[cx, bot], [cx, gy]], { key: key + 'post', w: 6, second: false, part });
  const BD = loopPts(cx, (top + bot) / 2, 82 * s, (bot - top) / 2, 0, 0, 40);
  gfill(BD, TERRY, { key: key + 'bf', off: [4, 4], a: clamp(part * 2) });
  ctx.save(); gclip(BD); ghatch(cx - 90 * s, top, cx + 90 * s, bot, { ang: 0.8, gap: 16 * s, col: '#b8916a', w: 2, a: 0.35 * clamp(part * 2), key: key + 'tx' }); ctx.restore();
  gline(loopPts(cx, (top + bot) / 2, 82 * s, (bot - top) / 2, 0.04), { key: key + 'bo', w: 5, part });
  gfill(loopPts(cx, top - 50 * s, 62 * s, 58 * s, 0, 0, 30), TERRY, { key: key + 'hf', off: [3, 3], a: clamp(part * 2) });
  gline(loopPts(cx, top - 50 * s, 62 * s, 58 * s, 0.05), { key: key + 'h', w: 5, part });
  for (const k of [-1, 1]) gfill(loopPts(cx + k * 22 * s, top - 60 * s, 9 * s, 9 * s, 0), SK.ink, { key: key + 'y' + k, off: [0, 0], a: clamp(part * 2) });
  gline(arcPts(cx, top - 44 * s, 18 * s, 0.2 * Math.PI, 0.8 * Math.PI, 8), { key: key + 'm', w: 4, second: false, part });
}
// a wind-up toy: a drum body with googly eyes and a key
function scaryToy(x, gy, s, key, k = 1) {
  if (k <= 0) return;
  const jig = Math.sin(TT * 18) * 4 * s, B = sketchBox(x - 70 * s, gy - 150 * s + jig, 140 * s, 150 * s, 10 * s, 0.03);
  gfill(B, '#9aa3ad', { key: key + 'f', off: [4, 4], a: clamp(k * 2) }); gline(B, { closed: true, key: key + 'o', w: 5, part: k });
  for (const e of [-1, 1]) { gfill(loopPts(x + e * 30 * s, gy - 105 * s + jig, 22 * s, 22 * s, 0), '#fffdf6', { key: key + 'e' + e, off: [0, 0], a: clamp(k * 2) });
    gfill(loopPts(x + e * 30 * s + 6 * Math.sin(TT * 9), gy - 102 * s + jig, 9 * s, 9 * s, 0), SK.ink, { key: key + 'p' + e, off: [0, 0], a: clamp(k * 2) }); }
  for (let i = 0; i < 5; i++) gline([[x - 50 * s + i * 25 * s, gy - 45 * s + jig], [x - 40 * s + i * 25 * s, gy - 30 * s + jig]], { key: key + 't' + i, w: 4, col: SK.red, second: false, part: k });
  gline([[x + 70 * s, gy - 80 * s], [x + 110 * s, gy - 80 * s + 20 * Math.sin(TT * 12)]], { key: key + 'k', w: 6, second: false, part: k });
}

const WMX = 240, CMX = 800;   // where the two mothers stand in the wide scenes

const SCENES = [
// ---- 1. wire or cloth: a full first frame -----------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('MILK OR A HUG?', 540, 380, 90, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  wireMom(WMX, GY, 0.85, 'w1', { side: 1 });
  clothMom(CMX, GY, 0.85, 'c1');
  const lk = TT < when('cloth', 1) - 0.2 ? -1 : 1;
  baby(540, 1090, 1.9, 'me', { mood: TT >= 0.8 ? 'scared' : 'calm', look: lk * Math.min(1, TT / 0.8) });
  if (TT >= when('wire', 1)) handLetter('WIRE', WMX, 510, 56, { face: 'marker', col: SK.graph, key: 'lw1', reveal: ev(when('wire', 1), 0.3) });
  if (TT >= when('milk', 1)) handLetter('+ milk', WMX + 120, 790, 44, { col: SK.ink, key: 'lm1', reveal: ev(when('milk', 1), 0.3) });
  if (TT >= when('cloth', 1)) handLetter('CLOTH', CMX, 510, 56, { face: 'marker', col: SK.terra, key: 'lc1', reveal: ev(when('cloth', 1), 0.3) });
  if (TT >= when('food', 1)) handLetter('no food', CMX, 575, 40, { col: SK.red, key: 'lf1', reveal: ev(when('food', 1), 0.3) });
  say([[S[0], ["you're a", 'baby monkey.'], [[1, 'baby monkey.']]], [when('cold'), ['one mother: cold wire', 'and your milk.'], [[1, 'milk.']]], [when('other', 1), ['the other: soft cloth.', 'no food at all.'], [[0, 'soft cloth.']]]], S[0]);
},
// ---- 2. the 1950s, Wisconsin --------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('WISCONSIN', 540, 470, 76, { face: 'marker', col: SK.ink, key: 'wi2', reveal: ev(when('wisconsin'), 0.4) });
  person(170, onGround(GY, 52), 52, { key: 'harlow', outfit: 'coat', glasses: true, hair: 'short', hairCol: '#555', mood: 'calm', look: [1, 0], arms: [-1.2, 0.2] });
  if (TT >= when('harlow')) handLetter('Harry Harlow', 190, 880, 42, { col: SK.graph, key: 'hh2', reveal: ev(when('harlow'), 0.4) });
  if (TT >= when('fake') - 0.4) { wireMom(500, GY, 0.6, 'w2', { side: 1, part: ev(when('fake') - 0.4, 0.5) }); clothMom(820, GY, 0.6, 'c2', { part: ev(when('fake') - 0.1, 0.5) });
    handLetter('"mothers"', 660, 640, 54, { face: 'marker', col: SK.terra, key: 'fm2', reveal: ev(when('fake'), 0.3) }); }
  if (TT >= when('infant')) baby(660, 1150, 0.8, 'me', { mood: 'calm', look: 0 });
  pageTag('1950s');
  say([[S[1], ['the 1950s,', 'University of Wisconsin.'], [[1, 'Wisconsin.']]], [when('harry'), ['Harry Harlow raises', 'infant monkeys...'], [[1, 'infant monkeys...']]], [when('fake') - 0.5, ['...with two', 'fake mothers.'], [[1, 'fake mothers.']]]], S[1]);
},
// ---- 3. who feeds whom: 4 + 4 -------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('8 BABIES', 540, 470, 76, { face: 'marker', col: SK.ink, key: 't3', reveal: ev(S[2], 0.3) });
  const rowA = when('wire', 2), rowB = when('cloth', 2);
  handLetter('fed by WIRE', 540, 585, 48, { face: 'marker', col: SK.graph, key: 'ra3', reveal: ev(rowA - 0.3, 0.3) });
  handLetter('fed by CLOTH', 540, 905, 48, { face: 'marker', col: SK.terra, key: 'rb3', reveal: ev(rowB - 0.3, 0.3) });
  for (let i = 0; i < 8; i++) {
    const row = i >= 4 ? 1 : 0, t = (row ? rowB : rowA) + (i % 4) * 0.15 - 0.3;
    if (TT < t) continue;
    baby(220 + (i % 4) * 200, 720 + row * 320, 0.75, 'b3' + i, { mood: 'calm', look: 0 });
  }
  if (TT >= when('milk', 2)) for (let i = 0; i < 4; i++) { const x = 270 + i * 200, B = [[x, 790], [x + 46, 790], [x + 46, 810], [x, 810]]; gfill(B, '#fffdf6', { key: 'mb' + i, off: [1, 1] }); gline(B, { closed: true, key: 'mbo' + i, w: 3, part: ev(when('milk', 2) + i * 0.1, 0.2) }); }
  pageTag('who feeds');
  say([[S[2], ['8 babies.'], [[0, '8']]], [when('for', 1), ['for 4: only the wire', 'mother gives milk.'], [[0, 'wire']]], [when('for', 2), ['for the other 4:', 'only the cloth one.'], [[1, 'cloth']]]], S[2]);
},
// ---- 4. the old idea: love = food ---------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g4', GY);
  handLetter('EXPERTS SAID:', 540, 470, 72, { face: 'marker', col: SK.ink, key: 't4', reveal: ev(when('experts'), 0.4) });
  if (TT >= when('love')) handLetter('love', 300, 680, 90, { face: 'marker', col: SK.terra, key: 'lv4', reveal: ev(when('love'), 0.3) });
  if (TT >= when('mainly', 1)) handLetter('=', 540, 680, 90, { face: 'marker', col: SK.ink, key: 'eq4', reveal: ev(when('mainly', 1), 0.2) });
  if (TT >= when('feed')) handLetter('food', 780, 680, 90, { face: 'marker', col: SK.green, key: 'fd4', reveal: ev(when('feed'), 0.3) });
  [[270, 0], [810, 1]].forEach(([x, i]) => person(x, onGround(GY, 58), 58, { key: 'ex' + i, outfit: 'coat', glasses: !!i, hair: i ? 'short' : 'mop', hairCol: i ? '#333' : '#7a5a3c', mood: 'calm', look: [i ? -1 : 1, -0.4], arms: [-1.2, i ? -1.2 : 0.4] }));
  if (TT >= when('believed')) speech(330, 800, 420, 150, ['obviously!'], [300, 960], ev(when('believed'), 0.3), 'sp4', { face: 'hand', size: 52 });
  pageTag('the old idea');
  say([[S[3], ['many experts', 'believed...'], [[0, 'experts']]], [when('babies', 2), ['...babies love mothers', 'because they feed them.'], [[1, 'feed']]]], S[3]);
},
// ---- 5. clinging to cloth -------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g5', GY);
  handLetter('WHERE THEY STAYED', 540, 470, 64, { face: 'marker', col: SK.ink, key: 't5', reveal: ev(S[4], 0.4) });
  wireMom(WMX, GY, 0.8, 'w5', { side: 1 });
  handLetter('the milk', WMX, 600, 40, { col: SK.graph, key: 'lm5', reveal: ev(when('fed'), 0.3) });
  clothMom(CMX, GY, 0.8, 'c5');
  const cl = TT >= when('clinging') - 0.4;
  baby(cl ? CMX - 100 : 520, cl ? 900 : 1150, 0.9, 'me', { mood: cl ? 'happy' : 'calm', hug: cl ? 1 : 0, look: cl ? 1 : -1 });
  if (TT >= when('time')) { handLetter('far more time', 540, 590, 56, { face: 'marker', col: SK.terra, key: 'fm5', reveal: ev(when('time'), 0.4) });
    arrowPencil([[640, 620], [700, 700], [720, 760]], ev(when('time') + 0.3, 0.4), { key: 'ar5', w: 4 }); }
  pageTag('the result');
  say([[S[4], ['even babies fed', 'by the wire mother...'], [[1, 'wire']]], [when('spent'), ['...spent far more time', 'clinging to cloth.'], [[1, 'clinging']]]], S[4]);
},
// ---- 6. a quick meal, then back -------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g6', GY);
  wireMom(WMX, GY, 0.8, 'w6', { side: 1 });
  clothMom(CMX, GY, 0.8, 'c6');
  const tv = when('visited'), th = when('hurried');
  let bx = CMX - 100, by = 900, mood = 'happy', hug = 1;
  if (TT >= tv && TT < th) { const k = EZ.io(ev(tv, 0.8)); bx = lerp(CMX - 100, WMX + 150, k); by = lerp(900, 830, k); hug = k > 0.95 ? -1 : 0; mood = 'calm'; }
  else if (TT >= th) { const k = EZ.io(ev(th, 0.6)); bx = lerp(WMX + 150, CMX - 100, k); by = lerp(830, 900, k); hug = k > 0.95 ? 1 : 0; }
  baby(bx, by, 0.9, 'me', { mood, hug, look: bx < 500 ? -1 : 1 });
  if (TT >= when('eat')) handLetter('eat...', WMX, 520, 54, { face: 'marker', col: SK.graph, key: 'e6', reveal: ev(when('eat'), 0.3) });
  if (TT >= th) { handLetter('...and back!', CMX, 520, 54, { face: 'marker', col: SK.terra, key: 'b6', reveal: ev(th, 0.3) });
    for (let i = 0; i < 3; i++) gpencil([[bx - 120 - i * 10, by - 30 + i * 30], [bx - 60, by - 30 + i * 30]], { key: 'sp6' + i, w: 3, a: 0.6 * (1 - ev(th + 0.6, 0.3)) }); }
  pageTag('quick visits');
  say([[S[5], ['to the wire mother', 'only to eat...'], [[1, 'eat...']]], [when('hurried') - 0.3, ['...then hurried back', 'to the soft one.'], [[0, 'hurried back']]]], S[5]);
},
// ---- 7. a scary toy ---------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  wireMom(WMX, GY, 0.8, 'w7', { side: 1 });
  clothMom(CMX, GY, 0.8, 'c7');
  scaryToy(470, GY, 1, 'toy', ev(when('strange') - 0.2, 0.3));
  if (TT >= when('toy')) handLetter('scary toy!', 470, 960, 52, { face: 'marker', col: SK.red, key: 'st7', reveal: ev(when('toy'), 0.3) });
  const run = TT >= when('ran');
  const k = run ? EZ.io(ev(when('ran'), 0.5)) : 0;
  baby(lerp(560, CMX - 100, k), lerp(820, 900, k), 0.9, 'me', { mood: run && k >= 1 ? 'calm' : 'scared', hug: k >= 1 ? 1 : 0, look: run ? 1 : -1 });
  if (TT >= when('tight')) handLetter('held on tight', CMX, 520, 50, { face: 'marker', col: SK.terra, key: 'ht7', reveal: ev(when('tight'), 0.3) });
  pageTag('when scared');
  say([[S[6], ['a strange,', 'scary toy appears...'], [[1, 'scary toy']]], [when('they', 2), ['...they ran straight', 'to the cloth mother.'], [[1, 'cloth mother.']]]], S[6]);
},
// ---- 8. comfort > food, and the cost -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g8', GY);
  handLetter('COMFORT > FOOD', 540, 470, 70, { face: 'marker', col: SK.terra, key: 't8', reveal: ev(when('comfort'), 0.4) });
  clothMom(280, GY, 0.75, 'c8');
  baby(185, 930, 0.85, 'me', { mood: 'happy', hug: 1, look: 1 });
  // the rule book
  if (TT >= when('cruel') - 0.3) handLetter('seen as cruel', 740, 600, 46, { col: SK.red, key: 'cr8', reveal: ev(when('cruel') - 0.3, 0.4) });
  if (TT >= when('rules') - 0.3) { const k = ev(when('rules') - 0.3, 0.4), Bk = sketchBox(590, 680, 300, 380, 8, 0.03);
    gfill(Bk, '#fffdf6', { key: 'rbf', off: [5, 5], a: clamp(k * 2) }); gline(Bk, { closed: true, key: 'rb', w: 5, part: k });
    handLetter('RULES', 740, 750, 50, { face: 'marker', col: SK.ink, key: 'rb8', reveal: ev(when('rules'), 0.3) });
    for (let i = 0; i < 4; i++) gpencil([[630, 810 + i * 55], [850, 810 + i * 55]], { key: 'rl' + i, w: 3, a: 0.6, part: ev(when('rules') + 0.2 + i * 0.1, 0.2) }); }
  stamp('CHANGED', 740, 1130, when('research'), -0.07, 's8');
  pageTag('the cost');
  say([[S[7], ['comfort and touch', 'mattered more than food.'], [[0, 'comfort']]], [when('studies'), ['the studies are also', 'remembered as cruel...'], [[1, 'cruel...']]], [when('helped'), ['...and helped change', 'the rules for research.'], [[1, 'rules']]]], S[7]);
},
// ---- 9. your turn -------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('YOUR CLOTH', 540, 490, 84, { face: 'marker', col: SK.ink, key: 't9a', reveal: ev(when('cloth', 5), 0.4) });
  handLetter('MOTHER?', 540, 595, 84, { face: 'marker', col: SK.terra, key: 't9b', reveal: ev(when('mother', 6) , 0.4) });
  person(540, onGround(GY, 84), 84, { key: 'hero', mood: TT >= when('scared') ? 'scared' : 'puzzled', look: [0, -1], arms: [-1.2, -1.2] });
  if (TT >= when('run')) [[200, '#8fa7c2', 'mop'], [880, '#7fa77a', 'short']].forEach(([x, c, h], i) =>
    person(x, onGround(GY, 52), 52, { key: 'fr' + i, shirt: c, hair: h, hairCol: i ? '#333' : '#7a5a3c', mood: 'happy', look: [i ? -1 : 1, 0], arms: [i ? 0.2 : -1.2, i ? -1.2 : 0.2] }));
  if (TT >= when('run')) handLetter('?', 200, 800, 80, { face: 'marker', col: SK.graph, key: 'q9a', reveal: ev(when('run'), 0.2) });
  if (TT >= when('run')) handLetter('?', 880, 800, 80, { face: 'marker', col: SK.graph, key: 'q9b', reveal: ev(when('run') + 0.2, 0.2) });
  pageTag('your turn');
  say([[S[8], ['who is your', 'cloth mother?'], [[1, 'cloth mother?']]], [when('run') - 0.4, ['the one you run to', "when you're scared?"], [[1, 'scared?']]], [when('tell'), ['tell me in', 'the comments.'], [[1, 'comments.']]]], S[8]);
},
];
