// =====================================================================
//  SCENES — The Car Crash Questions (Loftus & Palmer, 1974), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a student, terracotta t-shirt) · other students (blue/green/khaki).
// =====================================================================

const GY = 1235;
const HITS = [when('crash'), when('smashed', 1), when('glass', 1), when('memory')];

// a doodle car: body + cabin + two wheels; (x, y) = bottom centre of the body, s = scale, dir = +1 faces right
function car(x, y, s, dir, col, key, part = 1, dent = 0) {
  const w = 180 * s, h = 52 * s, f = dir * w / 2;
  const BD = [[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h + dent * 20 * s], [x + w / 2 + dent * -18 * s * dir, y]];
  const CB = [[x - f * 0.55, y - h], [x - f * 0.35, y - h - 40 * s], [x + f * 0.2, y - h - 40 * s], [x + f * 0.45, y - h]];
  gfill(BD, col, { key: key + 'bf', off: [4, 4], a: clamp(part * 2) }); gfill(CB, '#fffdf6', { key: key + 'cf', off: [3, 3], a: clamp(part * 2) });
  gline(BD, { closed: true, key: key + 'b', w: 4.5, part }); gline(CB, { key: key + 'c', w: 4, second: false, part });
  for (const k of [-0.3, 0.3]) { const R = loopPts(x + k * w, y + 4 * s, 20 * s, 20 * s, 0.06); gfill(R, SK.ink, { key: key + 'w' + k, off: [0, 0], a: clamp(part * 2) }); }
}
// two cars meeting in the middle of a frame; k 0..1 = how far they've driven
function crashPair(cx, y, s, gap, k, key, boom = 0) {
  const d = lerp(gap, 92 * s, EZ.io(clamp(k)));
  car(cx - d, y, s, 1, '#8fa7c2', key + 'L', 1, boom ? 0.8 : 0);
  car(cx + d, y, s, -1, '#c9b27c', key + 'R', 1, boom ? 0.8 : 0);
  if (boom > 0 && boom < 1) sparkle(cx, y - 50 * s, 70 * s, boom, key + 'bm', SK.red);
}
// a film screen / frame with a pencil border
function frame(x, y, w, h, key, part = 1) {
  const P = sketchBox(x, y, w, h, 8, 0.03);
  gfill(P, '#fffdf6', { key: key + 'f', off: [5, 5], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, part });
}
// a speedometer: needle 0..1 across the dial
function gauge(cx, cy, r, needle, key, part = 1) {
  gline(arcPts(cx, cy, r, Math.PI, TAU, 24), { key: key + 'a', w: 6, part });
  for (let i = 0; i <= 6; i++) { const a = Math.PI + i / 6 * Math.PI; gline([[cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], { key: key + 't' + i, w: 3, second: false, part }); }
  const a = Math.PI + clamp(needle) * Math.PI;
  gline([[cx, cy], [cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78]], { key: key + 'n', w: 7, col: SK.red, second: false, a: clamp(part * 2) });
  gfill(loopPts(cx, cy, 12, 12, 0), SK.ink, { key: key + 'c', off: [0, 0], a: clamp(part * 2) });
}

const SCENES = [
// ---- 1. you saw a crash: a full first frame -------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('YOU SAW', 540, 380, 96, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  handLetter('A CRASH.', 540, 488, 110, { face: 'marker', col: SK.red, key: 'h2', reveal: 1 });
  const hit = 1.1;
  crashPair(540, 640, 0.85, 380, TT / hit, 'c1', TT >= hit ? ev(hit, 0.6) : 0);
  const rw = TT >= when('rewrite');
  person(540, onGround(GY, 100), 100, { key: 'hero', mood: rw ? 'puzzled' : (TT >= hit ? 'wow' : 'calm'), look: [0, -0.8], arms: [-1.2, -1.2] });
  if (TT >= when('question', 1)) handLetter('?', 760, 820, 110, { face: 'marker', col: SK.red, key: 'q1', reveal: ev(when('question', 1), 0.2) });
  if (rw) { eraserTool(540 + 60 * Math.sin(TT * 9), 600, -0.4, 1); graphiteScribble(540, 610, 300, 70, 'rw1', { n: 30 }); }
  say([[S[0], ['you just watched', 'two cars crash.'], [[1, 'crash.']]], [when('question', 1), ['one question will', 'rewrite what you saw.'], [[1, 'rewrite']]]], S[0]);
},
// ---- 2. 1974: the films ------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  const fp = ev(when('films') - 0.3, 0.5);
  frame(170, 430, 740, 400, 'scr', fp);
  if (TT >= when('films')) { handLetter('FILM', 260, 490, 40, { face: 'marker', col: SK.graph, key: 'flm', reveal: ev(when('films'), 0.3) });
    const loop = ((TT - when('films')) % 2.4) / 1.6; crashPair(540, 720, 1, 300, loop, 'c2', loop >= 1 ? clamp((loop - 1) * 1.6) : 0); }
  if (TT >= when('accidents')) handLetter('car accidents', 540, 800, 44, { col: SK.red, key: 'acc', reveal: ev(when('accidents'), 0.3) });
  person(540, onGround(GY, 54), 54, { key: 'hero', mood: 'wow', look: [0, -1], arms: [-1.2, -1.2] });
  if (TT >= when('students', 1)) [[260, '#8fa7c2', 'short'], [820, '#7fa77a', 'mop']].forEach(([x, c, h], i) =>
    person(x, onGround(GY, 48), 48, { key: 'st' + i, shirt: c, hair: h, hairCol: i ? '#7a5a3c' : '#333', mood: 'calm', look: [i ? -0.5 : 0.5, -1], arms: [-1.2, -1.2] }));
  pageTag('1974');
  say([[S[1], ['1974.']], [when('shows'), ['you and other students', 'watch short films...'], [[1, 'films...']]], [when('car'), ['...of car accidents.'], [[0, 'accidents.']]]], S[1]);
},
// ---- 3. the question sheet ----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  const sp = ev(when('sheet') - 0.3, 0.4);
  frame(150, 420, 560, 520, 'qs', sp);
  handLetter('QUESTIONS', 430, 490, 44, { face: 'marker', col: SK.graph, key: 'qh', reveal: ev(when('sheet'), 0.3) });
  handLetter('How fast were the', 430, 590, 42, { col: SK.ink, key: 'q3a', reveal: ev(when('fast'), 0.5) });
  handLetter('cars going when', 430, 650, 42, { col: SK.ink, key: 'q3b', reveal: ev(when('going'), 0.4) });
  handLetter('they', 270, 720, 42, { col: SK.ink, key: 'q3c', reveal: ev(when('hit', 1) - 0.3, 0.2) });
  if (TT >= when('hit', 1)) { const [x0, x1] = handLetter('HIT', 380, 724, 56, { face: 'marker', col: SK.red, key: 'q3h', reveal: ev(when('hit', 1), 0.2) });
    highlight(x0 - 8, x1 + 8, 708, 54, ev(when('hit', 1) + 0.2, 0.3)); }
  handLetter('each other?', 560, 720, 42, { col: SK.ink, key: 'q3d', reveal: ev(when('each'), 0.3) });
  gpencil([[220, 840], [480, 840]], { key: 'ans', w: 3, a: 0.7, part: ev(when('each') + 0.3, 0.3) });
  handLetter('___ mph', 560, 850, 42, { col: SK.graph, key: 'mph3', reveal: ev(when('each') + 0.4, 0.3) });
  person(820, onGround(GY, 60), 60, { key: 'hero', mood: 'puzzled', look: [-1, -0.6], arms: [-1.2, 0.4] });
  pencilTool(745, 1000, -0.75, 1);
  pageTag('the question');
  say([[S[2], ['the question sheet', 'asks how fast...'], [[1, 'how fast...']]], [when('hit', 1) - 0.4, ['...when they', 'HIT each other.'], [[1, 'HIT']]]], S[2]);
},
// ---- 4. one word is different -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('...when they ____ each other?', 520, 450, 46, { col: SK.ink, key: 'fr4', reveal: ev(when('different'), 0.6) });
  const words = [['smashed', when('smashed', 1), SK.red], ['collided', when('collided'), SK.ink], ['bumped', when('bumped'), SK.ink], ['contacted', when('contacted', 1), SK.green]];
  words.forEach(([wd, t, col], i) => {
    const y = 560 + i * 165, P = sketchBox(300, y, 440, 120, 10, 0.03), k = ev(t - 0.15, 0.25);
    if (k <= 0) return;
    gfill(P, '#fffdf6', { key: 'cd' + i + 'f', off: [5, 5], a: clamp(k * 2) }); gline(P, { closed: true, key: 'cd' + i, w: 5, part: k });
    handLetter(wd, 520, y + 80, 64, { face: 'marker', col, key: 'cw' + i, reveal: ev(t, 0.25) });
  });
  if (TT >= when('contacted', 1)) arrowPencil([[820, 620], [860, 900], [820, 1150]], ev(when('contacted', 1) + 0.2, 0.5), { key: 'ar4', w: 4 });
  pageTag('one word');
  say([[S[3], ['other students get', 'one different word.'], [[1, 'one different word.']]], [when('smashed', 1), ['smashed. collided.', 'bumped. contacted.'], [[0, 'smashed.']]]], S[3]);
},
// ---- 5. the speed guesses --------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g5', GY);
  const t1 = when('smashed', 2), t2 = when('contacted', 2);
  handLetter('SMASHED', 290, 520, 60, { face: 'marker', col: SK.red, key: 'l5a', reveal: ev(t1, 0.3) });
  gauge(290, 820, 160, 0.68 * EZ.io(ev(t1 + 0.3, 0.8)), 'ga', ev(t1, 0.4));
  if (TT >= t1 + 0.8) handLetter('about 41 mph', 290, 900, 50, { face: 'marker', col: SK.ink, key: 'v5a', reveal: ev(t1 + 0.8, 0.4) });
  if (TT >= t2 - 0.2) {
    handLetter('CONTACTED', 770, 520, 56, { face: 'marker', col: SK.green, key: 'l5b', reveal: ev(t2, 0.3) });
    gauge(770, 820, 160, 0.53 * EZ.io(ev(t2 + 0.3, 0.8)), 'gb', ev(t2, 0.4));
    if (TT >= t2 + 0.8) handLetter('about 32 mph', 770, 900, 50, { face: 'marker', col: SK.ink, key: 'v5b', reveal: ev(t2 + 0.8, 0.4) });
  }
  stamp('SAME FILM', 540, 1090, when('same'), -0.06, 's5');
  pageTag('the guesses');
  say([[S[4], ['smashed: about', '41 mph.'], [[0, 'smashed:']]], [t2, ['contacted:', 'about 32.'], [[0, 'contacted:']]], [when('same'), ['same film.'], [[0, 'same film.']]]], S[4]);
},
// ---- 6. a week later -----------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g6', GY);
  // a calendar page flips on "week"
  const cp = ev(when('week') - 0.2, 0.4), CL = sketchBox(110, 420, 260, 260, 8, 0.03);
  gfill(CL, '#fffdf6', { key: 'clf', off: [5, 5], a: clamp(cp * 2) }); gline(CL, { closed: true, key: 'cl', w: 5, part: cp });
  gfill([[112, 422], [368, 422], [368, 490], [112, 490]], SK.red, { key: 'clt', off: [0, 0], a: 0.8 * clamp(cp * 2) });
  handLetter('+7', 240, 610, 110, { face: 'marker', col: SK.ink, key: 'cl7', reveal: ev(when('week'), 0.3) });
  handLetter('days', 240, 660, 36, { col: SK.graph, key: 'cld', reveal: ev(when('week') + 0.2, 0.3) });
  person(270, onGround(GY, 64), 64, { key: 'hero', mood: TT >= when('glass', 1) ? 'puzzled' : 'calm', look: [1, -0.4], arms: [-1.2, -1.2] });
  // the new question
  if (TT >= when('question', 3) - 0.2) {
    const qp = ev(when('question', 3) - 0.2, 0.4);
    frame(470, 440, 450, 420, 'qs6', qp);
    handLetter('QUESTION 2', 695, 510, 40, { face: 'marker', col: SK.graph, key: 'q6h', reveal: ev(when('question', 3), 0.3) });
    handLetter('Did you see any', 695, 620, 42, { col: SK.ink, key: 'q6a', reveal: ev(when('did'), 0.4) });
    if (TT >= when('broken')) { const [x0, x1] = handLetter('broken glass?', 695, 700, 52, { face: 'marker', col: SK.red, key: 'q6b', reveal: ev(when('broken'), 0.4) }); highlight(x0 - 6, x1 + 6, 684, 50, ev(when('glass', 1) + 0.3, 0.3)); }
    handLetter('yes  /  no', 695, 800, 44, { col: SK.ink, key: 'q6c', reveal: ev(when('glass', 1) + 0.4, 0.3) });
  }
  if (TT >= when('glass', 1)) handLetter('?', 370, 900, 90, { face: 'marker', col: SK.graph, key: 'q6q', reveal: ev(when('glass', 1), 0.2) });
  pageTag('a week later');
  say([[S[5], ['a week later,', 'you come back.'], [[0, 'a week later,']]], [when('question', 3), ['one more question.'], [[0, 'question.']]], [when('did'), ['did you see any', 'broken glass?'], [[1, 'broken glass?']]]], S[5]);
},
// ---- 7. who said yes ---------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('"I saw broken glass"', 540, 450, 56, { face: 'marker', col: SK.ink, key: 't7', reveal: ev(S[6], 0.4) });
  const base = 1150;
  gline([[140, base], [940, base]], { key: 'ax7', w: 5, part: ev(S[6], 0.4) });
  const bars = [['smashed', 230, 450, when('smashed', 3), SK.red, 'about 1 in 3'], ['hit', 590, 200, when('hit', 2), SK.graph, 'about 1 in 7']];
  bars.forEach(([lab, x, h, t, col, val], i) => {
    if (TT < t - 0.1) return;
    const g = EZ.io(ev(t, 0.7)), B7 = [[x, base], [x, base - h * g], [x + 220, base - h * g], [x + 220, base]];
    scribbleFill(B7, col, { key: 'b7' + i, gap: 14, w: 4, part: 1, base: 0.3 }); gline(B7, { key: 'b7o' + i, w: 5 });
    handLetter(lab, x + 110, base + 60, 50, { face: 'marker', col: SK.ink, key: 'bl7' + i, reveal: ev(t, 0.3) });
    handLetter(val, x + 110, base - h - 30, 46, { face: 'marker', col, key: 'bv7' + i, reveal: ev(t + 0.6, 0.4) });
  });
  pageTag('who said yes');
  say([[S[6], ['about 1 in 3 of the', 'smashed group: yes.'], [[1, 'yes.']]], [when('hit', 2) - 0.3, ['the hit group:', 'about 1 in 7.'], [[1, '1 in 7.']]]], S[6], 1400);
},
// ---- 8. there was no glass ----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g8', GY);
  frame(210, 420, 660, 330, 'scr8', ev(S[7], 0.3));
  crashPair(540, 660, 0.9, 92 * 0.9, 1, 'c8');
  handLetter('the real film', 540, 480, 38, { col: SK.graph, key: 'rf8', reveal: ev(S[7], 0.3) });
  stamp('NO GLASS', 540, 830, when('no') + 0.1, -0.06, 's8');
  // the memory: graphite shards pencilled in where there were none
  if (TT >= when('memory')) for (let i = 0; i < 6; i++) { const x = 380 + i * 64, y = 715 - (i % 2) * 25, k = ev(when('memory') + i * 0.08, 0.25);
    gpencil([[x, y], [x + 22, y - 30], [x + 34, y + 4]], { key: 'sh8' + i, w: 4, col: SK.red, a: 0.9, part: k, closed: true }); }
  if (TT >= when('answer')) handLetter('not just your answer', 330, 970, 46, { col: SK.ink, key: 'na8', reveal: ev(when('answer') - 0.3, 0.4) });
  if (TT >= when('memory')) handLetter('your MEMORY.', 330, 1060, 66, { face: 'marker', col: SK.red, key: 'mm8', reveal: ev(when('memory'), 0.4) });
  person(790, onGround(GY, 62), 62, { key: 'hero', mood: TT >= when('memory') ? 'scared' : 'wow', look: [-0.6, -1], arms: [-1.2, -1.2] });
  pageTag('the twist');
  say([[S[7], ['there was no', 'broken glass.'], [[0, 'no']]], [when('answer') - 0.4, ['it changed', 'your memory.'], [[1, 'memory.']]]], S[7]);
},
// ---- 9. your turn ----------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  // three snapshot memories; each gets an edit scribbled into it
  [[120, -0.06], [400, 0.04], [680, -0.03]].forEach(([x, rot], i) => {
    const k = ev(S[8] + 0.2 + i * 0.2, 0.4), P = sketchBox(x, 420, 240, 210, 6, 0.03);
    gfill(P, '#fffdf6', { key: 'ph' + i + 'f', off: [5, 5], a: clamp(k * 2) }); gline(P, { closed: true, key: 'ph' + i, w: 5, part: k });
    gpencil([[x + 30, 590], [x + 90, 500], [x + 140, 560], [x + 210, 480]], { key: 'phl' + i, w: 3, a: 0.6, part: k });
    if (TT >= when('edited')) { graphiteScribble(x + 150, 520, 80, 50, 'ed' + i, { n: 22 }); pencilTool(x + 150 + 10 * Math.sin(TT * 8 + i), 545, -0.75, 0.6); }
  });
  if (TT >= when('memories')) handLetter('your memories', 540, 710, 52, { col: SK.ink, key: 'ym9', reveal: ev(when('memories'), 0.4) });
  if (TT >= when('edited')) handLetter('EDITED?', 540, 800, 80, { face: 'marker', col: SK.red, key: 'ed9', reveal: ev(when('edited'), 0.3) });
  person(540, onGround(GY, 80), 80, { key: 'hero', mood: 'puzzled', look: [0, -1], arms: [-1.2, -1.2] });
  pageTag('your turn');
  say([[S[8], ['how many of your', 'memories were edited?'], [[1, 'edited?']]], [when('asked'), ['...by the way', 'someone asked?'], [[1, 'asked?']]], [when('think'), ['think about it.', 'then tell me.'], [[1, 'tell me.']]]], S[8]);
},
];
