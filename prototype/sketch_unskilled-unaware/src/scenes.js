// =====================================================================
//  SCENES — Unskilled and Unaware (Kruger & Dunning, 1999), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a student, terracotta t-shirt) · classmates (blue/green/khaki) · two researchers (lab coats).
// =====================================================================

const GY = 1235;
const HITS = [when('bottom'), when('guessed'), when('twist'), when('debated')];

// a test paper with a header and ruled lines; ticks = how many answers are ticked (0..5)
function testPaper(x, y, w, h, title, key, part = 1, ticks = 0, tickCol = SK.green) {
  if (part <= 0) return;
  const P = sketchBox(x, y, w, h, 6, 0.03);
  gfill(P, '#fffdf6', { key: key + 'f', off: [5, 5], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, part });
  handLetter(title, x + w / 2, y + 60, Math.min(46, w * 0.16), { face: 'marker', col: SK.ink, key: key + 't', reveal: clamp(part * 2 - 0.6) });
  for (let i = 0; i < 5; i++) {
    const ly = y + 110 + i * (h - 140) / 5;
    gpencil([[x + 30, ly], [x + w - 80, ly]], { key: key + 'l' + i, w: 3, a: 0.55, part: clamp(part * 2 - 1) });
    if (i < Math.floor(ticks)) checkMark(x + w - 45, ly - 4, 0.55, 1, tickCol, key + 'c' + i);
  }
}
// the percentile ruler: x, from y0 (0th) up to y1 (100th)
const RX = 260, RY0 = 1130, RY1 = 580, pY = (p) => lerp(RY0, RY1, p / 100);
function ruler(key, part = 1, shadeBottom = 0) {
  if (shadeBottom > 0) scribbleFill([[RX - 40, RY0], [RX - 40, pY(25)], [RX + 40, pY(25)], [RX + 40, RY0]], SK.red, { key: key + 'sh', gap: 12, w: 3, part: shadeBottom, base: 0.25 });
  gline([[RX, RY0], [RX, RY1]], { key, w: 6, part });
  for (const p of [0, 25, 50, 75, 100]) gline([[RX - 22, pY(p)], [RX + 22, pY(p)]], { key: key + 't' + p, w: 4, second: false, a: clamp(part * 2 - 1) });
  handLetter('top', RX - 100, pY(100) + 14, 38, { col: SK.graph, key: key + 'hi', reveal: clamp(part * 2 - 1) });
  handLetter('bottom', RX - 100, pY(0) + 14, 34, { col: SK.graph, key: key + 'lo', reveal: clamp(part * 2 - 1) });
}
// a dot on the ruler with a label to its right
function mark(p, label, col, key, k) {
  if (k <= 0) return;
  gfill(loopPts(RX, pY(p), 20, 20, 0), col, { key: key + 'd', off: [0, 0], a: clamp(k * 2) });
  gline(loopPts(RX, pY(p), 20, 20, 0.08), { key: key + 'o', w: 3, part: k });
  handLetter(label, RX + 50, pY(p) + 16, 50, { face: 'marker', col, align: 'left', key: key + 'l', reveal: clamp(k * 1.5 - 0.3) });
}

const SCENES = [
// ---- 1. you nailed it: a full first frame ----------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('YOU NAILED IT.', 540, 380, 100, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  if (TT >= when('guess', 1) - 0.3) handLetter('...or did you?', 540, 480, 64, { col: SK.red, key: 'h2', reveal: ev(when('guess', 1) - 0.3, 0.4) });
  testPaper(110, 580, 360, 470, 'LOGIC TEST', 'tp1', 1, Math.min(5, TT * 4));
  pencilTool(420 - 40 * Math.sin(TT * 3), 700 + Math.min(4, TT * 4) * 60, -0.75, 1);
  const better = TT >= when('better', 1);
  person(720, onGround(GY, 105), 105, { key: 'hero', mood: TT >= when('great') ? 'happy' : 'calm', look: [-0.6, -0.2], arms: better ? [0.9, 0.9] : [-1.2, -0.2] });
  if (better) handLetter('better than most!', 720, 640, 50, { face: 'marker', col: SK.terra, key: 'bm1', reveal: ev(when('better', 1), 0.4) });
  say([[S[0], ['you just finished', 'a logic test.'], [[1, 'logic test.']]], [when('feel'), ['you feel great', 'about it.'], [[0, 'great']]], [when('better', 1), ['better than most', 'in the room.'], [[0, 'better than most']]]], S[0]);
},
// ---- 2. 1999, Cornell: three tests, then a guess -------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('CORNELL', 540, 470, 76, { face: 'marker', col: SK.ink, key: 'cn2', reveal: ev(when('cornell'), 0.4) });
  testPaper(110, 560, 250, 300, 'LOGIC', 'ta2', ev(when('logic', 2) - 0.2, 0.4));
  testPaper(415, 560, 250, 300, 'GRAMMAR', 'tb2', ev(when('grammar') - 0.2, 0.4));
  testPaper(720, 560, 200, 300, 'HUMOUR', 'tc2', ev(when('grammar') + 0.4, 0.4));
  [[200, '#8fa7c2', 'short'], [400, null, 'mop'], [640, '#7fa77a', 'mop'], [860, '#c9b27c', 'short']].forEach(([x, c, h], i) =>
    person(x, onGround(GY, 44), 44, { key: 'st' + i, shirt: c ?? SK.terra, hair: h, hairCol: ['#2f2620', '#5a4232', '#7a5a3c', '#333'][i], mood: TT >= when('ranked') ? 'happy' : 'calm', look: [0, -1], arms: [-1.2, -1.2] }));
  if (TT >= when('ranked')) handLetter('my rank?', 400, 950, 46, { face: 'marker', col: SK.terra, key: 'mr2', reveal: ev(when('ranked'), 0.3) });
  pageTag('1999');
  say([[S[1], ['1999,', 'Cornell University.'], [[1, 'Cornell']]], [when('students'), ['logic, grammar', 'and humour tests...'], [[0, 'logic,']]], [when('then'), ['...then guess', 'how they ranked.'], [[1, 'ranked.']]]], S[1]);
},
// ---- 3. the scores: bottom quarter ---------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  handLetter('YOUR SCORE', 640, 480, 70, { face: 'marker', col: SK.ink, key: 't3', reveal: ev(when('scores', 1), 0.4) });
  ruler('r3', ev(S[2] + 0.2, 0.5), ev(when('bottom'), 0.6));
  if (TT >= when('quarter')) handLetter('bottom 25%', RX + 60, pY(12) + 16, 50, { face: 'marker', col: SK.red, align: 'left', key: 'bq3', reveal: ev(when('quarter'), 0.3) });
  person(760, onGround(GY, 64), 64, { key: 'hero', mood: TT >= when('bottom') ? 'scared' : 'calm', look: [-1, 0.3], arms: [-1.2, -1.2] });
  testPaper(620, 560, 270, 330, 'LOGIC', 'tp3', ev(when('scores', 1), 0.4), TT >= when('landed') ? 1 : 0, SK.red);
  pageTag('the scores');
  say([[S[2], ['the scores', 'come back.'], [[0, 'scores']]], [when('landed'), ['you landed in the', 'bottom quarter.'], [[1, 'bottom quarter.']]]], S[2]);
},
// ---- 4. the gap: 12th vs 62nd -------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('REAL vs GUESS', 540, 480, 70, { face: 'marker', col: SK.ink, key: 't4', reveal: ev(S[3], 0.4) });
  ruler('r4', 1, 1);
  mark(12, 'real: ~12th', SK.red, 'm4a', ev(when('percentile'), 0.4));
  if (TT >= when('guessed')) {
    ctx.save(); ctx.setLineDash([12, 10]); gpencil([[RX + 20, pY(14)], [RX + 20, pY(60)]], { key: 'ar4', w: 4, col: SK.terra, part: ev(when('guessed'), 0.5) }); ctx.restore();
    mark(62, 'guess: ~62nd', SK.terra, 'm4b', ev(when('guessed') + 0.4, 0.4));
  }
  if (TT >= when('guessed') + 1.2) handLetter('50 points off', 640, 900, 46, { col: SK.ink, key: 'po4', reveal: ev(when('guessed') + 1.2, 0.4) });
  pageTag('the gap');
  say([[S[3], ['that group scored', 'around the 12th percentile.'], [[1, '12th']]], [when('but'), ['but they guessed', 'around the 62nd.'], [[1, '62nd.']]]], S[3]);
},
// ---- 5. the top scorers: the opposite -----------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g5', GY);
  handLetter('TOP SCORERS', 540, 480, 70, { face: 'marker', col: SK.ink, key: 't5', reveal: ev(when('top'), 0.4) });
  ruler('r5', 1, 0);
  mark(86, 'real', SK.green, 'm5a', ev(when('opposite'), 0.4));
  if (TT >= when('underestimated') - 0.3) {
    ctx.save(); ctx.setLineDash([12, 10]); gpencil([[RX + 20, pY(84)], [RX + 20, pY(70)]], { key: 'ar5', w: 4, col: SK.blue, part: ev(when('underestimated') - 0.3, 0.4) }); ctx.restore();
    mark(68, 'guess', SK.blue, 'm5b', ev(when('underestimated'), 0.4));
  }
  person(760, onGround(GY, 60), 60, { key: 'top', shirt: '#7fa77a', hair: 'short', glasses: true, mood: 'puzzled', look: [-1, -0.3], arms: [-1.2, 0.3] });
  if (TT >= when('slightly')) handLetter('a bit too modest', 620, 830, 44, { col: SK.blue, key: 'md5', reveal: ev(when('slightly'), 0.4) });
  pageTag('the opposite');
  say([[S[4], ['the top scorers', 'did the opposite.'], [[1, 'opposite.']]], [when('slightly') - 0.2, ['they slightly', 'underestimated.'], [[1, 'underestimated.']]]], S[4]);
},
// ---- 6. the twist: the same skill ---------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g6', GY);
  handLetter('THE SAME SKILL', 540, 480, 70, { face: 'marker', col: SK.red, key: 't6', reveal: ev(when('skills', 2) - 0.3, 0.4) });
  const L = sketchBox(110, 560, 360, 230, 10, 0.03), R = sketchBox(560, 560, 360, 230, 10, 0.03), kl = ev(when('skills', 1), 0.4), kr = ev(when('skills', 2), 0.4);
  if (kl > 0) { gfill(L, '#fffdf6', { key: 'l6f', off: [5, 5], a: clamp(kl * 2) }); gline(L, { closed: true, key: 'l6', w: 5, part: kl });
    handLetter('to do it', 290, 660, 52, { face: 'marker', col: SK.ink, key: 'l6a', reveal: kl }); handLetter('well', 290, 730, 52, { face: 'marker', col: SK.ink, key: 'l6b', reveal: ev(when('well', 2), 0.3) }); }
  if (kr > 0) { gfill(R, '#fffdf6', { key: 'r6f', off: [5, 5], a: clamp(kr * 2) }); gline(R, { closed: true, key: 'r6', w: 5, part: kr });
    handLetter('to spot', 740, 660, 52, { face: 'marker', col: SK.ink, key: 'r6a', reveal: ev(when('spot'), 0.3) }); handLetter('mistakes', 740, 730, 52, { face: 'marker', col: SK.red, key: 'r6b', reveal: ev(when('mistakes'), 0.3) }); }
  if (TT >= when('same')) handLetter('=', 515, 700, 90, { face: 'marker', col: SK.ink, key: 'eq6', reveal: ev(when('same'), 0.2) });
  person(540, onGround(GY, 64), 64, { key: 'hero', mood: TT >= when('mistakes') ? 'wow' : 'puzzled', look: [0, -1], arms: [-1.2, -1.2] });
  pageTag('the twist');
  say([[S[5], ["here's the twist."], [[0, 'twist.']]], [when('skills', 1), ['the skill to do', 'something well...'], [[1, 'well...']]], [when('same'), ['...is the skill to', 'spot your mistakes.'], [[1, 'mistakes.']]]], S[5]);
},
// ---- 7. a short lesson ----------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g7', GY);
  const bp = ev(when('lesson') - 0.3, 0.4), BD = sketchBox(110, 520, 470, 330, 8, 0.03);
  gfill(BD, '#3e4a3f', { key: 'bdf', off: [5, 5], a: clamp(bp * 2) }); gline(BD, { closed: true, key: 'bd', w: 6, part: bp });
  handLetter('LOGIC', 345, 600, 52, { face: 'marker', col: '#f2ead8', key: 'b7a', reveal: ev(when('lesson'), 0.3) });
  handLetter('if A, then B', 345, 690, 46, { col: '#f2ead8', key: 'b7b', reveal: ev(when('lesson') + 0.3, 0.5) });
  handLetter('A. so: B.', 345, 770, 46, { col: '#f2ead8', key: 'b7c', reveal: ev(when('lesson') + 0.8, 0.5) });
  person(280, onGround(GY, 56), 56, { key: 'hero', mood: TT >= when('better', 2) ? 'happy' : 'puzzled', look: [0, -1], arms: [-1.2, -1.2] });
  // the guess slides down to meet the real score
  const gx = 790, gy0 = 1150, gy1 = 560, at = (p) => lerp(gy0, gy1, p / 100);
  gline([[gx, gy0], [gx, gy1]], { key: 'r7', w: 6, part: ev(S[6], 0.4) });
  const k = EZ.io(ev(when('judging'), 1)), gp = lerp(62, 30, k);
  gfill(loopPts(gx, at(12), 18, 18, 0), SK.red, { key: 'm7a', off: [0, 0] });
  handLetter('real', gx - 80, at(12) + 14, 42, { face: 'marker', col: SK.red, key: 'l7a', reveal: ev(S[6], 0.3) });
  gfill(loopPts(gx, at(gp), 18, 18, 0), SK.terra, { key: 'm7b', off: [0, 0] });
  handLetter('guess', gx - 90, at(gp) + 14, 42, { face: 'marker', col: SK.terra, key: 'l7b', reveal: ev(S[6], 0.3) });
  if (TT >= when('better', 2)) handLetter('closer!', gx, 500, 54, { face: 'marker', col: SK.green, key: 'cl7', reveal: ev(when('better', 2), 0.3) });
  pageTag('the lesson');
  say([[S[6], ['a short lesson', 'in logic...'], [[0, 'lesson']]], [when('became'), ['...and they judged', 'their scores better.'], [[1, 'better.']]]], S[6]);
},
// ---- 8. the debate --------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g8', GY);
  person(230, onGround(GY, 58), 58, { key: 'ra', outfit: 'coat', glasses: true, hair: 'short', hairCol: '#555', mood: 'angry', look: [1, 0], arms: [-1.2, 0.5] });
  person(810, onGround(GY, 58), 58, { key: 'rb', outfit: 'coat', hair: 'mop', hairCol: '#2f2620', mood: 'puzzled', look: [-1, 0], arms: [0.5, -1.2] });
  speech(80, 620, 400, 190, ["it's partly", 'statistics!'], [230, 950], ev(when('statistical'), 0.3), 'sp8a', { face: 'hand', size: 50 });
  speech(560, 520, 360, 170, ['still real!'], [800, 950], ev(when('really') - 0.3, 0.3), 'sp8b', { face: 'hand', size: 50 });
  stamp('DEBATED', 600, 430, when('debated'), -0.06, 's8');
  pageTag('the debate');
  say([[S[7], ['later researchers:', 'partly statistics.'], [[1, 'statistics.']]], [when('so'), ['so how big it is', 'is still debated.'], [[1, 'debated.']]]], S[7]);
},
// ---- 9. your turn ---------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('SO SURE?', 540, 480, 90, { face: 'marker', col: SK.red, key: 't9', reveal: ev(when('sure'), 0.3) });
  // confidence vs skill bars: as you learn, confidence dips while skill climbs
  const k = EZ.io(ev(when('learned'), 1.4)), base = 960;
  [['sure', 230, lerp(320, 200, k), SK.terra], ['skill', 850, lerp(80, 260, k), SK.green]].forEach(([lab, x, h, col], i) => {
    const P = [[x - 60, base], [x - 60, base - h], [x + 60, base - h], [x + 60, base]];
    scribbleFill(P, col, { key: 'b9' + i, gap: 14, w: 4, part: ev(S[8] + 0.2, 0.5), base: 0.3 }); gline(P, { closed: true, key: 'b9o' + i, w: 5, part: ev(S[8] + 0.2, 0.5) });
    handLetter(lab, x, base + 60, 46, { face: 'marker', col: SK.ink, key: 'bl9' + i, reveal: ev(S[8] + 0.4, 0.3) });
  });
  person(540, onGround(GY, 80), 80, { key: 'hero', mood: TT >= when('learned') ? 'wow' : 'happy', look: [0, -1], arms: [-1.2, -1.2] });
  pageTag('your turn');
  say([[S[8], ['what were you sure', 'you were good at...'], [[0, 'sure']]], [when('until'), ['...until you', 'learned more?'], [[1, 'learned']]], [when('tell'), ['tell me in', 'the comments.'], [[1, 'comments.']]]], S[8]);
},
];
