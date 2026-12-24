// =====================================================================
//  SCENES — The One Dollar Lie (Festinger & Carlsmith, 1959), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a student, terracotta t-shirt) · the researcher (lab coat) · the next student (blue) · a $20 student (green).
// =====================================================================

const GY = 1235;
const HITS = [when('boring', 1), when('others'), when('enjoyable'), when('twist'), when('believed')];
const MONEY = '#cfe3c0';

// a peg board: 4 x 3 square pegs, `spin` = which peg is turning right now
function pegBoard(x, y, w, h, key, part = 1, spin = -1) {
  const P = sketchBox(x, y, w, h, 8, 0.03);
  gfill(P, SK.wood, { key: key + 'f', off: [5, 5], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, part });
  if (part < 0.6) return;
  for (let i = 0; i < 12; i++) {
    const cx = x + w * (0.17 + (i % 4) * 0.22), cy = y + h * (0.22 + Math.floor(i / 4) * 0.28), s = Math.min(w, h) * 0.07;
    const a = i === spin ? (TT * 3) % (Math.PI / 2) : 0;
    const Q = [0, 1, 2, 3].map((k) => [cx + Math.cos(a + k * Math.PI / 2 + Math.PI / 4) * s * 1.41, cy + Math.sin(a + k * Math.PI / 2 + Math.PI / 4) * s * 1.41]);
    gfill(Q, '#fffdf6', { key: key + 'pf' + i, off: [2, 2] }); gline(Q, { closed: true, key: key + 'p' + i, w: 3, second: false });
  }
}
// a wall clock whose minute hand races
function clock(cx, cy, r, key, part = 1, speed = 4) {
  gfill(loopPts(cx, cy, r, r, 0, 0, 30), '#fffdf6', { key: key + 'f', off: [4, 4], a: clamp(part * 2) });
  gline(loopPts(cx, cy, r, r, 0.06), { key, w: 5, part });
  const a = -Math.PI / 2 + TT * speed;
  gline([[cx, cy], [cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78]], { key: key + 'm', w: 4, second: false, a: clamp(part * 2) });
  gline([[cx, cy], [cx + r * 0.45, cy - r * 0.1]], { key: key + 'h', w: 6, second: false, a: clamp(part * 2) });
}
// a banknote with a marker amount
function bill(x, y, w, h, amt, key, part = 1) {
  if (part <= 0) return;
  const P = sketchBox(x, y, w, h, 6, 0.03);
  gfill(P, MONEY, { key: key + 'f', off: [5, 5], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, col: SK.green, part });
  gline(loopPts(x + w / 2, y + h / 2, h * 0.3, h * 0.3, 0.06), { key: key + 'o', w: 3, col: SK.green, part });
  handLetter(amt, x + w / 2, y + h / 2 + h * 0.13, h * 0.38, { face: 'marker', col: SK.green, key: key + 'a', reveal: clamp(part * 1.5 - 0.5) });
}
// a tray of spools; k = how many spools are on it (0..6)
function sprays(x, y, key, k, part = 1) {
  const P = [[x, y], [x + 380, y], [x + 360, y + 70], [x + 20, y + 70]];
  gfill(P, SK.wood, { key: key + 'f', off: [4, 4], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, part });
  for (let i = 0; i < Math.floor(k); i++) {
    const cx = x + 50 + i * 56, R = [[cx - 18, y - 4], [cx - 18, y - 70], [cx + 18, y - 70], [cx + 18, y - 4]];
    gfill(R, '#e8d3a8', { key: key + 's' + i, off: [2, 2] }); gline(R, { closed: true, key: key + 'so' + i, w: 3, second: false });
    gline([[cx - 24, y - 70], [cx + 24, y - 70]], { key: key + 'st' + i, w: 5, second: false }); gline([[cx - 24, y - 4], [cx + 24, y - 4]], { key: key + 'sb' + i, w: 5, second: false });
  }
}
// a horizontal fun-o-meter from -5 (dull) to +5 (fun): x0..x1 at y
function funScale(x0, x1, y, key, part = 1) {
  gline([[x0, y], [x1, y]], { key, w: 6, part });
  for (let i = 0; i <= 10; i++) { const x = lerp(x0, x1, i / 10), h = i === 5 ? 26 : 14; gline([[x, y - h], [x, y + h]], { key: key + 't' + i, w: 3, second: false, a: clamp(part * 2 - 1) }); }
}

const SCENES = [
// ---- 1. the most boring hour: a full first frame ----------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('THE MOST', 540, 370, 96, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  handLetter('BORING HOUR.', 540, 480, 104, { face: 'marker', col: SK.red, key: 'h2', reveal: 1 });
  clock(780, 640, 70, 'ck1', 1, 3);
  pegBoard(600, 800, 320, 250, 'pb1', 1, Math.floor(TT / 1.2) % 12);
  const bored = TT >= 0.9;
  person(300, onGround(GY, 110), 110, { key: 'hero', mood: TT >= when('boring', 1) ? 'angry' : (bored ? 'puzzled' : 'calm'), look: [1, 0.4], arms: [-1.2, -0.3] });
  if (bored) for (let i = 0; i < 2; i++) sweat(420 + i * 16, 760 + i * 12, ((TT * 0.9 + i * 0.5) % 1), 'sw1' + i);
  say([[S[0], ['an hour turning', 'wooden pegs.'], [[1, 'pegs.']]], [when('boring', 1) - 0.5, ['the most boring', 'hour of your life.'], [[0, 'boring']]]], S[0]);
},
// ---- 2. 1959, Stanford: spools and pegs ----------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('STANFORD', 540, 470, 76, { face: 'marker', col: SK.ink, key: 'st2', reveal: ev(when('stanford'), 0.4) });
  if (TT >= when('performance')) handLetter('"a study of performance"', 540, 560, 44, { col: SK.graph, key: 'pf2', reveal: ev(when('performance') - 0.5, 0.5) });
  const tk = TT >= when('spools') ? 6 - Math.abs(((TT - when('spools')) * 3) % 12 - 6) : 0;
  sprays(110, 830, 'tr2', tk, ev(when('spools') - 0.2, 0.4));
  if (TT >= when('pegs', 2)) pegBoard(600, 640, 300, 230, 'pb2', ev(when('pegs', 2) - 0.2, 0.4), Math.floor(TT / 0.6) % 12);
  if (TT >= when('over', 1)) arrowPencil(loopPts(750, 960, 110, 50, 0.25), ev(when('over', 1), 0.8), { key: 'lp2', w: 4 });
  person(300, onGround(GY, 56), 56, { key: 'hero', mood: 'puzzled', look: [0, -1], arms: [-1.2, 0.2] });
  pageTag('1959');
  say([[S[1], ['1959, Stanford.'], [[0, 'Stanford.']]], [when('called'), ['"a study of', 'performance."'], [[1, 'performance."']]],
       [when('spools'), ['spools. pegs.', 'over and over.'], [[1, 'over and over.']]]], S[1]);
},
// ---- 3. the favour: tell them it was fun ---------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  // the door to the waiting room, with the next student
  const dp = ev(when('next') - 0.2, 0.4), D = sketchBox(740, 760, 180, 475, 6, 0.03);
  gfill(D, '#e9dcc0', { key: 'drf', off: [4, 4], a: clamp(dp * 2) }); gline(D, { closed: true, key: 'dr', w: 5, part: dp });
  if (TT >= when('waiting')) { person(830, onGround(GY, 46), 46, { key: 'nx', shirt: '#8fa7c2', hair: 'short', mood: 'calm', look: [-1, 0], arms: [-1.2, -1.2] });
    handLetter('waiting', 830, 735, 44, { col: SK.graph, key: 'wt3', reveal: ev(when('waiting'), 0.3) }); }
  person(190, onGround(GY, 62), 62, { key: 'res', outfit: 'coat', glasses: true, hair: 'short', hairCol: '#555', mood: 'happy', look: [1, 0], arms: [-1.2, 0.3] });
  person(470, onGround(GY, 62), 62, { key: 'hero', mood: TT >= when('fun') ? 'puzzled' : 'calm', look: [-1, 0], arms: [-1.2, -1.2] });
  speech(90, 420, 520, 230, ['tell them it was', 'FUN!'], [200, 760], ev(when('tell', 1), 0.3) > 0 ? clamp(ev(when('tell', 1), 0.3) * 0.5 + ev(when('fun'), 0.3) * 0.5) : 0, 'sp3', { face: 'marker', size: 60, col: SK.ink });
  pageTag('the favour');
  say([[S[2], ['the researcher', 'asks a favour.'], [[0, 'researcher']]], [when('tell', 1), ['tell the next student', 'the tasks were fun.'], [[1, 'fun.']]]], S[2]);
},
// ---- 4. the pay: one dollar or twenty ---------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g4', GY);
  handLetter('for a small lie...', 540, 480, 56, { col: SK.ink, key: 'sl4', reveal: ev(when('small'), 0.5) });
  bill(110, 540, 340, 170, '$1', 'b1', ev(when('paid', 1), 0.4));
  if (TT >= when('others')) bill(560, 540, 340, 170, '$20', 'b20', ev(when('others'), 0.4));
  person(280, onGround(GY, 62), 62, { key: 'hero', mood: TT >= when('paid', 1) ? 'wow' : 'calm', look: [0, -1], arms: [-1.2, -1.2] });
  if (TT >= when('others')) person(730, onGround(GY, 62), 62, { key: 'o20', shirt: '#7fa77a', hair: 'mop', hairCol: '#7a5a3c', mood: 'happy', look: [0, -1], arms: [0.6, 0.6] });
  pageTag('the pay');
  say([[S[3], ['for that small lie:'], [[0, 'small lie:']]], [when('some'), ['some get', 'one dollar.'], [[1, 'one dollar.']]], [when('others'), ['others get', 'twenty dollars.'], [[1, 'twenty dollars.']]]], S[3]);
},
// ---- 5. you tell the lie; later, the real question ---------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g5', GY);
  person(260, onGround(GY, 66), 66, { key: 'hero', mood: TT >= when('really') ? 'puzzled' : 'happy', look: [1, -0.3], arms: [-1.2, 0.5] });
  if (TT < when('later')) speech(80, 430, 430, 200, ['it was', 'so fun!'], [230, 780], ev(S[4] + 0.2, 0.4), 'sp5', { face: 'hand', size: 56 });
  // the questionnaire card
  if (TT >= when('later')) {
    const cp = ev(when('later') - 0.1, 0.4), C = sketchBox(480, 430, 440, 460, 8, 0.03);
    gfill(C, '#fffdf6', { key: 'q5f', off: [5, 5], a: clamp(cp * 2) }); gline(C, { closed: true, key: 'q5', w: 5, part: cp });
    handLetter('QUESTION', 700, 500, 40, { face: 'marker', col: SK.graph, key: 'q5h', reveal: ev(when('later'), 0.3) });
    handLetter('how did you', 700, 590, 46, { col: SK.ink, key: 'q5a', reveal: ev(when('asks', 2), 0.4) });
    handLetter('REALLY feel?', 700, 660, 52, { face: 'marker', col: SK.red, key: 'q5b', reveal: ev(when('really'), 0.4) });
    funScale(530, 870, 780, 'fs5', ev(when('felt'), 0.5));
    handLetter('dull', 560, 850, 36, { col: SK.graph, key: 'q5d', reveal: ev(when('felt') + 0.3, 0.3) });
    handLetter('fun', 840, 850, 36, { col: SK.graph, key: 'q5u', reveal: ev(when('felt') + 0.4, 0.3) });
  }
  pageTag('the lie');
  say([[S[4], ['you tell the lie.'], [[0, 'lie.']]], [when('later'), ['later: how did you', 'REALLY feel?'], [[1, 'REALLY']]]], S[4]);
},
// ---- 6. the result -----------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('HOW FUN WAS IT?', 540, 500, 70, { face: 'marker', col: SK.ink, key: 't6', reveal: ev(S[5], 0.4) });
  const x0 = 140, x1 = 920, y = 800, at = (v) => lerp(x0, x1, (v + 5) / 10);
  funScale(x0, x1, y, 'fs6', ev(S[5] + 0.2, 0.5));
  handLetter('DULL', 190, 900, 44, { face: 'marker', col: SK.graph, key: 'd6', reveal: ev(S[5] + 0.4, 0.3) });
  handLetter('FUN', 875, 900, 44, { face: 'marker', col: SK.graph, key: 'f6', reveal: ev(S[5] + 0.5, 0.3) });
  // $20: about zero (drawn above the line) · $1: about +1.35 (drawn below)
  if (TT >= when('dull')) { const x = at(-0.05), k = ev(when('dull') - 0.4, 0.4);
    gline([[x, 660], [x, y - 14]], { key: 'm20', w: 5, part: k }); bill(x - 75, 590, 150, 74, '$20', 'mb20', k); }
  if (TT >= when('enjoyable')) { const x = at(1.35), k = ev(when('enjoyable') - 0.3, 0.4);
    gline([[x, y + 14], [x, 960]], { key: 'm1', w: 5, col: SK.terra, part: k }); bill(x - 75, 960, 150, 74, '$1', 'mb1', k);
    handLetter('+1.35', x + 150, 1010, 44, { face: 'marker', col: SK.terra, key: 'v1', reveal: ev(when('enjoyable') + 0.3, 0.3) }); }
  if (TT >= when('dull')) handLetter('about 0', at(-0.05) - 170, 640, 40, { col: SK.ink, key: 'v20', reveal: ev(when('dull'), 0.3) });
  handLetter('scale: -5 to +5', 540, 1150, 36, { col: SK.graph, key: 'sc6', reveal: ev(when('rated') , 0.4) });
  pageTag('the result');
  say([[S[5], ['$20 group:', 'still dull.'], [[1, 'dull.']]], [when('actually'), ['$1 group:', 'enjoyable!'], [[1, 'enjoyable!']]]], S[5]);
},
// ---- 7. the twist: a good reason vs not enough -----------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('THE TWIST', 540, 485, 70, { face: 'marker', col: SK.red, key: 't7', reveal: ev(when('twist'), 0.3) });
  const L = sketchBox(110, 540, 380, 380, 10, 0.03), R = sketchBox(560, 540, 360, 380, 10, 0.03), kl = ev(when('reason') - 0.6, 0.4), kr = ev(when('something') - 1.3, 0.4);
  if (kl > 0) { gfill(L, '#fffdf6', { key: 'l7f', off: [5, 5], a: clamp(kl * 2) }); gline(L, { closed: true, key: 'l7', w: 5, part: kl });
    handLetter('$20', 300, 690, 100, { face: 'marker', col: SK.green, key: 'l7a', reveal: kl });
    handLetter('good reason', 300, 790, 46, { col: SK.ink, key: 'l7b', reveal: ev(when('reason'), 0.4) });
    if (TT >= when('reason') + 0.4) checkMark(300, 870, 1.1, ev(when('reason') + 0.4, 0.3), SK.green, 'ck7'); }
  if (kr > 0) { gfill(R, '#fffdf6', { key: 'r7f', off: [5, 5], a: clamp(kr * 2) }); gline(R, { closed: true, key: 'r7', w: 5, part: kr });
    handLetter('$1', 740, 690, 100, { face: 'marker', col: SK.terra, key: 'r7a', reveal: kr });
    handLetter('not enough', 740, 790, 46, { col: SK.ink, key: 'r7b', reveal: ev(when('something') - 1.0, 0.4) });
    const kx = ev(when('something') - 0.6, 0.3); gline([[700, 830], [780, 900]], { key: 'x7a', w: 7, col: SK.red, second: false, part: kx }); gline([[780, 830], [700, 900]], { key: 'x7b', w: 7, col: SK.red, second: false, part: ev(when('something') - 0.4, 0.3) }); }
  stamp('SOMETHING GIVES', 540, 1100, when('give'), -0.05, 's7');
  pageTag('why?');
  say([[S[6], ['$20: a good', 'reason to lie.'], [[1, 'reason']]], [when('something') - 1.3, ['$1: not enough.'], [[0, 'not enough.']]], [when('something'), ['so something', 'had to give.'], [[1, 'give.']]]], S[6]);
},
// ---- 8. your mind changes to match your words ---------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g8', GY);
  const changed = TT >= when('believed');
  person(540, onGround(GY, 70), 70, { key: 'hero', mood: changed ? 'happy' : 'puzzled', look: [0, -1], arms: [-1.2, -1.2] });
  // the belief cloud: "boring" gets scribbled out, then "fun" takes its place
  const cp = ev(when('mind') - 0.3, 0.4), C = loopPts(540, 520, 330, 120, 0.04, -2.2, 40);
  gfill(C, '#fffdf6', { key: 'c8f', off: [5, 5], a: clamp(cp * 2) }); gline(C, { closed: true, key: 'c8', w: 5, part: cp });
  for (const [x, y, r] of [[470, 700, 22], [500, 760, 14]]) gline(loopPts(x, y, r, r, 0.05), { key: 'cb' + x, w: 4, part: cp });
  if (!changed) { handLetter('it was boring.', 540, 545, 64, { col: SK.ink, key: 'b8', reveal: ev(when('mind'), 0.4) });
    if (TT >= when('quietly')) graphiteScribble(540, 525, 360, 60, 'sc8', { n: 28 }); }
  else handLetter('it was FUN.', 540, 550, 76, { face: 'marker', col: SK.terra, key: 'f8', reveal: ev(when('believed'), 0.4) });
  if (TT >= when('match')) { handLetter('said = believe', 540, 830, 54, { face: 'marker', col: SK.ink, key: 'eq8', reveal: ev(when('match'), 0.4) }); }
  pageTag('your mind');
  say([[S[7], ['your mind quietly', 'changed what you believed,'], [[1, 'believed,']]], [when('match'), ['to match what you', 'already said out loud.'], [[0, 'match']]]], S[7]);
},
// ---- 9. your turn ------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('TALKED INTO IT?', 540, 490, 70, { face: 'marker', col: SK.red, key: 't9', reveal: ev(when('talked'), 0.4) });
  [['that job', 110, -0.05], ['that habit', 400, 0.04], ['that plan', 690, -0.03]].forEach(([s, x, rot], i) => {
    const k = ev(when('liking') + i * 0.25, 0.4), P = sketchBox(x, 570, 240, 170, 6, 0.03);
    if (k <= 0) return;
    gfill(P, '#fffdf6', { key: 'n9f' + i, off: [5, 5], a: clamp(k * 2) }); gline(P, { closed: true, key: 'n9' + i, w: 5, part: k });
    handLetter(s, x + 120, 645, 42, { col: SK.ink, key: 'n9t' + i, reveal: ev(when('liking') + i * 0.25 + 0.2, 0.3) });
    checkMark(x + 120, 700, 0.7, ev(when('liking') + i * 0.25 + 0.4, 0.3), SK.terra, 'ck9' + i);
  });
  person(540, onGround(GY, 84), 84, { key: 'hero', mood: 'puzzled', look: [0, -1], arms: [-1.2, 0.3] });
  pageTag('your turn');
  say([[S[8], ['what have you talked', 'yourself into liking?'], [[1, 'liking?']]], [when('because'), ['just because', 'you said you did?'], [[1, 'said']]], [when('tell', 3), ['tell me in', 'the comments.'], [[1, 'comments.']]]], S[8]);
},
];
