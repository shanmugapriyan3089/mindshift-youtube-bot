// =====================================================================
//  SCENES — The Shaky Bridge (Dutton & Aron, 1974), sketchbook. Times come from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (terracotta t-shirt) · the interviewer (green) · Dutton & Aron (lab coats) · a male interviewer (khaki).
// =====================================================================

const GY = 1235;
const HITS = [when('woman'), when('rapids'), when('half'), when('vanished')];
const WOM = { shirt: '#7fa77a', hair: 'mop', hairCol: '#6b4a2b' };
const MAN = { shirt: '#c9b27c', hair: 'short', hairCol: '#3b3b3b' };

// a rope bridge from xa to xb, ends at y0, sagging by sag in the middle; returns deck height at x
function bridge(xa, xb, y0, sag, key, k = 1) {
  const mid = (xa + xb) / 2, half = (xb - xa) / 2, dy = (x) => y0 + sag * (1 - ((x - mid) / half) ** 2);
  if (k <= 0) return dy;
  const deck = [], under = [], rail = [];
  for (let x = xa; x <= xb + 1; x += 30) { deck.push([x, dy(x)]); under.push([x, dy(x) + 14]); rail.push([x, dy(x) - 140]); }
  for (let x = xa + 30; x < xb; x += 60) gpencil([[x, dy(x)], [x, dy(x) - 140]], { key: key + 'h' + x, w: 2, a: 0.7, part: k });
  for (let x = xa + 15; x < xb; x += 30) gline([[x, dy(x) - 2], [x, dy(x) + 14]], { key: key + 'p' + x, w: 2, col: SK.graph, second: false, part: k });
  gline(deck, { key: key + 'd', w: 6, part: k });
  gline(under, { key: key + 'u', w: 3, second: false, part: k });
  gline(rail, { key: key + 'r', w: 3, part: k });
  for (const x of [xa, xb]) gline([[x, y0 - 190], [x, y0 + 20]], { key: key + 'post' + x, w: 9, second: false, part: k });
  return dy;
}
// rock walls on both sides of a gorge, from yTop down to the river
function cliffs(yTop, wl, wr, key) {
  const L = [[60, yTop], [60 + wl, yTop], [40 + wl, yTop + 220], [70 + wl, 1290], [60, 1290]];
  const R = [[920, yTop], [920 - wr, yTop], [940 - wr, yTop + 240], [910 - wr, 1290], [920, 1290]];
  for (const [P, k] of [[L, 'l'], [R, 'r']]) {
    gfill(P, '#d9d4c7', { key: key + k + 'f', off: [4, 4] });
    ctx.save(); gclip(P); ghatch(40, yTop, 940, 1290, { ang: -0.8, gap: 18, col: SK.graph, w: 1.6, a: 0.35, key: key + k + 'h' }); ctx.restore();
    gline(P, { closed: true, key: key + k + 'o', w: 4 });
  }
}
// the river at the bottom with rocks and white rapids
function river(xa, xb, y, key, rocks = true) {
  gfill([[xa, y], [xb, y + 4], [xb, y + 52], [xa, y + 50]], '#a9c4d6', { key: key + 'w', off: [0, 0], a: 0.8 });
  for (let i = 0; i < 3; i++) { const x0 = xa + 30 + i * (xb - xa - 60) / 3, ph = (TT * 2 + i) % 1;
    gpencil([[x0 + ph * 30, y + 18 + i * 9], [x0 + 40 + ph * 30, y + 12 + i * 9], [x0 + 80 + ph * 30, y + 18 + i * 9]], { key: key + 'wv' + i, w: 2, col: '#ffffff', a: 0.9 }); }
  if (rocks) for (let i = 0; i < 5; i++) { const x = xa + 40 + i * (xb - xa - 80) / 4, P = loopPts(x, y + 30, 26 + (i % 2) * 10, 16, 0, 0, 14);
    gfill(P, '#9a948b', { key: key + 'rk' + i, off: [0, 0] }); gline(loopPts(x, y + 30, 26 + (i % 2) * 10, 16, 0.05), { key: key + 'rko' + i, w: 3, second: false }); }
}
// a clipboard held at (x, y)
function clipboard(x, y, key) {
  const P = sketchBox(x, y, 56, 74, 4, 0.02);
  gfill(P, '#ecc995', { key: key + 'f', off: [2, 2] }); gline(P, { closed: true, key: key + 'o', w: 3 });
  gfill(sketchBox(x + 7, y + 10, 42, 56, 2, 0.01), '#fffdf6', { key: key + 'pp', off: [0, 0] });
  for (let i = 0; i < 3; i++) gpencil([[x + 12, y + 24 + i * 14], [x + 44, y + 24 + i * 14]], { key: key + 'l' + i, w: 2, a: 0.6 });
}
// a heart (pulse = 0..1 extra size)
function heart(cx, cy, s, col, key, pulse = 0) {
  const P = [], k = s * (1 + 0.14 * pulse) / 16;
  for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU; P.push([cx + 16 * Math.sin(t) ** 3 * k, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k]); }
  gfill(P, col, { key: key + 'f', off: [3, 3] }); gline(P, { closed: true, key: key + 'o', w: 5 });
}
// tilt everything drawn in fn around (cx, cy) a little, as the bridge sways
function swaying(cx, cy, amp, fn) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(amp * Math.sin(TT * 2.2)); ctx.translate(-cx, -cy); fn(); ctx.restore(); }

const SCENES = [
// ---- 1. halfway across a swaying bridge: a full first frame ---------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('HALFWAY ACROSS', 500, 380, 80, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  river(60, 920, 1225, 'rv1');
  if (TT >= when('river')) handLetter('river', 160, 1205, 36, { col: SK.graph, key: 'lr1', reveal: ev(when('river'), 0.3) });
  swaying(490, 990, 0.025, () => {
    const dy = bridge(60, 920, 990, 90, 'b1');
    person(380, onGround(dy(380), 110), 110, { key: 'hero', mood: 'scared', look: TT >= when('woman') ? [1, 0] : [0, 0.6], arms: [-0.3, -0.3], shake: 3 });
    if (TT >= when('woman') - 0.2) {
      person(770, onGround(dy(770), 80), 80, { key: 'wom', ...WOM, mood: 'happy', look: [-1, 0], arms: [-1.2, 0.2] });
      clipboard(645, onGround(dy(770), 80) + 150, 'cb1');
    }
  });
  if (TT >= 0.6) for (let i = 0; i < 3; i++) sweat(520 - i * 14, 640 + i * 12, ((TT * 1.3 + i * 0.33) % 1), 'sw1' + i);
  speech(560, 470, 340, 130, ['quick survey?'], [740, 650], ev(when('survey', 1), 0.3), 'sp1', { face: 'hand', size: 46 });
  say([[S[0], ['a narrow bridge,', 'swaying high.'], [[1, 'swaying']]], [when('woman'), ['a woman stops you', 'halfway.'], [[0, 'woman']]],
       [when('quick'), ['a quick survey.'], [[0, 'survey.']]]], S[0]);
},
// ---- 2. 1974, Vancouver: two bridges ------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('VANCOUVER', 540, 470, 80, { face: 'marker', col: SK.ink, key: 'vc2', reveal: ev(S[1] + 0.3, 0.4) });
  if (TT >= when('psychologists') - 0.2) {
    person(140, onGround(GY, 48), 48, { key: 'r1', outfit: 'coat', hair: 'short', hairCol: '#3b3b3b', mood: 'calm', look: [1, 0], arms: [-1.2, -1.2] });
    person(290, onGround(GY, 48), 48, { key: 'r2', outfit: 'coat', glasses: true, hair: 'mop', hairCol: '#7a5a3c', mood: 'happy', look: [1, 0], arms: [-1.2, 0.3] });
    handLetter('Dutton', 140, 960, 36, { col: SK.graph, key: 'n2a', reveal: ev(when('psychologists'), 0.3) });
    handLetter('Aron', 290, 960, 36, { col: SK.graph, key: 'n2b', reveal: ev(when('psychologists') + 0.8, 0.3) });
  }
  if (TT >= when('send') - 0.2) { person(450, onGround(GY, 52), 52, { key: 'wom', ...WOM, mood: 'happy', look: [1, 0], arms: [-1.2, 0.2] });
    clipboard(480, onGround(GY, 52) + 85, 'cb2'); }
  if (TT >= when('bridges') - 0.3) {
    const k = ev(when('bridges') - 0.3, 0.5);
    // the high one: a sagging rope over a deep gap
    gline([[600, 600], [600, 840]], { key: 'hb1', w: 5, second: false, part: k }); gline([[900, 600], [900, 840]], { key: 'hb2', w: 5, second: false, part: k });
    gline([[600, 600], [680, 640], [750, 652], [820, 640], [900, 600]], { key: 'hb3', w: 5, part: k });
    gpencil([[620, 840], [880, 840]], { key: 'hb4', w: 3, a: 0.6, part: k });
    handLetter('high', 750, 760, 46, { face: 'marker', col: SK.red, key: 'hl2', reveal: ev(when('bridges'), 0.3) });
    // the low one: a flat plank just over the water
    gline([[600, 1050], [900, 1050]], { key: 'lb1', w: 7, part: k });
    for (const x of [630, 750, 870]) gline([[x, 1050], [x, 1085]], { key: 'lb' + x, w: 4, second: false, part: k });
    gfill([[600, 1088], [900, 1088], [900, 1110], [600, 1110]], '#a9c4d6', { key: 'lbw', off: [0, 0], a: 0.8 * k });
    handLetter('low', 750, 1010, 46, { face: 'marker', col: SK.green, key: 'll2', reveal: ev(when('bridges') + 0.2, 0.3) });
  }
  pageTag('1974');
  say([[S[1], ['1974,', 'west coast.'], [[1, 'west coast.']]], [when('psychologists'), ['two psychologists,', 'two bridges.'], [[1, 'two bridges.']]]], S[1]);
},
// ---- 3. the high one: wobbly, about 70 m above the rocks ----------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('THE HIGH ONE', 540, 485, 76, { face: 'marker', col: SK.ink, key: 't3', reveal: ev(S[2], 0.3) });
  cliffs(760, 150, 150, 'cl3');
  river(210, 770, 1235, 'rv3', TT >= when('rocks') - 0.2);
  swaying(490, 760, 0.03, () => {
    const dy = bridge(210, 770, 760, 50, 'b3');
    person(470, onGround(dy(470), 40), 40, { key: 'hero', mood: 'scared', look: [0, 1], arms: [0.1, 0.1], shake: 2 });
  });
  if (TT >= when('wobbly')) handLetter('wobbly!', 360, 900, 52, { face: 'marker', col: SK.red, key: 'wb3', reveal: ev(when('wobbly'), 0.3) });
  if (TT >= when('about', 1)) {
    gline([[690, 840], [690, 1220]], { key: 'ms3', w: 4, second: false, part: ev(when('about', 1), 0.5) });
    gline([[672, 860], [690, 835], [708, 860]], { key: 'ms3a', w: 4, second: false, part: ev(when('about', 1), 0.3) });
    gline([[672, 1200], [690, 1225], [708, 1200]], { key: 'ms3b', w: 4, second: false, part: ev(when('about', 1) + 0.3, 0.3) });
    handLetter('~70 m', 560, 1020, 62, { face: 'marker', col: SK.ink, key: 'm3', reveal: ev(when('about', 1) + 0.3, 0.3) });
  }
  if (TT >= when('rapids')) handLetter('rapids', 490, 1210, 38, { col: SK.graph, key: 'rp3', reveal: ev(when('rapids'), 0.3) });
  pageTag('bridge one');
  say([[S[2], ['one is high', 'and wobbly...'], [[1, 'wobbly...']]], [when('about', 1), ['...about 70 metres', 'above the rocks.'], [[1, 'rocks.']]]], S[2]);
},
// ---- 4. the low one: solid, just above the water ------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('THE LOW ONE', 540, 490, 76, { face: 'marker', col: SK.ink, key: 't4', reveal: ev(S[3], 0.3) });
  gpencil([[70, GY + 2], [300, GY - 2]], { key: 'gl4', w: 3, a: 0.75 }); gpencil([[780, GY], [930, GY + 2]], { key: 'gr4', w: 3, a: 0.75 });
  gfill([[300, GY + 30], [780, GY + 30], [780, GY + 70], [300, GY + 70]], '#a9c4d6', { key: 'wt4', off: [0, 0], a: 0.8 });
  const k = ev(when('low', 1) - 0.3, 0.5), D = [[260, GY - 14], [820, GY - 14], [820, GY + 6], [260, GY + 6]];
  gfill(D, '#ecc995', { key: 'dk4f', off: [3, 3], a: clamp(k * 2) }); gline(D, { closed: true, key: 'dk4', w: 5, part: k });
  for (const x of [380, 540, 700]) gline([[x, GY + 6], [x, GY + 60]], { key: 'ps4' + x, w: 6, second: false, part: k });
  for (const x of [270, 810]) gline([[x, GY - 14], [x, GY - 110]], { key: 'rl4' + x, w: 5, second: false, part: k });
  gline([[270, GY - 100], [810, GY - 100]], { key: 'rl4t', w: 5, part: k });
  person(500, onGround(GY - 14, 72), 72, { key: 'hero', mood: 'happy', look: [1, 0], arms: [-1.2, -1.2] });
  if (TT >= when('solid')) { handLetter('solid', 780, 640, 56, { face: 'marker', col: SK.green, key: 'sl4', reveal: ev(when('solid'), 0.3) }); checkMark(880, 620, 1, ev(when('solid') + 0.3, 0.3), SK.green, 'ck4'); }
  if (TT >= when('just', 1)) handLetter('a few feet', 170, 1180, 36, { col: SK.graph, key: 'ff4', reveal: ev(when('just', 1), 0.3) });
  pageTag('bridge two');
  say([[S[3], ['the other is', 'low and solid.'], [[1, 'solid.']]], [when('just', 1), ['just a few feet', 'above the water.'], [[0, 'few feet']]]], S[3]);
},
// ---- 5. her phone number ------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g5', GY);
  person(250, onGround(GY, 70), 70, { key: 'wom', ...WOM, mood: 'happy', look: [1, -0.3], arms: [-1.2, 0.3] });
  person(780, onGround(GY, 70), 70, { key: 'hero', mood: TT >= when('call') ? 'wow' : 'calm', look: [-1, -0.3], arms: [-1.2, 0.3] });
  const P = sketchBox(390, 560, 300, 230, 6, 0.03), k = ev(when('phone') - 0.3, 0.4);
  if (k > 0) {
    gfill(P, '#fffdf6', { key: 'nt5f', off: [5, 5], a: clamp(k * 2) }); gline(P, { closed: true, key: 'nt5', w: 4, part: k });
    handLetter('call me!', 540, 640, 50, { face: 'hand', col: SK.ink, key: 'cm5', reveal: ev(when('phone'), 0.4) });
    gpencil([[430, 720], [470, 700], [510, 724], [550, 698], [590, 722], [640, 700]], { key: 'sq5', w: 4, a: 0.9, part: ev(when('number'), 0.6) });
  }
  speech(60, 640, 300, 150, ['want to', 'talk more?'], [250, 890], ev(when('talk'), 0.3), 'sp5', { face: 'hand', size: 44 });
  pageTag('her number');
  say([[S[4], ['she writes down', 'her phone number.'], [[1, 'phone number.']]], [when('call'), ['call me if you', 'want to talk more.'], [[0, 'call me']]]], S[4]);
},
// ---- 6. who called? 2 of 16 vs 9 of 18 ----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('WHO CALLED?', 540, 490, 80, { face: 'marker', col: SK.ink, key: 't6', reveal: ev(S[5], 0.3) });
  handLetter('low bridge', 235, 590, 46, { face: 'marker', col: SK.ink, key: 'lo6', reveal: ev(when('low', 2), 0.3) });
  iconPeople(130, 650, 4, 4, 70, 2, ev(when('called'), 0.4), 'i6a', SK.green);
  if (TT >= when('called')) handLetter('2 of 16', 235, 1050, 56, { face: 'marker', col: SK.ink, key: 'c6a', reveal: ev(when('called'), 0.3) });
  gline([[470, 560], [470, 1120]], { key: 'dv6', w: 3, col: SK.graph, part: ev(when('swaying', 2) - 0.3, 0.4) });
  if (TT >= when('swaying', 2) - 0.2) {
    handLetter('high bridge', 745, 590, 46, { face: 'marker', col: SK.ink, key: 'hi6', reveal: ev(when('swaying', 2), 0.3) });
    iconPeople(590, 650, 6, 3, 62, 9, ev(when('swaying', 2) + 0.6, 1.0), 'i6b', SK.green);
    if (TT >= when('swaying', 2) + 1.2) handLetter('9 of 18', 745, 960, 56, { face: 'marker', col: SK.ink, key: 'c6b', reveal: ev(when('swaying', 2) + 1.2, 0.3) });
  }
  stamp('HALF!', 745, 1070, when('half'), -0.08, 's6');
  pageTag('the result');
  say([[S[5], ['low bridge:', '2 of 16 called.'], [[1, '2 of 16']]], [when('swaying', 2), ['swaying bridge:', '9 of 18. half.'], [[1, 'half.']]]], S[5]);
},
// ---- 7. a racing heart: fear, or attraction? ------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  handLetter('RACING HEART', 540, 490, 80, { face: 'marker', col: SK.ink, key: 't7', reveal: ev(S[6], 0.3) });
  const pump = TT >= when('pounding') ? Math.abs(Math.sin(TT * 7)) : 0;
  person(640, onGround(GY, 84), 84, { key: 'hero', mood: TT >= when('attraction') ? 'happy' : 'scared', look: TT >= when('attraction') ? [-1, 0] : [0, -0.4], arms: [-1.2, -1.2] });
  if (TT >= when('hearts') - 0.2) heart(640, 680, 80, SK.terra, 'ht7', pump);
  if (TT >= when('fear')) { handLetter('fear', 830, 600, 56, { face: 'marker', col: SK.graph, key: 'fr7', reveal: ev(when('fear'), 0.3) });
    gpencil([[800, 620], [740, 660]], { key: 'af7', w: 3, part: ev(when('fear') + 0.2, 0.3) }); }
  if (TT >= when('attraction') - 0.3) {
    person(220, onGround(GY, 64), 64, { key: 'wom', ...WOM, mood: 'happy', look: [1, 0], arms: [-1.2, -1.2] });
    handLetter('love?', 330, 640, 60, { face: 'marker', col: SK.terra, key: 'lv7', reveal: ev(when('attraction'), 0.3) });
    sparkle(450, 700, 26, ev(when('attraction') + 0.2, 0.5));
  }
  pageTag('the heart');
  say([[S[6], ['their hearts were', 'pounding from fear.'], [[1, 'fear.']]], [when('many'), ['many read it', 'as attraction.'], [[1, 'attraction.']]]], S[6]);
},
// ---- 8. the twist: a male interviewer, a small study ----------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g8', GY);
  handLetter('THE TWIST', 540, 490, 80, { face: 'marker', col: SK.red, key: 't8', reveal: ev(when('twist'), 0.3) });
  if (TT >= when('male') - 0.2) { person(250, onGround(GY, 64), 64, { key: 'man', ...MAN, mood: 'happy', look: [1, 0], arms: [-1.2, 0.2] });
    clipboard(345, onGround(GY, 64) + 110, 'cb8'); }
  person(740, onGround(GY, 64), 64, { key: 'hero', mood: 'calm', look: [-1, 0], arms: [-1.2, -1.2] });
  heart(740, 620, 60, TT >= when('vanished') ? '#d9d4c7' : SK.terra, 'ht8', TT < when('vanished') ? Math.abs(Math.sin(TT * 7)) : 0);
  if (TT >= when('vanished')) { gline([[690, 570], [790, 670]], { key: 'x8a', w: 7, col: SK.ink, second: false, part: ev(when('vanished'), 0.2) });
    gline([[790, 570], [690, 670]], { key: 'x8b', w: 7, col: SK.ink, second: false, part: ev(when('vanished') + 0.15, 0.2) }); }
  stamp('SMALL STUDY', 470, 800, when('small'), -0.07, 's8');
  pageTag('the twist');
  say([[S[7], ['with a male', 'interviewer...'], [[0, 'male']]], [when('difference'), ['...the difference', 'vanished.'], [[1, 'vanished.']]],
       [when('small'), ['and the study', 'was small.'], [[1, 'small.']]]], S[7]);
},
// ---- 9. your turn: a spark, or a scary bridge? ----------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('SPARK OR BRIDGE?', 520, 490, 80, { face: 'marker', col: SK.ink, key: 't9', reveal: ev(S[8], 0.4) });
  river(60, 920, 1225, 'rv9');
  const amp = TT >= when('scary') ? 0.05 : 0.02;
  swaying(490, 990, amp, () => {
    const dy = bridge(60, 920, 990, 90, 'b9');
    person(380, onGround(dy(380), 84), 84, { key: 'hero', mood: TT >= when('scary') ? 'scared' : 'wow', look: [1, 0], arms: [-0.3, -0.3], shake: TT >= when('scary') ? 3 : 0 });
    person(720, onGround(dy(720), 70), 70, { key: 'wom', ...WOM, mood: 'happy', look: [-1, 0], arms: [-1.2, -1.2] });
  });
  if (TT >= when('races')) heart(550, 600, 54, SK.terra, 'ht9', Math.abs(Math.sin(TT * 7)));
  if (TT >= when('spark')) sparkle(640, 560, 34, ev(when('spark'), 0.5));
  pageTag('your turn');
  say([[S[8], ['your heart races', 'near someone?'], [[0, 'races']]], [when('spark'), ['a spark, or just', 'a scary bridge?'], [[0, 'spark,']]]], S[8]);
},
];
