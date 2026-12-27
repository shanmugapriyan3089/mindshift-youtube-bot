// =====================================================================
//  SCENES — The Smoke-Filled Room (Latane & Darley, 1968), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (terracotta t-shirt) · two calm strangers (secretly actors, blue / green) · the two researchers (lab coats).
// =====================================================================

const GY = 1235, TY = 1080;
const HITS = [when('nobody', 1), when('actors'), when('cases'), when('twist')];
const SMOKE = '#b9b4ab';

// a wall vent with slats; (x, y) = top-left
function vent(x, y, part, key) {
  if (part <= 0) return;
  const P = sketchBox(x, y, 160, 80, 6, 0.03);
  gfill(P, '#d9d4c7', { key: key + 'f', off: [3, 3], a: clamp(part * 2) });
  gline(P, { closed: true, key: key + 'o', w: 5, part });
  for (let i = 0; i < 3; i++) gline([[x + 16, y + 20 + i * 20], [x + 144, y + 20 + i * 20]], { key: key + 's' + i, w: 3, col: SK.graph, second: false, part });
}
// smoke puffing out of a vent at (vx, vy): puffs drift right and swell; haze 0..1 greys the whole room
function smoke(vx, vy, t0, key, o = {}) {
  if (TT < t0) return;
  const el = TT - t0, life = o.life ?? 4.5, n = o.n ?? 12, dx = o.dx ?? 120;
  if (o.haze) for (let j = 0; j < 4; j++) { const y0 = 420 + j * 120;   // soft-edged haze: stacked bands, thicker lower down
    gfill(loopPts(500, (y0 + 1235) / 2, 470 - j * 20, (1235 - y0) / 2 + 30, 0, 0, 28), SMOKE, { key: key + 'hz' + j, off: [0, 0], a: 0.07 * clamp(o.haze) }); }
  for (let i = 0; i < n; i++) {
    let age = el - i * (life / n); if (age < 0) continue;
    age = age % life;
    const x = vx + 30 + age * dx + (i % 3) * 14, y = vy + Math.sin(i * 1.7) * 22 + age * 16, r = 22 + age * 13, a = 0.55 * (1 - age / life) * clamp(el / 0.4);
    if (x + r > 925) continue;
    const P = loopPts(x, y, r, r * 0.78, 0, 0, 18);
    gfill(P, SMOKE, { key: key + 'p' + i, off: [0, 0], a });
    gpencil(loopPts(x, y, r, r * 0.78, 0.06), { key: key + 'q' + i, w: 2, a: a * 0.9 });
  }
}
// the long table everyone sits behind (people drawn before it, so it hides their legs)
function table(part, key, x0 = 70, x1 = 930) {
  const T = [[x0, TY], [x1, TY], [x1 - 20, TY + 90], [x0 + 20, TY + 90]];
  gfill(T, '#ecc995', { key: key + 'f', off: [4, 4], a: clamp(part * 2) });
  gline(T, { closed: true, key: key + 'o', w: 5, part });
  for (const x of [x0 + 50, x1 - 50]) gline([[x, TY + 90], [x, TY + 150]], { key: key + 'l' + x, w: 5, second: false, part });
}
const seatY = (r) => TY - 3.6 * r + 46;
// a sheet of paper lying on the table in front of x
function paper(x, key, k = 1, scrib = 0) {
  if (k <= 0) return;
  const P = [[x - 46, TY + 14], [x + 46, TY + 10], [x + 52, TY + 70], [x - 52, TY + 74]];
  gfill(P, '#fffdf6', { key: key + 'f', off: [2, 2], a: clamp(k * 2) });
  gline(P, { closed: true, key: key + 'o', w: 3, part: k });
  for (let i = 0; i < 3; i++) gpencil([[x - 32, TY + 28 + i * 14], [x - 32 + 64 * clamp(scrib * 3 - i), TY + 28 + i * 14]], { key: key + 'w' + i, w: 2, a: 0.7 });
}
const LEFT = { shirt: '#8fa7c2', hair: 'mop', hairCol: '#2f2620' }, RIGHT = { shirt: '#7fa77a', hair: 'short', hairCol: '#555' };

const SCENES = [
// ---- 1. smoke, nobody moves: a full first frame --------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('DO YOU MOVE?', 530, 380, 90, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  vent(110, 470, 1, 'v1');
  smoke(250, 520, 0.3, 's1', { haze: ev(when('smoke', 1), 3) });
  const scared = TT >= when('nobody', 1), saw = TT >= 1.0;
  person(180, seatY(58), 58, { key: 'st1', ...LEFT, mood: 'calm', look: [0.2, 1], arms: [-1.2, -0.6] });
  person(870, seatY(58), 58, { key: 'st2', ...RIGHT, mood: 'calm', look: [-0.2, 1], arms: [-0.6, -1.2] });
  person(540, seatY(110), 110, { key: 'hero', mood: scared ? 'scared' : (saw ? 'wow' : 'calm'), look: saw ? [-1, -0.6] : [0, 1], arms: [-0.8, -0.8] });
  table(1, 't1');
  paper(180, 'p1a', 1, 0.3 + TT * 0.05); paper(870, 'p1b', 1, 0.3 + TT * 0.05); paper(540, 'p1c', 1, 0.4);
  if (TT >= when('form')) handLetter('form', 540, 1210, 40, { col: SK.graph, key: 'lf1', reveal: ev(when('form'), 0.3) });
  if (TT >= when('vent', 1)) handLetter('vent', 190, 600, 40, { col: SK.graph, key: 'lv1', reveal: ev(when('vent', 1), 0.3) });
  if (scared) for (let i = 0; i < 3; i++) sweat(650 - i * 14, 690 + i * 12, ((TT * 1.3 + i * 0.33) % 1), 'sw1' + i);
  say([[S[0], ['a form,', 'a small room.'], [[1, 'room.']]], [when('smoke', 1), ['smoke pours in', 'through a vent.'], [[0, 'smoke']]], [when('nobody', 1), ['nobody else', 'moves.'], [[1, 'moves.']]]], S[0]);
},
// ---- 2. 1968, Columbia: the questionnaire --------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('COLUMBIA', 540, 470, 80, { face: 'marker', col: SK.ink, key: 'co2', reveal: ev(when('columbia'), 0.4) });
  if (TT >= when('university')) handLetter('University', 540, 545, 44, { col: SK.graph, key: 'un2', reveal: ev(when('university'), 0.3) });
  const rs = TT >= when('john') - 0.3;
  if (rs) {
    person(150, onGround(GY, 50), 50, { key: 'r1', outfit: 'coat', hair: 'short', hairCol: '#3b3b3b', mood: 'calm', look: [1, 0], arms: [-1.2, -1.2] });
    person(330, onGround(GY, 50), 50, { key: 'r2', outfit: 'coat', glasses: true, hair: 'mop', hairCol: '#7a5a3c', mood: 'happy', look: [1, 0], arms: [-1.2, 0.3] });
    handLetter('Darley', 150, 930, 40, { col: SK.graph, key: 'n2a', reveal: ev(when('john'), 0.3) });
    handLetter('Latane', 330, 930, 40, { col: SK.graph, key: 'n2b', reveal: ev(when('darley') + 0.5, 0.3) });
  }
  if (TT >= when('students', 1)) person(820, onGround(GY, 56), 56, { key: 'hero', mood: 'calm', look: [-1, -0.3], arms: [0.2, -1.2] });
  if (TT >= when('hand') - 0.2) {
    const k = ev(when('hand') - 0.2, 0.4), C = sketchBox(450, 620, 300, 330, 8, 0.03);
    gfill(C, '#fffdf6', { key: 'cbf', off: [5, 5], a: clamp(k * 2) }); gline(C, { closed: true, key: 'cb', w: 5, part: k });
    gfill(sketchBox(555, 600, 90, 40, 6, 0.02), '#9a948b', { key: 'clip', off: [0, 0], a: clamp(k * 2) });
    handLetter('questionnaire', 600, 700, 34, { col: SK.ink, key: 'q2', reveal: ev(when('questionnaire'), 0.4) });
    for (let i = 0; i < 4; i++) { gline(sketchBox(480, 750 + i * 48, 26, 26, 3, 0.02), { closed: true, key: 'bx' + i, w: 3, part: ev(when('questionnaire') + 0.3 + i * 0.1, 0.2) });
      gpencil([[525, 765 + i * 48], [710, 765 + i * 48]], { key: 'ql' + i, w: 3, a: 0.6, part: ev(when('questionnaire') + 0.35 + i * 0.1, 0.2) }); }
  }
  pageTag('1968');
  say([[S[1], ['1968,', 'Columbia University.'], [[1, 'Columbia']]], [when('john'), ['two psychologists', 'hand out a form.'], [[1, 'form.']]]], S[1]);
},
// ---- 3. the vent: white smoke --------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  vent(110, 500, ev(when('vent', 2) - 0.4, 0.4), 'v3');
  smoke(250, 550, when('puffs') - 0.2, 's3', { haze: ev(when('soon'), 2.5) });
  if (TT >= when('white')) handLetter('white smoke', 300, 470, 48, { face: 'marker', col: SK.graph, key: 'ws3', reveal: ev(when('white'), 0.4) });
  // a wall clock: the hand sweeps on "soon"
  const ck = loopPts(800, 520, 70, 70, 0.06);
  gfill(ck, '#fffdf6', { key: 'ckf', off: [4, 4] }); gline(ck, { key: 'cko', w: 5 });
  const ang = -Math.PI / 2 + 2 * Math.PI * EZ.io(ev(when('soon'), 1.4));
  gline([[800, 520], [800 + Math.cos(ang) * 52, 520 + Math.sin(ang) * 52]], { key: 'ckh', w: 5, second: false });
  person(560, seatY(80), 80, { key: 'hero', mood: TT >= when('hazy') ? 'scared' : (TT >= when('smoke', 2) ? 'puzzled' : 'calm'), look: TT >= when('smoke', 2) ? [-1, -0.5] : [0, 1], arms: [-0.8, -0.8] });
  table(1, 't3');
  paper(560, 'p3', 1, 0.6);
  stamp('HAZY', 720, 700, when('hazy'), -0.08, 'hz3');
  pageTag('the smoke');
  say([[S[2], ['white smoke puffs', 'through a vent.'], [[0, 'smoke']]], [when('soon'), ['soon the whole', 'room is hazy.'], [[1, 'hazy.']]]], S[2]);
},
// ---- 4. alone: three out of four report it -------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g4', GY);
  handLetter('ALONE', 540, 460, 84, { face: 'marker', col: SK.ink, key: 't4', reveal: ev(S[3], 0.3) });
  iconPeople(190, 560, 4, 1, 110, 3, ev(when('walked'), 0.9), 'i4', SK.terra);
  if (TT >= when('walked')) handLetter('3 out of 4', 355, 790, 64, { face: 'marker', col: SK.terra, key: 'n4', reveal: ev(when('walked'), 0.4) });
  if (TT >= when('reported', 1)) { checkMark(170, 860, 1, ev(when('reported', 1), 0.3), SK.green, 'ck4');
    handLetter('reported it', 380, 880, 46, { col: SK.ink, key: 'r4', reveal: ev(when('reported', 1), 0.4) }); }
  // the door, right
  const D = sketchBox(720, 640, 180, 595, 6, 0.02);
  gfill(D, '#ecc995', { key: 'df', off: [4, 4] }); gline(D, { closed: true, key: 'do', w: 5 });
  gfill(loopPts(745, 960, 10, 10, 0), SK.ink, { key: 'dk', off: [0, 0] });
  if (TT >= when('quickly')) handLetter('fast!', 810, 590, 50, { face: 'marker', col: SK.red, key: 'f4', reveal: ev(when('quickly'), 0.3) });
  const k = EZ.io(ev(when('walked'), 1.6));
  person(lerp(320, 640, k), onGround(GY, 50), 50, { key: 'hero', mood: 'wow', look: [1, 0], arms: [-1.2, -1.2] });
  pageTag('alone');
  say([[S[3], ['alone: 3 out of 4', 'walked out...'], [[0, '3 out of 4']]], [when('reported', 1), ['...and reported', 'the smoke.'], [[0, 'reported']]]], S[3]);
},
// ---- 5. two strangers who don't care -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  vent(110, 520, 1, 'v5');
  smoke(250, 570, S[4] - 4, 's5', { haze: 0.8 });
  handLetter('TWO STRANGERS', 540, 460, 72, { face: 'marker', col: SK.ink, key: 't5', reveal: ev(when('strangers'), 0.4) });
  const st = TT >= when('strangers') - 0.2, gl = TT >= when('glance') && TT < when('shrug') + 0.4, sh = TT >= when('shrug') && TT < when('keep');
  if (st) {
    person(200, seatY(55), 55, { key: 'st1', ...LEFT, mood: 'calm', look: gl ? [-1, -1] : [0.2, 1], arms: sh ? [0.5, 0.5] : [-1.2, -0.6] });
    person(870, seatY(55), 55, { key: 'st2', ...RIGHT, mood: 'calm', look: gl ? [-1, -1] : [-0.2, 1], arms: sh ? [0.5, 0.5] : [-0.6, -1.2] });
  }
  person(540, seatY(72), 72, { key: 'hero', mood: TT >= when('beside') ? 'scared' : 'puzzled', look: TT >= when('beside') ? [1, 0] : [-1, -0.5], arms: [-0.8, -0.8] });
  table(1, 't5');
  const wr = ev(when('writing'), 1.5);
  if (st) { paper(200, 'p5a', 1, wr); paper(870, 'p5b', 1, wr); }
  paper(540, 'p5c', 1, 0.5);
  speech(690, 640, 230, 110, ['meh.'], [860, 860], ev(when('shrug'), 0.3), 'sp5', { face: 'marker', size: 52, col: SK.graph });
  for (let i = 0; i < 3; i++) if (TT >= when('beside')) sweat(620 - i * 12, 840 + i * 10, ((TT * 1.3 + i * 0.33) % 1), 'sw5' + i);
  pageTag('your room');
  say([[S[4], ['two strangers', 'sit beside you.'], [[0, 'strangers']]], [when('they', 1), ['they glance, shrug,', 'and keep writing.'], [[0, 'shrug,']]]], S[4]);
},
// ---- 6. actors: only 1 in 10 reported -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g6', GY);
  person(140, onGround(GY, 50), 50, { key: 'st1', ...LEFT, mood: 'happy', look: [1, 0], arms: [-1.2, -1.2] });
  person(880, onGround(GY, 50), 50, { key: 'st2', ...RIGHT, mood: 'happy', look: [-1, 0], arms: [-1.2, -1.2] });
  stamp('ACTORS', 540, 500, when('actors'), -0.07, 's6');
  if (TT >= when('calm', 1)) handLetter('"stay calm"', 540, 620, 50, { col: SK.graph, key: 'sc6', reveal: ev(when('calm', 1), 0.3) });
  iconPeople(320, 700, 5, 2, 100, 1, ev(when('reported', 2), 0.3), 'i6', SK.terra);
  if (TT >= when('person')) handLetter('~1 in 10', 540, 1080, 80, { face: 'marker', col: SK.terra, key: 'n6', reveal: ev(when('person'), 0.4) });
  if (TT >= when('reported', 2)) handLetter('reported', 540, 1160, 44, { col: SK.ink, key: 'r6', reveal: ev(when('reported', 2), 0.3) });
  pageTag('the truth');
  say([[S[5], ['they were actors,', 'told to stay calm.'], [[1, 'actors,']]], [when('with'), ['with them there:', 'about 1 in 10.'], [[1, '1 in 10.']]]], S[5]);
},
// ---- 7. three real students: about 38% -----------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('WHO REPORTED IT?', 540, 470, 66, { face: 'marker', col: SK.ink, key: 't7', reveal: ev(S[6], 0.4) });
  const base = 1150, bars = [['alone', 75, SK.green, S[6] - 3, 200], ['3 real', 38, SK.terra, when('groups'), 500], ['actors', 10, SK.red, S[6] - 3, 800]];
  gline([[100, base], [960 - 30, base]], { key: 'ax7', w: 4 });
  bars.forEach(([lab, v, col, t, x], i) => {
    const k = ev(t, 0.6), h = v * 6 * EZ.io(k), P = [[x - 70, base], [x + 70, base], [x + 70, base - h], [x - 70, base - h]];
    if (k <= 0) return;
    scribbleFill(P, col, { key: 'b7' + i, gap: 12, w: 4, base: 0.25 });
    gline(P, { closed: true, key: 'bo7' + i, w: 4 });
    handLetter(lab, x, base + 60, 42, { col: SK.ink, key: 'l7' + i, reveal: ev(t, 0.3) });
    const vt = i === 1 ? when('cases') : t + 0.4;
    if (TT >= vt) handLetter('~' + v + '%', x, base - v * 6 - 26, 54, { face: 'marker', col: SK.ink, key: 'v7' + i, reveal: ev(vt, 0.3) });
  });
  if (TT >= when('real')) handLetter('no actors', 540, 560, 44, { col: SK.graph, key: 'na7', reveal: ev(when('real'), 0.3) });
  pageTag('groups');
  say([[S[6], ['even 3 real students', 'together...'], [[0, '3 real']]], [when('only', 2), ['...only about 38%', 'of those groups.'], [[0, '38%']]]], S[6]);
},
// ---- 8. the twist: everyone reads the calm faces -------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g8', GY);
  handLetter('THE TWIST', 540, 460, 80, { face: 'marker', col: SK.red, key: 't8', reveal: ev(when('twist'), 0.3) });
  const steam = TT >= when('steam') - 0.2;
  person(200, onGround(GY, 55), 55, { key: 'st1', ...LEFT, mood: steam ? 'puzzled' : 'calm', look: [1, 0], arms: [-1.2, -1.2] });
  person(540, onGround(GY, 62), 62, { key: 'hero', mood: steam ? 'puzzled' : 'calm', look: [TT >= when('trusted') ? Math.sin(TT * 2.2) : 0, 0], arms: [-1.2, -1.2] });
  person(880, onGround(GY, 55), 55, { key: 'st2', ...RIGHT, mood: steam ? 'puzzled' : 'calm', look: [-1, 0], arms: [-1.2, -1.2] });
  if (!steam) speech(330, 560, 420, 150, ["don't look", 'silly!'], [540, 900], ev(when('silly'), 0.3), 'sp8', { face: 'hand', size: 50 });
  if (TT >= when('trusted') && !steam) {
    ctx.save(); ctx.setLineDash([12, 10]);
    gpencil([[270, 950], [380, 900], [470, 950]], { key: 'ar8a', w: 3, part: ev(when('trusted'), 0.3) });
    gpencil([[610, 950], [720, 900], [810, 950]], { key: 'ar8b', w: 3, part: ev(when('trusted') + 0.2, 0.3) });
    ctx.restore();
    handLetter('calm = fine?', 540, 790, 50, { face: 'marker', col: SK.ink, key: 'cf8', reveal: ev(when('faces'), 0.3) });
  }
  speech(70, 620, 300, 120, ['just steam'], [200, 960], ev(when('steam'), 0.3), 'sp8a', { face: 'hand', size: 46 });
  speech(620, 620, 300, 120, ['truth gas?'], [880, 960], ev(when('truth'), 0.3), 'sp8b', { face: 'hand', size: 46 });
  pageTag('the twist');
  say([[S[7], ['nobody wanted', 'to look silly.'], [[1, 'silly.']]], [when('so'), ['so everyone trusted', 'the calm faces.'], [[1, 'calm']]], [when('some'), ['some called it steam,', 'or truth gas.'], [[1, 'truth gas.']]]], S[7]);
},
// ---- 9. your turn: would you stand up first? -----------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('WOULD YOU', 540, 470, 84, { face: 'marker', col: SK.ink, key: 't9a', reveal: ev(S[8], 0.4) });
  if (TT >= when('stand') - 0.3) handLetter('STAND UP?', 540, 580, 84, { face: 'marker', col: SK.terra, key: 't9b', reveal: ev(when('stand') - 0.3, 0.4) });
  vent(110, 660, 1, 'v9');
  smoke(250, 710, S[8] - 4, 's9', { haze: ev(when('filled'), 2), dx: 90 });
  const up = TT >= when('first');
  person(190, onGround(GY, 52), 52, { key: 'st1', ...LEFT, mood: 'calm', look: [1, 0], arms: [-1.2, -1.2] });
  person(850, onGround(GY, 52), 52, { key: 'st2', ...RIGHT, mood: 'calm', look: [-1, 0], arms: [-1.2, -1.2] });
  person(540, onGround(GY, 84), 84, { key: 'hero', mood: up ? 'wow' : 'puzzled', look: [0, -0.4], arms: up ? [0.9, 0.9] : [-1.2, -1.2] });
  if (TT >= when('stayed')) { handLetter('calm', 190, 900, 40, { col: SK.graph, key: 'c9a', reveal: ev(when('stayed'), 0.3) });
    handLetter('calm', 850, 900, 40, { col: SK.graph, key: 'c9b', reveal: ev(when('stayed') + 0.2, 0.3) }); }
  pageTag('your turn');
  say([[S[8], ['smoke fills the room.', 'everyone stays calm.'], [[1, 'calm.']]], [when('would'), ['would you be the', 'first to stand up?'], [[1, 'first']]]], S[8]);
},
];
