// =====================================================================
//  SCENES — Lost in the Mall (Loftus & Pickrell, 1995), sketchbook. Times come from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (terracotta t-shirt; a small kid in the story) · Loftus & Pickrell (lab coats) · an older woman · your family.
// =====================================================================

const GY = 1235;
const HITS = [when('remembering'), when('made'), when('came'), when('critics')];
const LOF = { outfit: 'coat', glasses: true, hair: 'mop', hairCol: '#a0703c' };
const OLD = { outfit: 'smock', shirt: '#b48ead', hair: 'mop', hairCol: '#c8c8c8' };
const MOM = { shirt: '#8fa7c2', hair: 'mop', hairCol: '#2f2620' }, DAD = { shirt: '#7fa77a', hair: 'short', hairCol: '#555' };
const CARDS = ['birthday', 'new bike', 'the beach', 'the mall'];

// a story card (x, y top-left) with a hand-lettered title
function card(x, y, w, h, title, key, k = 1, o = {}) {
  if (k <= 0) return;
  const P = sketchBox(x, y, w, h, 8, 0.03);
  gfill(P, o.fill ?? '#fffdf6', { key: key + 'f', off: [5, 5], a: clamp(k * 2) });
  gline(P, { closed: true, key: key + 'o', w: 4, part: k });
  handLetter(title, x + w / 2, y + 52, o.size ?? 34, { face: 'marker', col: SK.ink, key: key + 't', reveal: clamp(k * 1.5) });
  for (let i = 0; i < 2; i++) gpencil([[x + 24, y + 90 + i * 30], [x + w - 24, y + 90 + i * 30]], { key: key + 'l' + i, w: 3, a: 0.55, part: k });
}
// a row of mall shop fronts with striped awnings
function mall(k, key) {
  if (k <= 0) return;
  [[80, '#8fa7c2'], [370, '#c9b27c'], [660, '#7fa77a']].forEach(([x, col], i) => {
    const F = sketchBox(x, 600, 260, 330, 6, 0.02);
    gfill(F, '#fffdf6', { key: key + 'f' + i, off: [4, 4], a: clamp(k * 2) }); gline(F, { closed: true, key: key + 'o' + i, w: 4, part: k });
    const A = [[x - 10, 600], [x + 270, 600], [x + 250, 670], [x + 10, 670]];
    scribbleFill(A, col, { key: key + 'a' + i, gap: 12, w: 4, base: 0.3, part: k }); gline(A, { closed: true, key: key + 'ao' + i, w: 4, part: k });
    gline(sketchBox(x + 40, 710, 180, 120, 4, 0.02), { closed: true, key: key + 'w' + i, w: 3, col: SK.graph, part: k });
  });
}
// tears running down from (x, y)
function tears(x, y, key) { for (let i = 0; i < 2; i++) { const ph = (TT * 1.2 + i * 0.5) % 1; gfill(loopPts(x + i * 34, y + ph * 40, 6, 9, 0, 0, 10), '#7fb0d6', { key: key + i, off: [0, 0], a: 1 - ph }); } }

const SCENES = [
// ---- 1. four stories from your childhood: a full first frame -------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('A FAKE MEMORY?', 500, 380, 84, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  const st = TT >= when('remembering');
  person(270, onGround(GY, 110), 110, { key: 'hero', mood: st ? 'wow' : (TT >= 1.0 ? 'puzzled' : 'calm'), look: [1, -0.3], arms: [-1.2, -0.2] });
  CARDS.forEach((c, i) => {
    const x = 520 + (i % 2) * 205, y = 540 + Math.floor(i / 2) * 230;
    card(x, y, 185, 200, c, 'c1' + i, 1, { size: 30 });
    if (i < 3 && TT >= when('remember', 1) + i * 0.25) checkMark(x + 150, y + 170, 0.8, ev(when('remember', 1) + i * 0.25, 0.3), SK.green, 'ck1' + i);
  });
  if (st) { gline(loopPts(817, 875, 120, 128, 0.1), { key: 'lp1', w: 5, col: SK.red, part: ev(when('remembering'), 0.4) });
    handLetter('?!', 440, 640, 80, { face: 'marker', col: SK.ink, key: 'q1', reveal: ev(when('remembering') + 0.3, 0.2) }); }
  say([[S[0], ['four stories from', 'your childhood.'], [[1, 'childhood.']]], [when('remember', 1), ['you remember three.'], [[0, 'three.']]],
       [when('remembering'), ['then you start', 'remembering the 4th.'], [[1, '4th.']]]], S[0]);
},
// ---- 2. 1995, Seattle: real events from your family -----------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('SEATTLE', 540, 490, 80, { face: 'marker', col: SK.ink, key: 'se2', reveal: ev(S[1] + 0.3, 0.4) });
  if (TT >= when('researchers') - 0.2) {
    person(150, onGround(GY, 50), 50, { key: 'lof', ...LOF, mood: 'happy', look: [1, 0], arms: [-1.2, -1.2] });
    person(310, onGround(GY, 50), 50, { key: 'pic', outfit: 'coat', hair: 'mop', hairCol: '#2f2620', mood: 'calm', look: [1, 0], arms: [-1.2, 0.3] });
    handLetter('LOFTUS', 150, 950, 30, { face: 'marker', col: SK.graph, key: 'n2a', reveal: ev(when('researchers') + 0.4, 0.3) });
    handLetter('PICKRELL', 310, 950, 30, { face: 'marker', col: SK.graph, key: 'n2b', reveal: ev(when('researchers') + 1.0, 0.3) });
  }
  if (TT >= when('family', 1) - 0.4) {
    person(650, onGround(GY, 52), 52, { key: 'mom', ...MOM, mood: 'happy', look: [-1, 0], arms: [-1.2, 0.3] });
    person(810, onGround(GY, 52), 52, { key: 'dad', ...DAD, mood: 'happy', look: [-1, 0], arms: [-1.2, -1.2] });
  }
  if (TT >= when('collect') - 0.2) {
    const k = ev(when('collect') - 0.2, 0.4), A = sketchBox(470, 590, 400, 220, 8, 0.03);
    gfill(A, '#ecc995', { key: 'al2f', off: [5, 5], a: clamp(k * 2) }); gline(A, { closed: true, key: 'al2', w: 5, part: k });
    for (let i = 0; i < 3; i++) { const P = sketchBox(495 + i * 125, 625, 105, 120, 4, 0.02), kk = ev(when('collect') + 0.3 + i * 0.25, 0.3);
      gfill(P, '#fffdf6', { key: 'ph2f' + i, off: [2, 2], a: clamp(kk * 2) }); gline(P, { closed: true, key: 'ph2' + i, w: 3, part: kk });
      gpencil(loopPts(547 + i * 125, 670, 16, 16, 0.05), { key: 'ph2h' + i, w: 3, part: kk }); gpencil([[547 + i * 125, 688], [547 + i * 125, 725]], { key: 'ph2b' + i, w: 3, part: kk }); }
    handLetter('real events', 670, 790, 38, { col: SK.ink, key: 're2', reveal: ev(when('real'), 0.3) });
  }
  pageTag('1995');
  say([[S[1], ['1995,', 'Seattle.'], [[1, 'Seattle.']]], [when('collect'), ['real events, from', 'your family.'], [[1, 'family.']]]], S[1]);
},
// ---- 3. three true, one made up: lost in the mall -------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  CARDS.forEach((c, i) => {
    const x = 100 + (i % 2) * 460, y = 520 + Math.floor(i / 2) * 260;
    card(x, y, 400, 220, i === 3 ? 'lost in the mall' : c, 'c3' + i, 1, { size: 44, fill: i === 3 && TT >= when('made') ? '#f7efd2' : '#fffdf6' });
    if (i < 3 && TT >= when('true') + i * 0.2) checkMark(x + 350, y + 180, 1, ev(when('true') + i * 0.2, 0.3), SK.green, 'ck3' + i);
  });
  stamp('MADE UP', 700, 900, when('made'), -0.1, 's3');
  if (TT >= when('lost', 1)) handLetter('age ~5', 540, 1150, 56, { face: 'marker', col: SK.ink, key: 'a3', reveal: ev(when('aged'), 0.3) });
  pageTag('the stories');
  say([[S[2], ['three stories', 'are true.'], [[1, 'true.']]], [when('made'), ['the 4th was', 'made up:'], [[1, 'made up:']]],
       [when('lost', 1), ['lost in a mall,', 'aged about 5.'], [[0, 'mall,']]]], S[2]);
},
// ---- 4. the made-up story: you cried, a woman found you -------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g4', GY);
  mall(ev(S[3] - 0.2, 0.5), 'm4');
  const found = TT >= when('woman', 1), back = TT >= when('brought');
  person(back ? 560 : 300, onGround(GY, 42), 42, { key: 'kid', mood: back ? 'happy' : 'scared', look: found ? [1, -0.5] : [0, 0], arms: found ? [-1.2, 0.3] : [-0.4, -0.4] });
  if (!back && TT >= when('cried')) tears(285, onGround(GY, 42) + 12, 't4');
  if (found) person(back ? 430 : 450, onGround(GY, 60), 60, { key: 'old', ...OLD, mood: 'happy', look: [-1, 0.4], arms: [-1.2, 0.2] });
  if (back) {
    person(700, onGround(GY, 58), 58, { key: 'mom', ...MOM, mood: 'happy', look: [-1, 0], arms: [-1.2, 0.5] });
    person(850, onGround(GY, 58), 58, { key: 'dad', ...DAD, mood: 'happy', look: [-1, 0], arms: [-1.2, -1.2] });
  }
  if (TT >= when('story', 1) - 0.2 || TT >= S[3]) handLetter('the fake story', 540, 500, 62, { face: 'marker', col: SK.red, key: 'fs4', reveal: ev(S[3], 0.4) });
  pageTag('the story');
  say([[S[3], ['you cried.'], [[0, 'cried.']]], [when('woman', 1), ['an older woman', 'found you...'], [[1, 'found']]],
       [when('brought'), ['...and brought you', 'back to family.'], [[1, 'family.']]]], S[3]);
},
// ---- 5. two interviews: write down all you remember -----------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g5', GY);
  handLetter('2 INTERVIEWS', 540, 490, 76, { face: 'marker', col: SK.ink, key: 'h5', reveal: ev(when('interviews'), 0.3) });
  person(170, onGround(GY, 60), 60, { key: 'lof', ...LOF, mood: 'calm', look: [1, 0], arms: [-1.2, 0.3] });
  person(500, onGround(GY, 70), 70, { key: 'hero', mood: TT >= when('describe') ? 'puzzled' : 'calm', look: [1, 0.3], arms: [-1.2, 0.4] });
  speech(60, 560, 380, 150, ['what do you', 'remember?'], [170, 940], ev(when('asked'), 0.3), 'sp5', { face: 'hand', size: 44 });
  if (TT >= when('write') - 0.2) {
    const k = ev(when('write') - 0.2, 0.4), N = sketchBox(640, 600, 270, 330, 6, 0.03);
    gfill(N, '#fffdf6', { key: 'nb5f', off: [5, 5], a: clamp(k * 2) }); gline(N, { closed: true, key: 'nb5', w: 4, part: k });
    for (let i = 0; i < 6; i++) gpencil([[665, 650 + i * 46], [665 + 220 * clamp(ev(when('write') + i * 0.35, 0.4)), 650 + i * 46]], { key: 'wl5' + i, w: 3, a: 0.75 });
    if (TT < when('write') + 2.4) { const tip = [665 + 220 * ((TT - when('write')) % 0.35) / 0.35, 650 + Math.min(5, Math.floor((TT - when('write')) / 0.35)) * 46]; pencilTool(tip[0], tip[1], -0.75, 1); }
  }
  pageTag('interviews');
  say([[S[4], ['over two', 'interviews...'], [[1, 'interviews...']]], [when('write'), ['write down all', 'you remember.'], [[1, 'remember.']]]], S[4]);
},
// ---- 6. the result: about 1 in 4 remembered -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('WHO REMEMBERED?', 540, 490, 70, { face: 'marker', col: SK.ink, key: 't6', reveal: ev(S[5], 0.3) });
  iconPeople(290, 600, 6, 4, 100, 6, ev(when('came'), 1.0), 'i6', SK.terra);
  if (TT >= when('people')) handLetter('about 1 in 4', 540, 1150, 72, { face: 'marker', col: SK.terra, key: 'n6', reveal: ev(when('people'), 0.4) });
  if (TT >= when('fully')) handLetter('(6 of 24)', 540, 1230, 40, { col: SK.graph, key: 'n6b', reveal: ev(when('fully'), 0.3) });
  pageTag('the result');
  say([[S[5], ['about 1 in 4', 'people...'], [[0, '1 in 4']]], [when('came'), ['...came to remember', 'getting lost.'], [[1, 'lost.']]]], S[5]);
},
// ---- 7. details nobody gave them --------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  person(260, onGround(GY, 84), 84, { key: 'hero', mood: TT >= when('looked') ? 'happy' : 'puzzled', look: [1, -0.6], arms: [-1.2, -1.2] });
  speech(480, 500, 430, 440, [], [360, 860], ev(when('details') - 0.3, 0.3), 'th7');
  if (TT >= when('details')) {
    person(695, onGround(900, 46), 46, { key: 'old', ...OLD, mood: 'happy', look: [0, 0], arms: [-1.2, -1.2] });
    handLetter('her coat', 600, 580, 38, { face: 'marker', col: SK.graph, key: 'd7a', reveal: ev(when('details') + 0.3, 0.3) });
  }
  if (TT >= when('looked')) { handLetter('her hair', 800, 580, 38, { face: 'marker', col: SK.graph, key: 'd7b', reveal: ev(when('looked'), 0.3) });
    sparkle(860, 720, 22, ev(when('looked') + 0.2, 0.5)); }
  if (TT >= when('nobody')) handLetter('nobody said this', 260, 520, 46, { face: 'marker', col: SK.red, key: 'nb7', reveal: ev(when('nobody'), 0.4) });
  pageTag('new details');
  say([[S[6], ['some added details', 'nobody gave them.'], [[0, 'details']]], [when('looked'), ['like what the', 'woman looked like.'], [[1, 'woman']]]], S[6]);
},
// ---- 8. a bigger repeat in 2023, and the critics ----------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('A BIGGER REPEAT', 540, 490, 72, { face: 'marker', col: SK.ink, key: 't8', reveal: ev(S[7], 0.3) });
  const base = 1130, bars = [['1995', 25, '#8fa7c2', S[7] - 3, 340, S[7] - 3], ['2023', 35, SK.green, S[7] + 0.3, 640, when('third')]];
  gline([[160, base], [820, base]], { key: 'ax8', w: 4 });
  bars.forEach(([lab, v, col, t, x, vt], i) => {
    const k = ev(t, 0.6), h = v * 10 * EZ.io(k), P = [[x - 80, base], [x + 80, base], [x + 80, base - h], [x - 80, base - h]];
    if (k <= 0) return;
    scribbleFill(P, col, { key: 'b8' + i, gap: 12, w: 4, base: 0.25 }); gline(P, { closed: true, key: 'bo8' + i, w: 4 });
    handLetter(lab, x, base + 55, 44, { col: SK.ink, key: 'l8' + i, reveal: ev(t, 0.3) });
    if (TT >= vt) handLetter(i ? '~1 in 3' : '~1 in 4', x, base - v * 10 - 28, 50, { face: 'marker', col: SK.ink, key: 'v8' + i, reveal: ev(vt, 0.3) });
  });
  stamp('PARTIAL?', 560, 640, when('partial'), -0.08, 's8');
  pageTag('a repeat');
  say([[S[7], ['a bigger repeat', 'in 2023...'], [[0, 'bigger']]], [when('third'), ['...found about', 'a third.'], [[1, 'a third.']]],
       [when('critics'), ['critics: many were', 'only partial.'], [[1, 'partial.']]]], S[7]);
},
// ---- 9. your turn: which memory would you bet your life on? ------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('BET YOUR LIFE?', 540, 490, 84, { face: 'marker', col: SK.ink, key: 't9', reveal: ev(when('which'), 0.4) });
  person(580, onGround(GY, 84), 84, { key: 'hero', mood: TT >= when('which') ? 'puzzled' : 'calm', look: [0, -0.6], arms: [-1.2, -1.2] });
  speech(380, 570, 420, 240, [], [580, 830], ev(S[8], 0.3), 'th9');
  if (TT >= S[8] + 0.2) {   // a little polaroid of the kid in the mall
    const P = sketchBox(510, 600, 160, 180, 4, 0.02);
    gfill(P, '#fffdf6', { key: 'pf9', off: [3, 3] }); gline(P, { closed: true, key: 'po9', w: 3 });
    gfill(sketchBox(525, 615, 130, 120, 2, 0.01), '#d9d4c7', { key: 'pi9', off: [0, 0] });
    person(590, onGround(728, 20), 20, { key: 'kid9', mood: 'scared', look: [0, 0], arms: [-0.4, -0.4] });
    handLetter('?', 730, 700, 70, { face: 'marker', col: SK.ink, key: 'q9', reveal: ev(S[8] + 0.5, 0.3) });
  }
  if (TT >= when('recording') - 0.2) {
    const k = ev(when('recording') - 0.2, 0.4), C = sketchBox(80, 960, 200, 120, 8, 0.02);
    gfill(C, '#9a948b', { key: 'cs9f', off: [4, 4], a: clamp(k * 2) }); gline(C, { closed: true, key: 'cs9', w: 4, part: k });
    for (const x of [135, 225]) gline(loopPts(x, 1010, 22, 22, 0.05), { key: 'cr9' + x, w: 4, second: false, part: k });
    gline([[70, 950], [290, 1090]], { key: 'x9a', w: 7, col: SK.red, second: false, part: ev(when('recording') + 0.3, 0.2) });
    gline([[290, 950], [70, 1090]], { key: 'x9b', w: 7, col: SK.red, second: false, part: ev(when('recording') + 0.45, 0.2) });
  }
  pageTag('your turn');
  say([[S[8], ['your memory is', 'not a recording.'], [[1, 'recording.']]], [when('which'), ['would you bet', 'your life on it?'], [[1, 'life']]]], S[8]);
},
];
